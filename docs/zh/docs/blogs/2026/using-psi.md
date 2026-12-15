# 利用率 50%，服务为什么还在排队？

> 参阅 [k8s.io 英文博客](https://kubernetes.io/blog/2026/12/01/using-psi-to-diagnose-kubernetes-resource-contention/)

!!! tip "先说结论"

    利用率回答「CPU 忙不忙」，PSI 回答「有没有人在等」。
    同样 50% 的利用率，底下可能是 0.33% 的等待，也可能接近 100%。

节点 CPU 利用率 50%，请求却还在排队等 CPU —— 这类问题不太好查，
因为指标看上去还剩一半余量，很容易被判定为「资源不是瓶颈」。

问题出在利用率这个指标的语义上：它只回答 CPU 忙不忙，不回答有没有人在等。
两个任务各占一个核，CPU 是满的；六个任务抢同样两个核，也是满的。
可前者一刻不用等，后者几乎全程在排队：利用率一样，体验差出一个数量级。

这个区别，正是 Linux 压力阻塞信息（Pressure Stall Information，PSI）要回答的问题。
它是 Linux 内核从 v4.20 起提供的机制，统计的是「因为资源不够而干等」的时间，
而不是「用掉多少资源」。CPU、内存、IO 三类资源各有一个文件，挂在 `/proc/pressure/` 下；
cgroup v2 下，每个控制组还能看到自己那一份。

Kubernetes 通过 kubelet 暴露 PSI 指标，
这些指标[自 Kubernetes v1.36 起已经进阶至稳定版](https://kubernetes.io/zh-cn/blog/2026/05/12/kubernetes-v1-36-psi-metrics-ga/)，
平台团队可以直接把它纳入日常排查。

为了把这种差别量化，可以在一台限制为两个 CPU 的 Kubernetes 节点上，
先用两种配置跑同一份工作负载。两个场景里，`kubectl top` 都显示节点用掉 2001m CPU，
也就是两个核全满。但 CPU 压力一次是 0.33%，另一次是 99.63%：
利用率完全相同，实际体验却是两回事。

## CPU 压力的含义 {#what-cpu-pressure-means}

CPU PSI 度量的是一段时间内，至少有一个任务已就绪、却在等 CPU 的时间占比，
这一项由 `some` 报告。`some.avg10` 为 25%，意味着最近约 10 秒里，
至少有一个任务约有四分之一的时间在排队。

内核给出的窗口是最近 10、60、300 秒的滑动平均（`avg10`、`avg60`、`avg300`）。
排查时优先看 `avg10`，因为工作负载一变，它反应最快。
PSI 还会报告 `full`，即所有任务同时等待的时间占比；本文不展开。

kubelet 的 Summary API 把用量和压力放在同一份数据里，节点、Pod、容器三级都能取到：

```shell
kubectl get --raw "/api/v1/nodes/<node-name>/proxy/stats/summary" \
  | jq '{cores: (.node.cpu.usageNanoCores / 1e9), psi: .node.cpu.psi}'
```

`<node-name>` 换成 `kubectl get nodes` 里的实际节点名即可。Pod 级的数据在 `.pods[].cpu.psi` 下。
已经在用 Prometheus 的团队，可以直接从 kubelet 的
`/metrics/cadvisor` 端点拿到同样的信号，指标名是
`container_pressure_cpu_waiting_seconds_total`。

## 同样的 50%，两种等待 {#same-utilization-different-pressure}

测试环境是一台四核机器上的 [kind](https://kind.sigs.k8s.io/) 集群。
其中两个 CPU 分给工作节点，另外两个留给控制平面，避免控制平面和被测负载抢资源。
被测负载是一个跑忙循环的小 Pod：每个循环一旦拿到 CPU，就把一个核吃满。
忙循环不代表真实业务，但能把「用满 CPU」和「排队等 CPU」这两件事分得很清楚。
完整配置见[附录](#appendix-reproducing-the-runs)，可以照着重现。

每个场景开始前先等 60 秒让系统稳定，然后每隔 10 秒读一次节点 CPU 压力，共 12 次，取平均值。
下面所有数字都按这个口径得出。

**场景 A：一个 Pod、两个循环。** 两个循环分别落在一个 CPU 上，各占一个核，互不打扰。

```shell
kubectl top nodes
```
```
NAME                     CPU(cores)   CPU(%)   MEMORY(bytes)   MEMORY(%)
psi-demo-control-plane   53m          1%       593Mi           7%
psi-demo-worker          2001m        50%      166Mi           2%
```

工作节点用掉 2001m，两个核全满，但 CPU 压力只有 **0.33%** ：
循环几乎不用等。

**场景 B：三个 Pod、六个循环。** 六个循环抢同样的两个核，
任何时刻最多两个在跑，其余只能排队。

```shell
kubectl top nodes
```
```
NAME                     CPU(cores)   CPU(%)   MEMORY(bytes)   MEMORY(%)
psi-demo-control-plane   43m          1%       602Mi           7%
psi-demo-worker          2001m        50%      183Mi           2%
```

CPU 用量纹丝不动，还是 2001m；CPU 压力却直接冲到 **99.63%** ：
几乎所有时间都有循环在等 CPU。

两次都显示 `CPU(%)` 50%，而这个 50% **并不代表还剩一半余量** ：
Kubernetes 把整机四个核都算进节点容量，它并不知道这里只给了两个核。

![三个场景的 CPU 用量与 CPU 压力对比：场景 A 和场景 B 都用掉同样的 2 个核，压力却从不足 1% 升到 99.6%；场景 C 只用掉节点的四分之一，压力仍有 75.2%。](./images/psi-utilization-vs-pressure.svg)

再看 Pod 级用量，问题的另一面就露出来了：

```shell
kubectl top pods
```
```
NAME                        CPU(cores)   MEMORY(bytes)
spinners-849c6d64c8-g2s9x   616m         0Mi
spinners-849c6d64c8-ggtqh   667m         0Mi
spinners-849c6d64c8-q9bvj   708m         0Mi
```

场景 A 里那个 Pod 用了 1991m；场景 B 里每个 Pod 只剩 616m 到 708m，可每个 Pod 照样跑着两个忙循环。
数字变小不代表需求变小，只是需求被塞进了同两个核里。

`kubectl top` 看不出任何等待的痕迹，Pod 级 PSI 却能直接给出答案：
最后一次读数中，三个 Pod 的 CPU 压力分别是 69%、99.73% 和 99.79%。

## 低利用率，高压力 {#low-utilization-high-pressure}

还有一种更隐蔽的情况：节点明明有空闲，Pod 却照样被压住。
**场景 C** 回到一个 Pod、两个循环，只额外加一条 500m 的 CPU 限制。

```shell
kubectl top nodes
```
```
NAME                     CPU(cores)   CPU(%)   MEMORY(bytes)   MEMORY(%)
psi-demo-control-plane   55m          1%       608Mi           7%
psi-demo-worker          517m         12%      168Mi           2%
```

工作节点只用掉两个核里的约 0.51 个，四分之三闲着；`kubectl top` 显示 12%，同样是按四个核定容量算的。
可节点 `some.avg10` 平均仍有 **75.23%** 。

原因不在资源不够，而在那条 500m 限制：两个循环很快吃光配额，剩余时间全被节流。
容器的节流计数器很直白——启动以来，它在 1905 个 CFS 周期里被节流
（CFS 是 Linux 默认的 CPU 调度器，按固定周期给容器分配 CPU 时间）：

```text
container_cpu_cfs_throttled_periods_total{container="spin",...}  1905
```

[PSI 文档](https://kubernetes.io/zh-cn/docs/reference/instrumentation/understand-psi-metrics/)拿 CPU 受限的 Pod 当典型例子，
说的就是这种场景。此时节流计数器指向的是 Pod 自己的 limit，
而不是别的负载在抢资源；只要 500m 不改，加多少节点容量都没用，压力不会降。

## 在排查过程中使用 PSI {#using-psi-during-an-investigation}

回到开头的问题：同样是 50% 的利用率，底下可能是 0.33% 的等待，也可能是 99.63% 的等待。
三个场景放在一起，答案很清楚：排查性能问题时，CPU 压力和利用率要一起看。

- 高利用率、低压力（场景 A）：CPU 很忙，但活刚好装得下。利用率高本身不是问题。
- 高利用率、高压力（场景 B）：可跑的活多于 CPU。这时要回头看节点上还调度了什么、
  CPU 请求给了多少、Pod 落在了哪。
- 节点还有空闲 CPU、但 Pod 却有压力（场景 C）：多半是 Pod 自己的 CPU 限制在拖后腿，
  去查节流计数器。

PSI 没有放之四海皆准的阈值。对批处理任务算正常的水平，放到延迟敏感的 API 上可能就是事故。
更可靠的做法，是拿压力和这个负载自己的基线比，
再看它是否跟着延迟、队列深度一起上升。

以推理服务为例，延迟上升的原因从来不止一种：
服务内部算得更多、在等 CPU 或 GPU，或者下游调用变慢。
AI 负载尤其容易撞上场景 C：tokenize、图像解码、请求排队这些活都在 CPU 上，
而 GPU Pod 的 CPU limit 常常给得很紧，配额一用完，tokenizer 线程就开始被节流，
表现出来是首 token 延迟变长、GPU 利用率反而往下掉。

需要说明的是，PSI 只覆盖 CPU、内存和 IO，GPU 不在其列。
它回答的是「喂给 GPU 的那一侧有没有被卡住」；GPU 自己的排队，仍要看 DCGM 一类的设备级指标。

这三个场景说明的，正是 PSI 能补上的那块拼图。当延迟在涨、CPU 利用率却解释不通时，
先去看 Pod 级 CPU 压力，判断问题出在争用还是节流；
下结论前，再和应用指标、链路追踪对一遍。
下次看到利用率不高、服务却变慢，先别急着加机器，先看一眼压力。

## 附录：复现这三个场景 {#appendix-reproducing-the-runs}

测试环境跑在 kind v0.33.0 和 Kubernetes v1.36.1 上，
PSI 指标正是在这个版本进阶至稳定。

**前提条件：**

- 一台 Linux 主机，至少 4 个 CPU
- 启用 cgroup v2，内核开启 PSI
- 装好 Docker、kind、kubectl 和 jq

先在主机上确认 cgroup v2 和 PSI：

```shell
stat -fc %T /sys/fs/cgroup     # 预期输出：cgroup2fs
cat /proc/pressure/cpu         # 预期输出：some 和 full 两行
```

用 macOS 的话，可以借 [Colima](https://github.com/abiosoft/colima)，
一个在 Linux 虚拟机里跑 Docker Engine 的开源工具（Homebrew 可装）：
`colima start --profile psi-demo --runtime docker --cpu 4 --memory 8`，
再用 `colima ssh --profile psi-demo -- <command>` 进虚拟机执行上面两条检查。

用下面这份 `kind-config.yaml` **创建双节点集群** ：

```yaml
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
nodes:
- role: control-plane
- role: worker
```

```shell
kind create cluster --name psi-demo --image kindest/node:v1.36.1 \
  --config kind-config.yaml --wait 180s
```

**把节点绑到不同的 CPU 上。** kind 的每个节点本质是一个 Docker 容器，
可以直接限定它跑在哪几个核上：

```shell
docker update --cpuset-cpus="0,1" psi-demo-control-plane
docker update --cpuset-cpus="2,3" psi-demo-worker
docker exec psi-demo-worker nproc     # 预期输出：2
```

注意，kind 工作节点是容器，它的节点级 PSI 来自这个容器的 cgroup，
而不是主机的 `/proc/pressure/cpu`。这也是这里节点级 CPU `full` 可能不为零的原因；
主机 `/proc/pressure/cpu` 里系统级的 `full` 永远是零。

**装 metrics-server**，`kubectl top` 才有数据。
kind 的 kubelet 服务证书是自签名的，所以要加 `--kubelet-insecure-tls`；
这个标志只在本地测试集群用，别带到生产。

```shell
kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/download/v0.8.0/components.yaml
# 参见上文关于 --kubelet-insecure-tls 标志的警告！
kubectl -n kube-system patch deployment metrics-server --type=json \
  -p '[{"op":"add","path":"/spec/template/spec/containers/0/args/-","value":"--kubelet-insecure-tls"}]'
kubectl -n kube-system rollout status deployment/metrics-server
```

**工作负载** `spinners.yaml`，每个 Pod 在工作节点上拉起 `WORKERS` 个忙循环：

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: spinners
spec:
  replicas: 1
  selector:
    matchLabels:
      app: spinners
  template:
    metadata:
      labels:
        app: spinners
    spec:
      nodeSelector:
        kubernetes.io/hostname: psi-demo-worker
      containers:
      - name: spin
        image: busybox:1.36
        env:
        - name: WORKERS
          value: "2"
        command: ["sh", "-c", "for i in $(seq $WORKERS); do (while :; do :; done) & done; wait"]
```

**跑三个场景。** 每次改动后等 rollout 结束，再等约 60 秒，
然后用 `kubectl top` 和前面的 Summary API 命令读数，节点名统一用 `psi-demo-worker`。

```shell
# 场景 A：2 个循环跑在 2 个 CPU 上
kubectl apply -f spinners.yaml
kubectl rollout status deployment/spinners

# 场景 B：6 个循环跑在 2 个 CPU 上
kubectl scale deployment spinners --replicas=3
kubectl rollout status deployment/spinners

# 场景 C：2 个循环加 500m 限制。先把副本数缩到 0 并等 5 分钟，
# 让 avg10 和 avg60 在场景 B 之后回到接近 0。
kubectl scale deployment spinners --replicas=0
sleep 300
kubectl set resources deployment spinners --limits=cpu=500m
kubectl scale deployment spinners --replicas=1
kubectl rollout status deployment/spinners
```

算单个场景的平均压力：

```shell
for i in $(seq 12); do
  kubectl get --raw /api/v1/nodes/psi-demo-worker/proxy/stats/summary \
    | jq '.node.cpu.psi.some.avg10'
  sleep 10
done | jq -s 'add / length'
```

输出就是 12 次 `some.avg10`（间隔约 10 秒）的平均值，和上面的结果口径一致。

场景 C 的节流计数器这样读：

```shell
kubectl get --raw /api/v1/nodes/psi-demo-worker/proxy/metrics/cadvisor \
  | grep -E 'container_cpu_cfs_throttled_(periods|seconds)_total' | grep 'container="spin"'
```

**清理：**

```shell
kind delete cluster --name psi-demo
colima stop --profile psi-demo     # 仅 macOS
```
