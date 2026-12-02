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
    ["配置 · 开关", "enabled: true", "使用布尔值配置开关", "这是一个独立的 YAML 字段示例。", "enabled: true", 70]
  ];

  const levels = exercises.map(([tag, command, title, context, output, frequencyScore]) => ({
    tag, title, context, answers: [command], output, frequencyScore, explanation: `${title}。`
  }));
  window.startCommandGame({
    levels, outputFor: index => levels[index].output, resetEnvironment: () => {},
    gameName: "YAML", itemName: "配置片段", prompt: ">"
  });
})();
