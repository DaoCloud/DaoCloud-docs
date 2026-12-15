(() => {
  if (!document.getElementById("kubectl-game")) return;
  const exercises = [
    ["入门 · 帮助", "kubectl kustomize --help", "查看构建帮助", "假设已安装支持 Kustomize 的 kubectl。", "Build a set of KRM resources using a 'kustomization.yaml' file.（节选）", 80, "kubectl kustomize 根据目录中的配置构建资源。"],
    ["基础 · 文件", "cat base/kustomization.yaml", "查看基础配置", "假设 base 引用了 deployment.yaml 和 service.yaml。", "resources:\n- deployment.yaml\n- service.yaml", 85, "resources 指定要组合的资源。"],
    ["基础 · 构建", "kubectl kustomize base", "构建基础配置", "假设 base 定义了 Deployment 和 Service，名称均为 web。", "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\n---\napiVersion: v1\nkind: Service\nmetadata:\n  name: web", 90, "构建只输出资源清单，不会创建集群资源。"],
    ["环境 · 开发", "cat overlays/dev/kustomization.yaml", "查看开发环境配置", "假设开发环境引用 base 并设置名称前缀。", "resources:\n- ../../base\nnamePrefix: dev-", 80, "overlay 可引用基础配置并添加环境差异。"],
    ["环境 · 构建", "kubectl kustomize overlays/dev", "构建开发环境配置", "假设 dev overlay 为基础 Deployment web 添加 dev- 前缀。", "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: dev-web\n（模拟节选）", 90, "渲染后的名称反映 overlay 配置。"],
    ["环境 · 生产", "cat overlays/prod/kustomization.yaml", "查看生产环境补丁", "假设 prod overlay 引用 base 和副本数补丁。", "resources:\n- ../../base\npatches:\n- path: replicas.yaml", 80, "patches 用于将环境差异应用到基础资源。"],
    ["补丁 · 内容", "cat overlays/prod/replicas.yaml", "查看副本数补丁", "假设补丁将 Deployment web 的副本数设为 3。", "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\nspec:\n  replicas: 3", 80, "补丁按资源类型和名称定位目标。"],
    ["环境 · 生产构建", "kubectl kustomize overlays/prod", "构建生产环境配置", "假设 prod overlay 为 web 设置 3 个副本。", "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\nspec:\n  replicas: 3\n（模拟节选）", 85, "渲染结果应包含生产环境的副本数。"],
    ["生成 · 配置", "cat config/kustomization.yaml", "查看 ConfigMap 生成器", "假设目录 config 包含日志级别配置。", "configMapGenerator:\n- name: app-config\n  literals:\n  - LOG_LEVEL=info", 75, "configMapGenerator 根据输入生成 ConfigMap。"],
    ["生成 · 构建", "kubectl kustomize config", "构建生成的 ConfigMap", "假设生成器定义 app-config 和 LOG_LEVEL=info。", "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-config-<hash>\ndata:\n  LOG_LEVEL: info\n（名称中的 hash 为模拟占位）", 80, "默认生成的名称带有内容哈希。"],
    ["交付 · 预览", "kubectl diff -k overlays/prod", "比较生产配置与集群", "假设目标集群中 web 的副本数为 1，生产配置为 3。", "模拟 diff：\n-  replicas: 1\n+  replicas: 3", 80, "diff 对比构建结果与集群状态；真实命令可能返回非零差异状态码。"],
    ["交付 · 校验", "kubectl apply --dry-run=server -k overlays/prod", "服务端预演生产配置", "假设目标集群可用且允许服务端 dry-run。", "deployment.apps/web configured (server dry run)", 80, "服务端 dry-run 会校验请求但不持久化资源。"],
    ["交付 · 应用", "kubectl apply -k overlays/prod", "应用生产配置", "假设资源已核验且用户有权限；本练习不会连接集群。", "deployment.apps/web configured\nservice/web configured", 85, "真实 apply 会更新目标集群。"],
    ["交付 · 输出文件", "kubectl kustomize overlays/prod > rendered.yaml", "导出渲染清单", "假设当前目录可写；本练习不会创建文件。", "模拟：渲染清单已写入 rendered.yaml。", 75, "重定向会在真实终端中写入或覆盖文件。"],
    ["交付 · 清理", "kubectl delete -k overlays/dev", "删除开发环境资源", "假设开发环境资源已存在；本练习不会连接集群。", "deployment.apps \"dev-web\" deleted\nservice \"dev-web\" deleted", 65, "真实 delete 会删除渲染结果对应的资源，操作前应确认目标。"],
    ["结构 · 目录", "ls overlays", "查看可用环境目录", "假设当前仓库有 dev、staging 和 prod 三个 overlay。", "dev  prod  staging", 75, "不同 overlay 通常引用同一份基础配置。"],
    ["环境 · 预发布", "kubectl kustomize overlays/staging", "构建预发布环境", "假设 staging 引用 base 并为 web 添加 staging- 前缀。", "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: staging-web\n（模拟节选）", 80, "单独构建 overlay，便于检查环境差异。"],
    ["命名空间 · 配置", "cat namespace/kustomization.yaml", "查看命名空间配置", "假设目录引用 Deployment 并指定 demo 命名空间。", "resources:\n- deployment.yaml\nnamespace: demo", 80, "namespace 转换器为支持命名空间的资源设置目标命名空间。"],
    ["命名空间 · 构建", "kubectl kustomize namespace", "渲染指定命名空间的资源", "假设 namespace 目录设置 namespace: demo，包含 Deployment web。", "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\n  namespace: demo\n（模拟节选）", 80, "通过查看输出确认资源落在预期命名空间。"],
    ["镜像 · 配置", "cat images/kustomization.yaml", "查看镜像版本覆盖", "假设 images 目录引用 web 并将 nginx 标签覆盖为 1.27。", "resources:\n- deployment.yaml\nimages:\n- name: nginx\n  newTag: \"1.27\"", 85, "images 可在不修改基础 Deployment 的情况下调整镜像标签。"],
    ["镜像 · 构建", "kubectl kustomize images", "检查覆盖后的镜像", "假设基础 Deployment 使用 nginx，images 配置将标签设为 1.27。", "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\nspec:\n  template:\n    spec:\n      containers:\n      - name: web\n        image: nginx:1.27\n（模拟节选）", 85, "部署前可从渲染结果核对镜像版本。"],
    ["副本 · 转换", "cat scale/kustomization.yaml", "查看副本数转换配置", "假设 scale 目录希望将 web 的副本数设为 3。", "resources:\n- deployment.yaml\nreplicas:\n- name: web\n  count: 3", 75, "replicas 可按工作负载名称设置副本数。"],
    ["副本 · 结果", "kubectl kustomize scale", "构建副本数配置", "假设 scale 配置将 web 的副本数设为 3。", "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\nspec:\n  replicas: 3\n（模拟节选）", 75, "检查渲染结果确认副本设置生效。"],
    ["生成 · 文件", "cat config/application.properties", "查看配置生成器输入文件", "假设 config 目录提供应用属性文件。", "LOG_LEVEL=info", 75, "从文件生成 ConfigMap 时，文件内容是生成器输入。"],
    ["生成 · 文件引用", "cat config-file/kustomization.yaml", "查看文件型 ConfigMap 生成器", "假设 config-file 目录有 application.properties。", "configMapGenerator:\n- name: app-settings\n  files:\n  - application.properties", 75, "files 生成以文件名为键的 ConfigMap 数据。"],
    ["生成 · 文件结果", "kubectl kustomize config-file", "构建文件型 ConfigMap", "假设 application.properties 只有 LOG_LEVEL=info。", "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-settings-<hash>\ndata:\n  application.properties: |\n    LOG_LEVEL=info\n（hash 为模拟占位）", 75, "生成的 ConfigMap 包含文件内容，名称默认带哈希。"],
    ["标签 · 配置", "cat labels/kustomization.yaml", "查看资源标签配置", "假设 labels 目录为基础资源添加 team=platform 标签。", "resources:\n- ../base\nlabels:\n- pairs:\n    team: platform", 75, "labels 可统一为构建结果添加元数据标签。"],
    ["标签 · 构建", "kubectl kustomize labels", "渲染带标签的资源", "假设 labels 为 Deployment web 添加 team=platform 标签。", "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\n  labels:\n    team: platform\n（模拟节选）", 75, "标签有助于按团队或用途筛选资源。"],
    ["排障 · 缺文件", "kubectl kustomize broken", "排查缺失的资源文件", "假设 broken/kustomization.yaml 引用不存在的 service.yaml。", "模拟错误：无法读取 broken/service.yaml", 80, "资源路径相对于 kustomization.yaml 所在目录。"],
    ["排障 · 本地预演", "kubectl apply --dry-run=client -k overlays/staging", "在客户端预演资源应用", "假设 staging 配置有效且客户端已准备好集群 API 资源信息。", "deployment.apps/staging-web created (dry run)\nservice/staging-web created (dry run)", 75, "客户端 dry-run 不持久化资源，但真实 kubectl 仍可能访问 API 获取资源信息。"]
  ];
  const levels = exercises.map(([tag, command, title, context, output, frequencyScore, explanation]) => ({ tag, title, context, answers: [command], output, frequencyScore, explanation }));
  window.startCommandGame({ levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "Kustomize" });
})();
