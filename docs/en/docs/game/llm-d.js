(() => {
  if (!document.getElementById("kubectl-game")) return;
  const exercises = [
    ["准备 · 命名空间", "kubectl create namespace llm-d-quickstart --dry-run=client -o yaml", "生成命名空间配置", "参考 release-1.0 快速入门；此命令只生成 YAML。", "apiVersion: v1\nkind: Namespace\nmetadata:\n  name: llm-d-quickstart", 80, "客户端 dry-run 只生成配置，不创建资源。"],
    ["准备 · GPU", "kubectl get nodes -o custom-columns='NAME:.metadata.name,GPUs:.status.allocatable.nvidia\\.com/gpu'", "查看节点可分配 GPU", "假设示例集群有一个提供 4 个 NVIDIA GPU 的节点。", "NAME     GPUs\nnode-1   4", 85, "先检查资源是否满足部署需求。"],
    ["部署 · 路由", "helm install quickstart ${ROUTER_STANDALONE_CHART} -f guides/recipes/router/base.values.yaml -f guides/optimized-baseline/router/optimized-baseline.values.yaml -n llm-d-quickstart --version ${ROUTER_CHART_VERSION}", "安装独立路由组件", "在 llm-d 仓库根目录，已按指南加载 guides/env.sh 并设置相关变量。", "NAME: quickstart\nNAMESPACE: llm-d-quickstart\nSTATUS: deployed\nREVISION: 1", 80, "路由组件使用指南中的 Chart 和配置文件。"],
    ["部署 · 模型", "kubectl apply -n llm-d-quickstart -k guides/optimized-baseline/modelserver/gpu/vllm/base/", "部署 vLLM 模型服务", "在 llm-d 仓库根目录；假设依赖和模型访问凭据已配置。", "deployment.apps/ms-quickstart-llm-d-modelservice configured", 85, "该命令使用指南中的 Kustomize 目录。"],
    ["状态 · Pod", "kubectl get pods -n llm-d-quickstart", "查看部署的 Pod", "示例路由和模型服务均已就绪。", "NAME                          READY   STATUS    RESTARTS   AGE\nquickstart-epp-abc            1/1     Running   0          2m\nmodelservice-abc              1/1     Running   0          2m", 90, "确认路由和模型服务 Pod 的状态。"],
    ["状态 · 指南", "kubectl get pods -l llm-d.ai/guide=optimized-baseline -n llm-d-quickstart", "筛选指南部署的 Pod", "示例集群中模型服务已就绪。", "NAME                  READY   STATUS    RESTARTS   AGE\nmodelservice-abc      1/1     Running   0          2m", 80, "标签可用于定位该指南创建的资源。"],
    ["排障 · 事件", "kubectl describe pod -l llm-d.ai/guide=optimized-baseline -n llm-d-quickstart", "查看模型 Pod 的调度事件", "假设某 Pod 因可用 GPU 不足而等待。", "Name: modelservice-abc\nStatus: Pending\nEvents:\n  Warning  FailedScheduling  Insufficient nvidia.com/gpu", 85, "Pending 时可从事件检查资源和调度问题。"],
    ["状态 · 服务", "kubectl get service quickstart-epp -n llm-d-quickstart", "查看推理路由服务", "假设 quickstart-epp 服务已创建。", "NAME             TYPE        CLUSTER-IP      EXTERNAL-IP   PORT(S)    AGE\nquickstart-epp   ClusterIP   10.96.100.10    <none>        9002/TCP   2m", 80, "服务信息可用于检查集群内路由入口。"],
    ["准备 · 仓库", "git checkout release-1.0", "切换到指南版本", "假设已克隆 llm-d 仓库；此处不连接远程仓库。", "模拟：已切换到 release-1.0。", 80, "快速入门以 release-1.0 分支为参考。"],
    ["准备 · 环境", "source ${REPO_ROOT}/guides/env.sh", "加载指南环境变量", "假设 REPO_ROOT 指向 llm-d 仓库根目录。", "", 80, "该脚本为指南设置 Chart 等环境变量。"],
    ["准备 · 命名空间", "kubectl create namespace llm-d-quickstart --dry-run=client -o yaml | kubectl apply -f -", "创建目标命名空间", "假设集群可访问且拥有创建命名空间的权限。", "namespace/llm-d-quickstart created", 80, "生成命名空间配置后通过管道应用。"],
    ["准备 · 扩展", "kubectl get crd | grep inference", "检查推理扩展 CRD", "假设 Gateway API Inference Extension 已安装。", "inferencepools.inference.networking.k8s.io   2026-01-01T00:00:00Z", 75, "CRD 是部署推理扩展资源的前置条件。"],
    ["状态 · Helm", "helm list -n llm-d-quickstart", "列出命名空间中的发布", "假设路由发布已安装。", "NAME        NAMESPACE          REVISION  STATUS\nquickstart  llm-d-quickstart   1         deployed", 85, "Helm 发布状态可辅助确认安装是否成功。"],
    ["状态 · 发布", "helm status quickstart -n llm-d-quickstart", "查看路由发布状态", "假设 quickstart 发布已安装。", "NAME: quickstart\nNAMESPACE: llm-d-quickstart\nSTATUS: deployed\nREVISION: 1", 80, "status 展示指定发布的当前状态。"],
    ["状态 · 配置", "helm get values quickstart -n llm-d-quickstart", "查看发布的用户配置", "假设 quickstart 发布已安装。", "USER-SUPPLIED VALUES:\nprovider:\n  name: example", 70, "使用该命令检查安装时提供的配置；输出为虚构示例。"],
    ["状态 · 工作负载", "kubectl get deployments -n llm-d-quickstart", "查看 Deployment 就绪情况", "假设示例模型服务的 Deployment 已就绪。", "NAME                               READY   UP-TO-DATE   AVAILABLE\nms-quickstart-llm-d-modelservice   2/2     2            2", 85, "READY 与 AVAILABLE 可用于检查副本是否就绪。"],
    ["状态 · 详细信息", "kubectl get pods -n llm-d-quickstart -o wide", "查看 Pod 所在节点", "假设示例集群中模型服务运行在 GPU 节点。", "NAME                 READY   STATUS    NODE\nmodelservice-abc     1/1     Running   gpu-node-1", 80, "-o wide 显示节点等额外信息。"],
    ["状态 · 端点", "kubectl get endpointslice -n llm-d-quickstart", "查看服务端点", "假设命名空间中存在已就绪的服务端点。", "NAME                   ADDRESSTYPE   PORTS   ENDPOINTS\nquickstart-epp-abc     IPv4          9002    10.244.0.12", 75, "EndpointSlice 可用于检查服务是否关联到后端地址。"],
    ["状态 · 路由地址", "kubectl get service quickstart-epp -n llm-d-quickstart -o jsonpath='{.spec.clusterIP}'", "提取路由服务 ClusterIP", "假设示例路由服务已创建。", "10.96.100.10", 80, "指南使用 ClusterIP 从集群内部访问路由。"],
    ["状态 · 等待", "bash ${REPO_ROOT}/guides/scripts/wait-for-pods-ready.sh -l llm-d.ai/guide=optimized-baseline -n llm-d-quickstart", "等待模型 Pod 就绪", "假设 REPO_ROOT 已设置，且示例模型服务最终就绪。", "模拟：匹配标签的 Pod 已就绪。", 75, "指南提供的脚本按标签等待 Pod 就绪。"],
    ["排障 · 日志", "kubectl logs modelservice-abc -n llm-d-quickstart", "查看模型服务日志", "假设示例 Pod 名为 modelservice-abc。", "模拟日志：模型加载完成，服务已就绪。", 85, "Pod 名称和日志内容均为示例。"],
    ["排障 · 上次日志", "kubectl logs modelservice-abc -n llm-d-quickstart --previous", "查看重启前的日志", "假设示例 Pod 中的容器曾经重启。", "模拟日志：GPU out of memory", 80, "--previous 查看同一容器前一次运行的日志。"],
    ["排障 · 事件", "kubectl get events -n llm-d-quickstart --sort-by=.metadata.creationTimestamp", "按时间查看命名空间事件", "假设模型 Pod 因资源不足而等待调度。", "LAST SEEN   TYPE      REASON             OBJECT\n1m          Warning   FailedScheduling   pod/modelservice-abc", 80, "事件可以帮助定位调度和镜像拉取问题。"],
    ["排障 · 镜像", "kubectl describe pod modelservice-abc -n llm-d-quickstart", "查看 Pod 启动失败原因", "假设示例 Pod 无法拉取镜像。", "Name: modelservice-abc\nStatus: Pending\nEvents:\n  Warning  Failed  Failed to pull image", 80, "describe 的事件区可帮助定位拉取失败。"],
    ["排障 · 部署", "kubectl rollout status deployment/ms-quickstart-llm-d-modelservice -n llm-d-quickstart", "检查模型部署进度", "假设示例 Deployment 已完成滚动发布。", 'deployment \"ms-quickstart-llm-d-modelservice\" successfully rolled out', 75, "rollout status 等待 Deployment 的发布状态。"],
    ["接口 · 模型", "curl http://${IP}/v1/models", "从集群内查看模型列表", "假设已在集群内的调试容器中，IP 是路由服务 ClusterIP。", '{"object":"list","data":[{"id":"Qwen/Qwen3-32B","object":"model"}]}', 75, "ClusterIP 通常只能从集群网络内部访问。"],
    ["接口 · 补全", "curl http://${IP}/v1/completions -H 'Content-Type: application/json' -d '{\"model\":\"Qwen/Qwen3-32B\",\"prompt\":\"How are you today?\",\"max_tokens\":16}'", "通过路由发送补全请求", "假设已在集群内调试容器中，IP 为路由服务 ClusterIP。", '{"object":"text_completion","choices":[{"index":0,"text":" I am doing well.","finish_reason":"stop"}]}', 80, "请求经过路由转发到模型服务；输出为模拟。"],
    ["排障 · 容量", "kubectl describe node gpu-node-1", "检查节点 GPU 容量", "假设示例 GPU 节点可分配 4 个 GPU。", "Name: gpu-node-1\nAllocatable:\n  nvidia.com/gpu: 4", 75, "对照节点可分配资源和 Pod 请求排查调度问题。"],
    ["卸载 · 路由", "helm uninstall quickstart -n llm-d-quickstart", "卸载路由发布", "示例发布已安装；本关仅为模拟。", 'release \"quickstart\" uninstalled', 75, "卸载前请确认目标发布和命名空间。"],
    ["清理 · 命名空间", "kubectl delete namespace llm-d-quickstart", "删除练习命名空间", "示例命名空间存在；真实操作会删除其中的资源。", 'namespace \"llm-d-quickstart\" deleted', 70, "删除命名空间有破坏性，实际操作前应确认目标。"]
  ];
  const levels = exercises.map(([tag, command, title, context, output, frequencyScore, explanation]) => ({ tag, title, context, answers: [command], output, frequencyScore, explanation }));
  window.startCommandGame({ levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "llm-d" });
})();
