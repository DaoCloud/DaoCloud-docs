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
    ["发布 · 卸载", "helm uninstall web", "卸载发布", "web 已安装；本关仅模拟卸载。", "release \"web\" uninstalled", 80]
  ];

  const levels = exercises.map(([tag, command, title, context, output, frequencyScore]) => ({
    tag, title, context, answers: [command], output, frequencyScore, explanation: `${title}。`
  }));
  window.startCommandGame({
    levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "Helm"
  });
})();
