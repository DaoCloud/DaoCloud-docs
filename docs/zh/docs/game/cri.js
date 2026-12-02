(() => {
  if (!document.getElementById("kubectl-game")) return;
  const exercises = [
    ["入门 · 帮助", "crictl --help", "查看 crictl 帮助", "假设节点已安装 crictl。", "COMMANDS: pods, ps, images, inspect, logs, stats（模拟节选）", 80, "crictl 是 CRI 兼容运行时的命令行客户端。"],
    ["运行时 · 配置", "cat /etc/crictl.yaml", "查看运行时连接配置", "假设节点的配置文件指定 containerd socket。", "runtime-endpoint: unix:///run/containerd/containerd.sock\nimage-endpoint: unix:///run/containerd/containerd.sock", 80, "实际路径取决于节点运行时配置。"],
    ["运行时 · 信息", "crictl info", "查看运行时信息", "假设已配置运行时端点并且服务正常。", '{\n  \"status\": {\"conditions\": [{\"type\": \"RuntimeReady\", \"status\": true}, {\"type\": \"NetworkReady\", \"status\": true}]}\n}', 90, "运行时和网络就绪状态有助于定位节点问题。"],
    ["运行时 · 版本", "crictl version", "查看 CRI 运行时版本", "假设节点使用 containerd。", "Version:  0.1.0\nRuntimeName:  containerd\nRuntimeVersion:  1.7.0\nRuntimeApiVersion:  v1", 75, "显示的是示例运行时版本，不代表当前环境。"],
    ["沙箱 · 列表", "crictl pods", "查看 Pod 沙箱", "假设节点运行 demo 命名空间的 web 沙箱。", "POD ID       CREATED        STATE   NAME      NAMESPACE  ATTEMPT\nabc123       2 minutes ago  Ready   web       demo       0", 90, "Pod sandbox 是运行时为 Pod 创建的环境。"],
    ["沙箱 · 检查", "crictl inspectp abc123", "检查 Pod 沙箱", "假设 abc123 是沙箱 ID。", '{\"status\":{\"id\":\"abc123\",\"state\":\"SANDBOX_READY\",\"metadata\":{\"name\":\"web\",\"namespace\":\"demo\"}}}', 85, "inspectp 面向沙箱，inspect 面向容器。"],
    ["容器 · 运行", "crictl ps", "查看运行中的容器", "假设 web 容器正在运行。", "CONTAINER  IMAGE       CREATED        STATE    NAME  ATTEMPT  POD ID\nc123       nginx:1.27  2 minutes ago  Running  web   0        abc123", 90, "默认只列出运行中的容器。"],
    ["容器 · 全部", "crictl ps -a", "查看包括已退出容器在内的列表", "假设 web 曾因配置错误退出。", "CONTAINER  IMAGE       CREATED        STATE   NAME  ATTEMPT  POD ID\nc456       nginx:1.27  5 minutes ago  Exited  web   0        abc123", 90, "-a 可查看退出的容器。"],
    ["容器 · 检查", "crictl inspect c456", "检查已退出容器", "假设 c456 是已退出容器的 ID。", '{\"status\":{\"id\":\"c456\",\"state\":\"CONTAINER_EXITED\",\"exitCode\":1,\"reason\":\"Error\"}}', 85, "退出码与原因有助于缩小排障范围。"],
    ["容器 · 日志", "crictl logs c456", "查看容器日志", "假设 c456 的日志仍保留在节点。", "模拟日志：configuration file not found", 90, "容器日志可提供启动失败的线索。"],
    ["容器 · 最近日志", "crictl logs --tail 10 c456", "查看最近 10 行容器日志", "假设 c456 的日志仍保留在节点。", "模拟日志：configuration file not found", 80, "--tail 限制日志行数。"],
    ["镜像 · 列表", "crictl images", "查看节点本地镜像", "假设示例节点已缓存 nginx 镜像。", "IMAGE  TAG   IMAGE ID  SIZE\nnginx  1.27  img123    190MB", 85, "节点镜像列表可用于排查拉取问题。"],
    ["镜像 · 详细信息", "crictl inspecti nginx:1.27", "查看镜像详情", "假设该镜像已存在于节点。", '{\"status\":{\"id\":\"sha256:example\",\"repoTags\":[\"nginx:1.27\"]}}', 75, "inspecti 查看镜像元数据。"],
    ["资源 · 容器", "crictl stats", "查看容器资源统计", "假设运行时支持容器统计。", "CONTAINER  CPU %  MEM\nc123       0.10   12MB", 80, "统计输出和可用指标依赖运行时实现。"],
    ["排障 · 日志", "journalctl -u containerd -n 10 --no-pager", "查看运行时服务日志", "假设在使用 systemd 的 containerd 节点上。", "模拟日志：containerd service started", 80, "CRI 无法连接时可结合运行时服务日志排查。"],
    ["运行时 · 指定端点", "crictl --runtime-endpoint unix:///run/containerd/containerd.sock info", "指定 containerd 运行时端点", "假设 socket 存在，当前用户有访问权限。", '{\"status\":{\"conditions\":[{\"type\":\"RuntimeReady\",\"status\":true}]}}', 80, "显式指定端点可避免连接到错误的运行时。"],
    ["运行时 · 服务", "systemctl status containerd --no-pager", "查看 containerd 服务状态", "假设节点由 systemd 管理 containerd。", "● containerd.service - containerd container runtime\n   Active: active (running)", 85, "运行时未启动时应先检查服务和节点环境。"],
    ["沙箱 · 命名空间", "crictl pods --namespace demo", "按命名空间筛选沙箱", "假设节点有 demo 命名空间的 web 沙箱。", "POD ID   STATE   NAME   NAMESPACE\nabc123   Ready   web    demo", 80, "筛选条件只作用于当前节点的沙箱。"],
    ["沙箱 · 名称", "crictl pods --name web", "按名称筛选沙箱", "假设节点有名为 web 的沙箱。", "POD ID   STATE   NAME   NAMESPACE\nabc123   Ready   web    demo", 75, "--name 根据 Pod 名称筛选。"],
    ["沙箱 · ID", "crictl pods -q", "只列出沙箱 ID", "假设当前节点只有一个示例沙箱。", "abc123", 70, "-q 只显示 ID，便于后续检查。"],
    ["沙箱 · 结构化", "crictl pods -o json", "以 JSON 查看沙箱列表", "假设节点有 demo/web 沙箱。", '{\"items\":[{\"id\":\"abc123\",\"metadata\":{\"name\":\"web\",\"namespace\":\"demo\"},\"state\":\"SANDBOX_READY\"}]}', 75, "结构化输出便于提取元数据；字段随运行时和版本变化。"],
    ["容器 · 沙箱筛选", "crictl ps -a --pod abc123", "查看沙箱中的所有容器", "假设沙箱 abc123 下的 web 容器曾退出。", "CONTAINER  IMAGE       STATE   NAME  POD ID\nc456       nginx:1.27  Exited  web   abc123", 85, "按沙箱筛选可将容器与 Pod 关联起来。"],
    ["容器 · 名称", "crictl ps --name web", "按容器名称筛选", "假设 web 容器正在运行。", "CONTAINER  IMAGE       STATE    NAME  POD ID\nc123       nginx:1.27  Running  web   abc123", 75, "容器名称筛选不会搜索其他节点。"],
    ["容器 · 状态", "crictl ps -a --state exited", "筛选已退出的容器", "假设当前节点有一个退出的 web 容器。", "CONTAINER  IMAGE       STATE   NAME  POD ID\nc456       nginx:1.27  Exited  web   abc123", 80, "退出容器可进一步通过 inspect 和 logs 排查。"],
    ["日志 · 时间戳", "crictl logs --timestamps c456", "查看带时间戳的容器日志", "假设 c456 有一条失败日志。", "2026-01-01T10:00:00Z configuration file not found", 75, "时间戳可用于关联节点事件和运行时日志。"],
    ["日志 · 跟随", "crictl logs -f c123", "持续查看运行中容器日志", "假设 c123 正在运行；真实命令持续等待新日志。", "模拟日志：server started\n（持续跟随）", 75, "跟随日志时真实终端不会立即结束。"],
    ["镜像 · 过滤", "crictl images --filter 'reference=nginx'", "筛选 nginx 本地镜像", "假设节点缓存了 nginx:1.27。", "IMAGE  TAG   IMAGE ID  SIZE\nnginx  1.27  img123    190MB", 75, "reference 过滤镜像列表，不会拉取镜像。"],
    ["镜像 · 摘要", "crictl images --digests", "查看本地镜像摘要", "假设节点的 nginx 镜像有摘要信息。", "IMAGE  TAG   DIGEST           IMAGE ID  SIZE\nnginx  1.27  sha256:example   img123    190MB", 70, "摘要用于区分同一标签指向的不同镜像内容。"],
    ["运行时 · 磁盘", "crictl imagefsinfo", "查看镜像文件系统使用情况", "假设运行时支持镜像文件系统统计。", '{\"imageFilesystems\":[{\"usedBytes\":{\"value\":\"1073741824\"}}]}', 75, "磁盘统计依赖 CRI 运行时提供的数据。"],
    ["排障 · kubelet", "journalctl -u kubelet -n 10 --no-pager", "查看 kubelet 运行时连接日志", "假设节点上 kubelet 无法连接 CRI socket。", "模拟日志：failed to connect to container runtime", 80, "应检查 kubelet 配置的端点、运行时进程和 socket 权限。"]
  ];
  const levels = exercises.map(([tag, command, title, context, output, frequencyScore, explanation]) => ({ tag, title, context, answers: [command], output, frequencyScore, explanation }));
  window.startCommandGame({ levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "CRI 容器排障" });
})();
