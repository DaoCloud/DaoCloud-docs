(() => {
  if (!document.getElementById("kubectl-game")) return;

  const exercises = [
    ["故障 1 · DNS", "dig missing.demo.test +short", "查询无法访问的域名", "用户报告 missing.demo.test 无法访问。", "", 80, "没有返回地址；继续检查 DNS 响应。"],
    ["故障 1 · DNS", "dig missing.demo.test", "查看域名解析的完整响应", "上一条查询没有返回地址。", ";; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN, id: 1234\n;; ANSWER SECTION:", 80, "NXDOMAIN 表示解析器认为该名称不存在。"],
    ["故障 1 · DNS", "cat /etc/resolv.conf", "查看当前 DNS 服务器", "检查客户端使用的解析器。", "nameserver 192.0.2.53", 75, "当前使用 192.0.2.53 作为 DNS 服务器。"],
    ["故障 1 · DNS", "dig @192.0.2.53 known.demo.test +short", "查询一个已知域名", "用同一 DNS 服务器查询已知存在的名称。", "192.0.2.10", 75, "解析器能回答其他域名；应检查 missing.demo.test 的 DNS 记录。"],
    ["故障 1 · DNS", "curl -I http://missing.demo.test", "确认应用访问错误", "客户端仍使用当前解析器。", "curl: (6) Could not resolve host: missing.demo.test", 85, "请求未能解析域名，尚未建立 HTTP 连接。"],
    ["故障 2 · 端口", "dig api.demo.test +short", "查询 API 的地址", "api.demo.test:8080 无法连接。", "192.0.2.20", 80, "域名已解析到 192.0.2.20。"],
    ["故障 2 · 端口", "curl -i http://api.demo.test:8080/healthz", "请求 API 健康检查", "DNS 已返回 192.0.2.20。", "curl: (7) Failed to connect to api.demo.test port 8080: Connection refused", 85, "连接被拒绝；检查目标主机的监听状态。"],
    ["故障 2 · 端口", "ss -tln", "查看目标主机的监听端口", "以下命令在 192.0.2.20 上运行。", "State  Recv-Q Send-Q Local Address:Port Peer Address:Port\nLISTEN 0      128          0.0.0.0:22        0.0.0.0:*", 85, "没有进程监听 8080；继续检查服务。"],
    ["故障 2 · 服务", "systemctl status demo-api --no-pager", "查看 API 服务状态", "命令在目标主机上运行。", "● demo-api.service - Demo API\n     Loaded: loaded (/etc/systemd/system/demo-api.service; enabled)\n     Active: failed (Result: exit-code)", 85, "demo-api 启动失败。"],
    ["故障 2 · 日志", "journalctl -u demo-api -n 2 --no-pager", "查看 API 服务日志", "demo-api 当前处于 failed 状态。", "Jan 01 10:00:00 host demo-api[210]: ERROR missing /etc/demo-api/config.yaml\nJan 01 10:00:01 host systemd[1]: demo-api.service: Failed with result 'exit-code'.", 80, "日志显示缺少配置文件，应检查部署配置。"],
    ["故障 3 · DNS", "dig frontend.demo.test +short", "查询前端服务地址", "frontend.demo.test 返回服务不可用。", "192.0.2.30", 80, "域名解析正常，继续检查 HTTP 响应。"],
    ["故障 3 · HTTP", "curl -i http://frontend.demo.test/", "查看前端 HTTP 响应", "前端地址为 192.0.2.30。", "HTTP/1.1 503 Service Unavailable\nContent-Type: text/plain\n\nupstream unavailable", 90, "前端能够响应，但报告上游不可用。"],
    ["故障 3 · 端口", "ss -tlnp", "查看前端主机的监听进程", "以下命令在前端主机上运行。", "State  Recv-Q Send-Q Local Address:Port Peer Address:Port Process\nLISTEN 0      128          0.0.0.0:80        0.0.0.0:* users:((\"proxy\",pid=120,fd=6))", 85, "代理监听 80 端口；预期的本机上游端口 9000 未监听。"],
    ["故障 3 · 上游", "curl -i http://127.0.0.1:9000/healthz", "检查本机上游健康状态", "代理配置的上游地址是 127.0.0.1:9000。", "curl: (7) Failed to connect to 127.0.0.1 port 9000: Connection refused", 85, "上游连接被拒绝；查看代理日志。"],
    ["故障 3 · 日志", "journalctl -u demo-proxy -n 2 --no-pager", "查看代理错误日志", "命令在前端主机上运行。", "Jan 01 10:05:00 host proxy[120]: connect() failed (111: Connection refused) while connecting to upstream\nJan 01 10:05:00 host proxy[120]: upstream: http://127.0.0.1:9000/healthz", 80, "DNS 和前端均可用；应检查本机上游服务及其监听端口。"],
    ["节点 · 状态", "kubectl get nodes", "查看集群节点状态", "假设 node-1 的网络插件尚未就绪。", "NAME     STATUS     ROLES    AGE   VERSION\nnode-1   NotReady   <none>   10m   v1.30.0", 90, "NotReady 可能有多种原因，需要结合节点详情排查。"],
    ["节点 · 事件", "kubectl describe node node-1", "检查节点网络状态", "假设 node-1 的运行时报告网络未就绪。", "Name: node-1\nConditions:\n  Ready  False  KubeletNotReady\nEvents:\n  Warning  NetworkNotReady  CNI plugin not initialized", 85, "节点条件和事件有助于发现 CNI 初始化问题。"],
    ["插件 · 容器组", "kubectl get pods -n kube-system -o wide", "查看系统网络组件", "假设集群使用 Calico，插件 Pod 已运行。", "NAME                READY   STATUS    NODE\ncalico-node-abc     1/1     Running   node-1\ncoredns-abc         1/1     Running   node-1", 90, "先确认网络插件 Pod 是否在目标节点运行。"],
    ["插件 · 日志", "kubectl logs -n kube-system calico-node-abc", "查看网络插件日志", "假设 Pod calico-node-abc 只有一个容器。", "模拟日志：Calico node started", 80, "真实集群中容器名和日志内容可能不同。"],
    ["Pod · 地址", "kubectl get pod web -n demo -o wide", "查看业务 Pod IP 和节点", "假设 demo 命名空间的 web Pod 已运行。", "NAME  READY  STATUS   IP           NODE\nweb   1/1    Running  10.244.0.17  node-1", 90, "Pod IP 和所在节点是网络排查的起点。"],
    ["Pod · 事件", "kubectl describe pod web -n demo", "检查 Pod 网络创建事件", "假设 web 创建沙箱时遇到网络配置错误。", "Name: web\nEvents:\n  Warning  FailedCreatePodSandBox  network plugin failed to set up pod", 85, "沙箱创建失败时应查看事件及对应节点的插件日志。"],
    ["节点 · 配置", "ls /etc/cni/net.d/", "查看节点 CNI 配置目录", "假设以下命令在 node-1 上执行。", "10-calico.conflist", 85, "配置目录和文件名取决于具体运行时与插件。"],
    ["节点 · 插件", "ls /opt/cni/bin/", "查看节点 CNI 插件目录", "假设 node-1 的插件二进制文件放在该目录。", "calico  calico-ipam  loopback  portmap", 80, "缺失插件可导致 Pod 网络创建失败。"],
    ["节点 · 接口", "ip addr show", "查看节点网络接口", "假设在 node-1 上执行，输出为节选。", "2: eth0: <BROADCAST,UP,LOWER_UP>\n    inet 192.0.2.10/24\n3: vxlan.calico: <BROADCAST,UP,LOWER_UP>", 80, "接口状态和地址可辅助排查节点网络。"],
    ["节点 · 路由", "ip route", "查看节点路由", "假设在 node-1 上执行。", "default via 192.0.2.1 dev eth0\n10.244.0.0/24 dev vxlan.calico", 80, "路由决定报文的转发路径。"],
    ["Calico · 地址池", "calicoctl get ippool -o wide", "查看 Calico 地址池", "假设已配置 calicoctl 并有读取权限。", "NAME                 CIDR             DISABLED\ndefault-ipv4-ippool  10.244.0.0/16   false", 75, "地址池设置影响 Pod 可分配的 IP 范围。"],
    ["Calico · 分配", "calicoctl ipam show --show-blocks", "查看 IP 地址块分配", "假设已配置 Calico IPAM。", "GROUPING                   CIDR             IPS TOTAL  IPS IN USE\nIP Pool                    10.244.0.0/16    65536      64", 75, "检查地址块和用量可辅助排查地址耗尽。"],
    ["Calico · 地址", "calicoctl ipam show --ip=10.244.0.17", "检查指定 IP 的分配信息", "假设 10.244.0.17 是示例 Pod IP。", "IP 10.244.0.17 is allocated（模拟节选）", 70, "使用指定 IP 查询有助于追踪分配状态。"],
    ["Spiderpool · 地址池", "kubectl get spiderippool", "查看 Spiderpool 地址池", "假设集群安装了 Spiderpool CRD。", "NAME          VERSION   SUBNET\npool-demo     4         10.244.0.0/24", 75, "Spiderpool 的自定义资源依赖对应组件和 CRD。"],
    ["服务 · 端点", "kubectl get endpointslice -n demo", "查看服务端点", "假设 demo 服务关联到 Pod 10.244.0.17。", "NAME       ADDRESSTYPE   PORTS   ENDPOINTS\nweb-abc    IPv4          80      10.244.0.17", 85, "服务端点为空与 CNI 故障不同，应分别排查。"],
    ["节点 · 插件配置", "cat /etc/cni/net.d/10-calico.conflist", "查看 Calico CNI 配置", "假设命令在 node-1 上执行，文件包含 Calico 和 portmap 插件。", '{\"cniVersion\":\"0.3.1\",\"name\":\"k8s-pod-network\",\"plugins\":[{\"type\":\"calico\"},{\"type\":\"portmap\"}]}', 80, "CNI 配置描述插件链；内容依版本和部署方式而异。"],
    ["节点 · 路由查询", "ip route get 10.244.1.20", "检查到目标 Pod 的路由", "假设在 node-1 上执行，目标 Pod 位于另一节点。", "10.244.1.20 dev vxlan.calico src 192.0.2.10", 80, "路由查询帮助确认下一跳和出口接口。"],
    ["节点 · 隧道", "ip link show vxlan.calico", "查看 Calico VXLAN 接口", "假设集群使用 VXLAN，命令在 node-1 上执行。", "3: vxlan.calico: <BROADCAST,UP,LOWER_UP> mtu 1450 state UNKNOWN", 75, "仅适用于实际使用 VXLAN 的集群，接口状态需结合配置判断。"],
    ["节点 · 邻居", "ip neigh show", "查看邻居表", "假设在 node-1 上排查到网关的二层连接。", "192.0.2.1 dev eth0 lladdr 02:00:00:00:00:01 REACHABLE", 70, "邻居状态有助于发现 ARP 或邻居发现异常。"],
    ["节点 · 抓包", "tcpdump -ni eth0 -c 3 host 192.0.2.11", "捕获到另一节点的报文", "假设在 node-1 上有抓包权限，且目标节点正产生流量。", "模拟：捕获 3 个与 192.0.2.11 相关的报文。", 70, "真实抓包可能暴露业务数据，且会等待报文到达。"],
    ["Calico · 帮助", "calicoctl --help", "查看 Calico 命令帮助", "假设节点已安装且配置 calicoctl。", "Usage: calicoctl [options] <command> [<args>...]（模拟节选）", 65, "calicoctl 是 Calico 工具，并非 CNI 通用命令。"],
    ["Calico · BGP", "calicoctl node status", "查看 Calico 节点对等状态", "假设命令在使用 BGP 的 Calico 节点上执行。", "Calico process is running.\nIPv4 BGP status\nPeer address   State\n192.0.2.11     up", 75, "BGP 状态仅与使用 BGP 的网络模式相关。"],
    ["Calico · 地址池详情", "calicoctl get ippools default-ipv4-ippool -o yaml", "查看 Calico 地址池配置", "假设已配置 calicoctl，地址池存在。", "apiVersion: projectcalico.org/v3\nkind: IPPool\nmetadata:\n  name: default-ipv4-ippool\nspec:\n  cidr: 10.244.0.0/16\n  disabled: false", 75, "检查地址池范围和启用状态；实际配置以集群为准。"],
    ["Spiderpool · 端点", "kubectl get spiderendpoints.spiderpool.spidernet.io -n demo", "查看 Spiderpool 端点", "假设集群安装 Spiderpool CRD，demo 中存在 web 端点。", "NAME   AGE\nweb    5m", 75, "SpiderEndpoint 是 Spiderpool 的自定义资源，不是通用 Kubernetes 对象。"],
    ["Spiderpool · 多网卡", "kubectl get spidermultusconfigs.spiderpool.spidernet.io -n kube-system", "查看 Spiderpool 多网卡配置", "假设集群安装对应 CRD，kube-system 中存在配置。", "NAME         AGE\nmulti-demo   5m", 70, "SpiderMultusConfig 用于管理多网卡相关配置。"],
    ["策略 · 列表", "kubectl get networkpolicy -n demo", "查看命名空间网络策略", "假设 demo 有限制入站流量的策略。", "NAME           POD-SELECTOR   AGE\ndefault-deny   <none>         5m", 85, "网络策略是否生效取决于集群网络插件支持。"],
    ["策略 · 详情", "kubectl describe networkpolicy default-deny -n demo", "检查拒绝入站策略", "假设策略选中 demo 中所有 Pod，且没有允许入站的规则。", "Name: default-deny\nPodSelector: <none>\nAllowing ingress traffic:\n  <none>\nPolicy Types: Ingress", 80, "确认 selector 和规则，再判断特定流量是否被允许。"],
    ["DNS · 服务", "kubectl get svc -n kube-system kube-dns", "查看集群 DNS 服务", "假设集群 DNS 服务名为 kube-dns。", "NAME       TYPE        CLUSTER-IP    PORT(S)\nkube-dns   ClusterIP   10.96.0.10   53/UDP,53/TCP", 80, "DNS 服务存在不代表后端和网络一定正常。"],
    ["DNS · 查询", "kubectl exec -n demo dns-test -- nslookup kubernetes.default", "从 Pod 查询集群 DNS", "假设 dns-test 容器安装了 nslookup 且可访问 CoreDNS。", "Server: 10.96.0.10\nName: kubernetes.default.svc.cluster.local\nAddress: 10.96.0.1", 85, "DNS 查询需在有相应工具的 Pod 内执行。"],
    ["连通性 · Pod", "kubectl exec -n demo net-test -- ping -c 2 10.244.1.20", "从 Pod 测试目标 Pod 连通性", "假设 net-test 包含 ping 且网络策略允许 ICMP。", "2 packets transmitted, 2 received, 0% packet loss", 80, "ICMP 成功不代表应用端口可用；失败也可能由策略导致。"]
  ];

  const levels = exercises.map(([tag, command, title, context, output, frequencyScore, explanation]) => ({
    tag, title, context, answers: [command], output, frequencyScore, explanation
  }));
  window.startCommandGame({
    levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "网络排障"
  });
})();
