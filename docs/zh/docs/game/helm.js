(() => {
  if (!document.getElementById("kubectl-game")) return;

  const exercises = [
    ["入门 · 版本", "helm version --short", "查看 Helm 客户端版本", "模拟环境使用 Helm 3。", "v3.16.0+gabcdef", 80],
    ["仓库 · 添加", "helm repo add demo https://charts.example.test", "添加 Chart 仓库", "demo 是示例仓库名称，地址仅用于演示。", "\"demo\" has been added to your repositories", 85],
    ["仓库 · 查询", "helm repo list", "列出 Chart 仓库", "示例环境已添加 demo 仓库。", "NAME\tURL\ndemo\thttps://charts.example.test", 80],
    ["仓库 · 更新", "helm repo update", "更新仓库索引", "示例环境已添加 demo 仓库。", "Hang tight while we grab the latest from your chart repositories...\n...Successfully got an update from the \"demo\" chart repository\nUpdate Complete.", 80],
    ["Chart · 搜索", "helm search repo demo", "搜索仓库中的 Chart", "demo 仓库提供 web Chart。", "NAME\tCHART VERSION\tAPP VERSION\tDESCRIPTION\ndemo/web\t1.0.0\t1.0.0\tA web application", 75],
    ["Chart · 信息", "helm show chart demo/web", "查看 Chart 元数据", "demo/web 的 Chart 版本为 1.0.0。", "apiVersion: v2\nname: web\nversion: 1.0.0\nappVersion: 1.0.0", 65],
    ["Chart · 参数", "helm show values demo/web", "查看 Chart 默认参数", "demo/web 默认运行一个副本。", "replicaCount: 1\nimage:\n  repository: nginx\n  tag: \"1.27\"", 80],
    ["发布 · 安装", "helm install web demo/web", "安装一个应用", "web 尚未安装；Chart 位于 demo 仓库。", "NAME: web\nNAMESPACE: default\nSTATUS: deployed\nREVISION: 1", 90],
    ["发布 · 查询", "helm list", "列出当前命名空间的发布", "示例环境中 web 已安装。", "NAME\tNAMESPACE\tREVISION\tSTATUS\tCHART\nweb\tdefault\t1\tdeployed\tweb-1.0.0", 90],
    ["发布 · 状态", "helm status web", "查看发布状态", "web 当前处于 deployed 状态。", "NAME: web\nNAMESPACE: default\nSTATUS: deployed\nREVISION: 1", 85],
    ["发布 · 参数", "helm get values web", "查看发布时设置的参数", "web 安装时设置了两个副本。", "USER-SUPPLIED VALUES:\nreplicaCount: 2", 75],
    ["发布 · 升级", "helm upgrade web demo/web --set replicaCount=3", "升级发布并设置副本数", "web 已安装；本关仅模拟升级。", "Release \"web\" has been upgraded. Happy Helming!\nNAME: web\nNAMESPACE: default\nSTATUS: deployed\nREVISION: 2", 85],
    ["发布 · 历史", "helm history web", "查看发布历史", "web 有两个历史版本。", "REVISION\tSTATUS\tCHART\n1\tsuperseded\tweb-1.0.0\n2\tdeployed\tweb-1.0.0", 75],
    ["发布 · 回滚", "helm rollback web 1", "将发布回滚到版本 1", "web 当前为版本 2。", "Rollback was a success! Happy Helming!", 75],
    ["发布 · 卸载", "helm uninstall web", "卸载发布", "web 已安装；本关仅模拟卸载。", "release \"web\" uninstalled", 80],
    ["入门 · 帮助", "helm help", "查看 Helm 命令帮助", "示例仅展示部分帮助内容。", "The Kubernetes package manager\n\nAvailable Commands:\n  install     install a chart\n  list        list releases", 75],
    ["入门 · 环境", "helm env", "查看 Helm 环境变量", "示例仅展示部分环境配置。", "HELM_CACHE_HOME=\"/home/demo/.cache/helm\"\nHELM_CONFIG_HOME=\"/home/demo/.config/helm\"", 65],
    ["仓库 · 删除", "helm repo remove demo", "移除 Chart 仓库", "示例环境已添加 demo 仓库。", "\"demo\" has been removed from your repositories", 70],
    ["仓库 · JSON", "helm repo list -o json", "以 JSON 格式列出仓库", "示例环境已添加 demo 仓库。", "[{\"name\":\"demo\",\"url\":\"https://charts.example.test\"}]", 65],
    ["Chart · 搜索", "helm search repo web", "按关键词搜索 Chart", "示例仓库有 web Chart。", "NAME\tCHART VERSION\tAPP VERSION\tDESCRIPTION\ndemo/web\t1.0.0\t1.0.0\tA web application", 75],
    ["Chart · 版本", "helm search repo demo/web --versions", "查看 Chart 的可用版本", "示例仓库提供两个版本。", "NAME\tCHART VERSION\tAPP VERSION\tDESCRIPTION\ndemo/web\t1.0.0\t1.0.0\tA web application\ndemo/web\t0.9.0\t0.9.0\tA web application", 70],
    ["Chart · 模板", "helm show readme demo/web", "查看 Chart 的说明文档", "示例 Chart 包含简短 README。", "# Web\n\nA web application.", 60],
    ["Chart · 下载", "helm pull demo/web --version 1.0.0", "下载指定版本的 Chart", "示例仓库有该版本；成功时通常没有输出。", "", 70],
    ["Chart · 创建", "helm create mychart", "创建 Chart 目录结构", "当前目录没有 mychart 目录。", "Creating mychart", 80],
    ["Chart · 检查", "helm lint ./mychart", "检查本地 Chart", "mychart 通过检查。", "==> Linting ./mychart\n[INFO] Chart.yaml: icon is recommended\n\n1 chart(s) linted, 0 chart(s) failed", 85],
    ["Chart · 打包", "helm package ./mychart", "将本地 Chart 打包", "mychart 的版本为 0.1.0。", "Successfully packaged chart and saved it to: /home/demo/mychart-0.1.0.tgz", 75],
    ["Chart · 渲染", "helm template web ./mychart", "在本地渲染 Chart 模板", "示例展示一个 ConfigMap 的渲染结果。", "---\n# Source: mychart/templates/configmap.yaml\napiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: web", 85],
    ["Chart · 参数", "helm template web ./mychart --set replicaCount=2", "渲染时设置副本数", "示例 Chart 的模板使用 replicaCount。", "---\n# Source: mychart/templates/deployment.yaml\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\nspec:\n  replicas: 2", 80],
    ["依赖 · 列表", "helm dependency list ./mychart", "查看 Chart 依赖", "mychart 声明了 redis 依赖。", "NAME\tVERSION\tREPOSITORY\tSTATUS\nredis\t1.0.0\tfile://../redis\tok", 70],
    ["发布 · 命名空间", "helm list -n dev", "查看指定命名空间的发布", "dev 中有一个 api 发布。", "NAME\tNAMESPACE\tREVISION\tSTATUS\tCHART\napi\tdev\t1\tdeployed\tapi-1.0.0", 85],
    ["发布 · 全部", "helm list -A", "查看所有命名空间的发布", "示例包含 default 和 dev 中的发布。", "NAME\tNAMESPACE\tREVISION\tSTATUS\tCHART\napi\tdev\t1\tdeployed\tapi-1.0.0\nweb\tdefault\t1\tdeployed\tweb-1.0.0", 85],
    ["发布 · 筛选", "helm list --filter '^web$'", "按名称筛选发布", "当前命名空间有 web 发布。", "NAME\tNAMESPACE\tREVISION\tSTATUS\tCHART\nweb\tdefault\t1\tdeployed\tweb-1.0.0", 75],
    ["发布 · 简洁", "helm list -q", "只显示发布名称", "当前命名空间有 web 发布。", "web", 70],
    ["发布 · 安装", "helm install web demo/web -n dev", "在指定命名空间安装应用", "dev 已存在，web 尚未安装。", "NAME: web\nNAMESPACE: dev\nSTATUS: deployed\nREVISION: 1", 85],
    ["发布 · 参数", "helm install web demo/web --set replicaCount=2", "安装时设置副本数", "web 尚未安装。", "NAME: web\nNAMESPACE: default\nSTATUS: deployed\nREVISION: 1", 85],
    ["发布 · 参数", "helm install web demo/web -f values.yaml", "使用参数文件安装应用", "values.yaml 存在，web 尚未安装。", "NAME: web\nNAMESPACE: default\nSTATUS: deployed\nREVISION: 1", 85],
    ["发布 · 检查", "helm install web demo/web --dry-run", "模拟安装并检查渲染结果", "web 尚未安装；dry-run 不会创建发布。", "NAME: web\nNAMESPACE: default\nSTATUS: pending-install\nREVISION: 1", 80],
    ["发布 · 安装升级", "helm upgrade --install web demo/web", "安装或升级发布", "示例环境中 web 尚未安装。", "Release \"web\" does not exist. Installing it now.\nNAME: web\nNAMESPACE: default\nSTATUS: deployed\nREVISION: 1", 85],
    ["发布 · 升级", "helm upgrade web demo/web -f values.yaml", "使用参数文件升级发布", "web 已安装，values.yaml 存在。", "Release \"web\" has been upgraded. Happy Helming!\nNAME: web\nNAMESPACE: default\nSTATUS: deployed\nREVISION: 2", 85],
    ["发布 · 升级", "helm upgrade web demo/web --reuse-values", "升级时复用已有参数", "web 已安装。", "Release \"web\" has been upgraded. Happy Helming!\nNAME: web\nNAMESPACE: default\nSTATUS: deployed\nREVISION: 2", 75],
    ["发布 · 清单", "helm get manifest web", "查看已发布的资源清单", "示例 web 发布包含一个 ConfigMap。", "---\n# Source: web/templates/configmap.yaml\napiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: web", 75],
    ["发布 · 备注", "helm get notes web", "查看发布说明", "web 的 Chart 包含 NOTES.txt。", "Thank you for installing web.", 65],
    ["发布 · 所有参数", "helm get values web --all", "查看发布的所有计算后参数", "web 的副本数为 2。", "COMPUTED VALUES:\nreplicaCount: 2", 75],
    ["发布 · 指定版本", "helm get values web --revision 1", "查看指定版本的用户参数", "web 的版本 1 设置了一个副本。", "USER-SUPPLIED VALUES:\nreplicaCount: 1", 65],
    ["发布 · 状态", "helm status web -n dev", "查看指定命名空间中的发布状态", "dev 中的 web 正在运行。", "NAME: web\nNAMESPACE: dev\nSTATUS: deployed\nREVISION: 1", 80],
    ["发布 · 历史", "helm history web --max 1", "查看最近一个发布版本", "web 当前为版本 2。", "REVISION\tSTATUS\tCHART\n2\tdeployed\tweb-1.0.0", 70],
    ["发布 · 回滚", "helm rollback web 0", "回滚到上一版本", "web 当前为版本 2，版本 1 可用。", "Rollback was a success! Happy Helming!", 70],
    ["发布 · 测试", "helm test web", "运行 Chart 定义的测试", "web 已安装且测试通过；示例仅展示部分输出。", "NAME: web\nNAMESPACE: default\nSTATUS: deployed\nREVISION: 1\nTEST SUITE:     web-test\nLast Started:   Thu Jan  1 10:00:00 2026\nLast Completed: Thu Jan  1 10:00:01 2026\nPhase:          Succeeded", 70],
    ["发布 · 卸载", "helm uninstall web -n dev", "卸载指定命名空间中的发布", "dev 中已安装 web。", "release \"web\" uninstalled", 80],
    ["发布 · 卸载", "helm uninstall web --keep-history", "卸载发布并保留历史", "web 已安装，操作仅为模拟。", "release \"web\" uninstalled", 65]
  ];

  const levels = exercises.map(([tag, command, title, context, output, frequencyScore]) => ({
    tag, title, context, answers: [command], output, frequencyScore, explanation: `${title}。`
  }));
  window.startCommandGame({
    levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "Helm"
  });
})();
