(() => {
  if (!document.getElementById("kubectl-game")) return;

  const exercises = [
    ["资源 · 版本", "apiVersion: v1", "指定核心 API 版本", "示例为 Pod 资源的顶层字段。", "apiVersion: v1\nkind: Pod", 95],
    ["资源 · 类型", "kind: Pod", "声明资源类型", "示例资源是 Pod。", "apiVersion: v1\nkind: Pod", 95],
    ["资源 · 名称", "name: web", "设置资源名称", "该字段位于 metadata 下。", "metadata:\n  name: web", 95],
    ["资源 · 命名空间", "namespace: dev", "设置命名空间", "该字段位于 metadata 下。", "metadata:\n  namespace: dev", 85],
    ["标签 · 应用", "app: web", "添加应用标签", "该字段位于 metadata.labels 下。", "metadata:\n  labels:\n    app: web", 90],
    ["工作负载 · 类型", "kind: Deployment", "声明 Deployment 资源", "Deployment 使用 apps/v1 API。", "apiVersion: apps/v1\nkind: Deployment", 90],
    ["工作负载 · 副本", "replicas: 3", "设置期望副本数", "该字段位于 Deployment 的 spec 下。", "spec:\n  replicas: 3", 90],
    ["容器 · 名称", "name: app", "设置容器名称", "该字段位于 containers 列表中的一个容器下。", "containers:\n  - name: app", 90],
    ["容器 · 镜像", "image: nginx:1.27", "指定容器镜像", "该字段位于一个容器下。", "containers:\n  - name: app\n    image: nginx:1.27", 95],
    ["容器 · 拉取策略", "imagePullPolicy: IfNotPresent", "设置镜像拉取策略", "该字段位于一个容器下。", "containers:\n  - name: app\n    imagePullPolicy: IfNotPresent", 75],
    ["容器 · 端口", "containerPort: 8080", "声明容器端口", "该字段位于容器的 ports 列表中。", "containers:\n  - name: app\n    ports:\n      - containerPort: 8080", 85],
    ["服务 · 类型", "type: ClusterIP", "设置 Service 类型", "该字段位于 Service 的 spec 下。", "spec:\n  type: ClusterIP", 85],
    ["服务 · 端口", "port: 80", "设置 Service 端口", "该字段位于 Service 的 ports 列表中。", "spec:\n  ports:\n    - port: 80\n      targetPort: 8080", 90],
    ["服务 · 目标端口", "targetPort: 8080", "设置服务的目标端口", "该字段位于 Service 的 ports 列表中。", "spec:\n  ports:\n    - port: 80\n      targetPort: 8080", 85],
    ["配置 · 开关", "enabled: true", "使用布尔值配置开关", "这是一个独立的 YAML 字段示例。", "enabled: true", 70],
    ["资源 · 版本", "apiVersion: apps/v1", "指定工作负载 API 版本", "示例为 Deployment 的顶层字段。", "apiVersion: apps/v1\nkind: Deployment", 90],
    ["资源 · 类型", "kind: Service", "声明 Service 资源", "Service 使用 v1 API。", "apiVersion: v1\nkind: Service", 90],
    ["资源 · 类型", "kind: ConfigMap", "声明 ConfigMap 资源", "ConfigMap 使用 v1 API。", "apiVersion: v1\nkind: ConfigMap", 85],
    ["资源 · 类型", "kind: Secret", "声明 Secret 资源", "Secret 使用 v1 API。", "apiVersion: v1\nkind: Secret", 85],
    ["资源 · 类型", "kind: Namespace", "声明命名空间资源", "Namespace 使用 v1 API。", "apiVersion: v1\nkind: Namespace", 80],
    ["资源 · 类型", "kind: Job", "声明一次性任务资源", "Job 使用 batch/v1 API。", "apiVersion: batch/v1\nkind: Job", 80],
    ["资源 · 版本", "apiVersion: batch/v1", "指定任务 API 版本", "示例为 Job 的顶层字段。", "apiVersion: batch/v1\nkind: Job", 80],
    ["标签 · 版本", "version: v1", "设置版本标签", "该字段位于 metadata.labels 下。", "metadata:\n  labels:\n    version: v1", 80],
    ["注解 · 描述", "description: demo", "添加描述注解", "该字段位于 metadata.annotations 下。", "metadata:\n  annotations:\n    description: demo", 70],
    ["调度 · 节点", "nodeName: worker-1", "指定 Pod 运行的节点", "该字段位于 Pod 的 spec 下。", "spec:\n  nodeName: worker-1", 55],
    ["容器 · 环境变量", "name: LOG_LEVEL", "设置环境变量名称", "该字段位于容器的 env 列表中。", "env:\n  - name: LOG_LEVEL\n    value: info", 80],
    ["容器 · 环境变量", "value: info", "设置环境变量的值", "该字段位于容器的 env 列表中。", "env:\n  - name: LOG_LEVEL\n    value: info", 80],
    ["容器 · 协议", "protocol: TCP", "设置端口协议", "该字段位于容器的 ports 列表中。", "ports:\n  - containerPort: 8080\n    protocol: TCP", 75],
    ["容器 · 工作目录", "workingDir: /app", "设置容器工作目录", "该字段位于一个容器下。", "containers:\n  - name: app\n    workingDir: /app", 70],
    ["容器 · 标准输入", "stdin: true", "为容器启用标准输入", "该字段位于一个容器下。", "containers:\n  - name: app\n    stdin: true", 55],
    ["容器 · 终端", "tty: true", "为容器分配终端", "该字段位于一个容器下。", "containers:\n  - name: app\n    tty: true", 55],
    ["资源 · CPU 请求", "cpu: 100m", "设置 CPU 请求", "该字段位于容器的 resources.requests 下。", "resources:\n  requests:\n    cpu: 100m", 90],
    ["资源 · 内存请求", "memory: 128Mi", "设置内存请求", "该字段位于容器的 resources.requests 下。", "resources:\n  requests:\n    memory: 128Mi", 90],
    ["资源 · CPU 限制", "cpu: 500m", "设置 CPU 限制", "该字段位于容器的 resources.limits 下。", "resources:\n  limits:\n    cpu: 500m", 90],
    ["资源 · 内存限制", "memory: 256Mi", "设置内存限制", "该字段位于容器的 resources.limits 下。", "resources:\n  limits:\n    memory: 256Mi", 90],
    ["探针 · 路径", "path: /healthz", "设置健康检查路径", "该字段位于探针的 httpGet 下。", "livenessProbe:\n  httpGet:\n    path: /healthz\n    port: 8080", 85],
    ["探针 · 延迟", "initialDelaySeconds: 10", "设置探针首次检查前的延迟", "该字段位于容器的 livenessProbe 下。", "livenessProbe:\n  initialDelaySeconds: 10", 80],
    ["探针 · 间隔", "periodSeconds: 5", "设置探针检查间隔", "该字段位于容器的 readinessProbe 下。", "readinessProbe:\n  periodSeconds: 5", 80],
    ["探针 · 超时", "timeoutSeconds: 2", "设置探针超时时间", "该字段位于容器的 readinessProbe 下。", "readinessProbe:\n  timeoutSeconds: 2", 75],
    ["服务 · 类型", "type: NodePort", "设置节点端口服务类型", "该字段位于 Service 的 spec 下。", "spec:\n  type: NodePort", 75],
    ["服务 · 节点端口", "nodePort: 30080", "指定服务的节点端口", "该字段位于 NodePort Service 的 ports 列表中。", "spec:\n  type: NodePort\n  ports:\n    - port: 80\n      nodePort: 30080", 70],
    ["存储 · 挂载", "mountPath: /data", "设置容器内的挂载路径", "该字段位于 volumeMounts 列表中。", "volumeMounts:\n  - name: data\n    mountPath: /data", 85],
    ["存储 · 只读", "readOnly: true", "将卷挂载为只读", "该字段位于 volumeMounts 列表中。", "volumeMounts:\n  - name: data\n    mountPath: /data\n    readOnly: true", 75],
    ["任务 · 重启", "restartPolicy: Never", "设置 Pod 不自动重启", "该字段位于 Job 的 Pod 模板 spec 下。", "spec:\n  restartPolicy: Never", 80],
    ["任务 · 重试", "backoffLimit: 3", "设置 Job 失败重试次数上限", "该字段位于 Job 的 spec 下。", "spec:\n  backoffLimit: 3", 75],
    ["任务 · 并行", "parallelism: 2", "设置 Job 的并行 Pod 数", "该字段位于 Job 的 spec 下。", "spec:\n  parallelism: 2", 70],
    ["安全 · 非 root", "runAsNonRoot: true", "要求容器以非 root 用户运行", "该字段位于 securityContext 下。", "securityContext:\n  runAsNonRoot: true", 80],
    ["安全 · 用户", "runAsUser: 1000", "指定容器运行用户 ID", "该字段位于 securityContext 下。", "securityContext:\n  runAsUser: 1000", 75],
    ["配置 · 字符串", 'message: "hello"', "使用引号表示字符串", "这是一个独立的 YAML 字段示例。", 'message: "hello"', 75],
    ["配置 · 列表", "ports: [80, 443]", "使用行内列表表示端口", "这是一个独立的 YAML 字段示例。", "ports: [80, 443]", 70],
    ["完整资源 · Deployment", "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\nspec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: web\n  template:\n    metadata:\n      labels:\n        app: web\n    spec:\n      containers:\n        - name: web\n          image: nginx:1.27\n          ports:\n            - containerPort: 80", "编写完整的 Deployment", "创建两个 web 副本，使用 nginx 镜像。注意 YAML 缩进。", "模拟结果：Deployment web，期望副本数 2，镜像 nginx:1.27。", 85],
    ["完整资源 · Service", "apiVersion: v1\nkind: Service\nmetadata:\n  name: web\nspec:\n  selector:\n    app: web\n  ports:\n    - port: 80\n      targetPort: 80\n  type: ClusterIP", "编写完整的 Service", "通过 app: web 标签选择后端 Pod。注意 YAML 缩进。", "模拟结果：Service web，通过 ClusterIP 的 80 端口访问后端。", 85],
    ["完整资源 · ConfigMap", "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-config\ndata:\n  LOG_LEVEL: info\n  APP_MODE: production", "编写完整的 ConfigMap", "配置两项字符串数据。注意 YAML 缩进。", "模拟结果：ConfigMap app-config，包含 LOG_LEVEL 和 APP_MODE。", 80]
  ];

  const levels = exercises.map(([tag, command, title, context, output, frequencyScore]) => ({
    tag, title, context, answers: [command], output, frequencyScore, explanation: `${title}。`
  }));
  window.startCommandGame({
    levels, outputFor: index => levels[index].output, resetEnvironment: () => {},
    gameName: "YAML", itemName: "配置", prompt: ">",
    prepareInput: value => value.includes("\n") || value.includes("\r")
      ? value.replace(/\r\n?/g, "\n").replace(/^\n+|\n+$/g, "").replace(/[ \t]+$/gm, "")
      : value.trim().replace(/\s+/g, " ")
  });
})();
