(() => {
  if (!document.getElementById("kubectl-game")) return;

  const context = "模拟 Pod 列表：default 命名空间的 web-1（Running、node-a、nginx:1.27）和 api-1（Pending、node-b、busybox:1.36）。";
  const exercises = [
    ["jq · 列表", "jq '.items | length' pods.json", "统计 Pod 数量", "2", 85],
    ["jq · 名称", "jq -r '.items[].metadata.name' pods.json", "逐行输出 Pod 名称", "web-1\napi-1", 90],
    ["jq · 命名空间", "jq -r '.items[].metadata.namespace' pods.json", "逐行输出命名空间", "default\ndefault", 80],
    ["jq · 状态", "jq -r '.items[].status.phase' pods.json", "逐行输出 Pod 状态", "Running\nPending", 85],
    ["jq · 节点", "jq -r '.items[].spec.nodeName' pods.json", "逐行输出节点名称", "node-a\nnode-b", 80],
    ["jq · 镜像", "jq -r '.items[].spec.containers[].image' pods.json", "逐行输出容器镜像", "nginx:1.27\nbusybox:1.36", 85],
    ["jq · 首项", "jq -r '.items[0].metadata.name' pods.json", "读取第一个 Pod 名称", "web-1", 85],
    ["jq · 次项", "jq -r '.items[1].metadata.name' pods.json", "读取第二个 Pod 名称", "api-1", 80],
    ["jq · 末项", "jq -r '.items[-1].metadata.name' pods.json", "读取最后一个 Pod 名称", "api-1", 75],
    ["jq · 筛选", "jq -r '.items[] | select(.status.phase == \"Running\") | .metadata.name' pods.json", "筛选运行中的 Pod", "web-1", 90],
    ["jq · 筛选", "jq -r '.items[] | select(.status.phase == \"Pending\") | .metadata.name' pods.json", "筛选等待中的 Pod", "api-1", 85],
    ["jq · 筛选", "jq -r '.items[] | select(.metadata.labels.app == \"web\") | .metadata.name' pods.json", "按应用标签筛选 Pod", "web-1", 80],
    ["jq · 筛选", "jq -r '.items[] | select(.spec.nodeName == \"node-b\") | .metadata.name' pods.json", "查找 node-b 上的 Pod", "api-1", 80],
    ["jq · 名称列表", "jq -c '[.items[].metadata.name]' pods.json", "将名称收集为 JSON 数组", '["web-1","api-1"]', 85],
    ["jq · 状态列表", "jq -c '[.items[].status.phase]' pods.json", "将状态收集为 JSON 数组", '["Running","Pending"]', 80],
    ["jq · 去重", "jq -c '[.items[].metadata.namespace] | unique' pods.json", "列出不同的命名空间", '["default"]', 75],
    ["jq · 排序", "jq -c '[.items[].metadata.name] | sort' pods.json", "按名称排序", '["api-1","web-1"]', 80],
    ["jq · 字符串", "jq -r '.items[0].metadata.name | ascii_upcase' pods.json", "将首个名称转换为大写", "WEB-1", 65],
    ["jq · 判断", "jq '.items[0].status.phase == \"Running\"' pods.json", "判断第一个 Pod 是否运行中", "true", 75],
    ["jq · 数量", "jq '[.items[] | select(.status.phase == \"Pending\")] | length' pods.json", "统计等待中的 Pod", "1", 80],
    ["jq · 标签", "jq -r '.items[].metadata.labels.app' pods.json", "读取应用标签", "web\napi", 80],
    ["jq · 容器", "jq -r '.items[].spec.containers[].name' pods.json", "读取容器名称", "web\napi", 80],
    ["jq · 组合", "jq -r '.items[] | [.metadata.name, .status.phase] | @tsv' pods.json", "以制表符输出名称和状态", "web-1\tRunning\napi-1\tPending", 80],
    ["jq · 类型", "jq -r '.kind' pods.json", "查看资源列表类型", "PodList", 70],
    ["jq · API", "jq -r '.apiVersion' pods.json", "查看资源列表 API 版本", "v1", 70],
    ["JSONPath · 名称", "kubectl get pods -o jsonpath='{.items[*].metadata.name}'", "查看所有 Pod 名称", "web-1 api-1", 90],
    ["JSONPath · 首项", "kubectl get pods -o jsonpath='{.items[0].metadata.name}'", "读取第一个 Pod 名称", "web-1", 85],
    ["JSONPath · 次项", "kubectl get pods -o jsonpath='{.items[1].metadata.name}'", "读取第二个 Pod 名称", "api-1", 80],
    ["JSONPath · 末项", "kubectl get pods -o jsonpath='{.items[-1].metadata.name}'", "读取最后一个 Pod 名称", "api-1", 75],
    ["JSONPath · 状态", "kubectl get pods -o jsonpath='{.items[*].status.phase}'", "查看所有 Pod 状态", "Running Pending", 85],
    ["JSONPath · 节点", "kubectl get pods -o jsonpath='{.items[*].spec.nodeName}'", "查看所有节点名称", "node-a node-b", 80],
    ["JSONPath · 命名空间", "kubectl get pods -o jsonpath='{.items[*].metadata.namespace}'", "查看所有命名空间", "default default", 80],
    ["JSONPath · 标签", "kubectl get pods -o jsonpath='{.items[*].metadata.labels.app}'", "查看应用标签", "web api", 80],
    ["JSONPath · 容器", "kubectl get pods -o jsonpath='{.items[*].spec.containers[*].name}'", "查看容器名称", "web api", 80],
    ["JSONPath · 镜像", "kubectl get pods -o jsonpath='{.items[*].spec.containers[*].image}'", "查看容器镜像", "nginx:1.27 busybox:1.36", 85],
    ["JSONPath · 状态", "kubectl get pods -o jsonpath='{.items[0].status.phase}'", "查看第一个 Pod 状态", "Running", 80],
    ["JSONPath · 状态", "kubectl get pods -o jsonpath='{.items[1].status.phase}'", "查看第二个 Pod 状态", "Pending", 80],
    ["JSONPath · 节点", "kubectl get pods -o jsonpath='{.items[0].spec.nodeName}'", "查看第一个 Pod 所在节点", "node-a", 75],
    ["JSONPath · 节点", "kubectl get pods -o jsonpath='{.items[1].spec.nodeName}'", "查看第二个 Pod 所在节点", "node-b", 75],
    ["JSONPath · 镜像", "kubectl get pods -o jsonpath='{.items[0].spec.containers[0].image}'", "查看第一个 Pod 的镜像", "nginx:1.27", 80],
    ["JSONPath · 镜像", "kubectl get pods -o jsonpath='{.items[1].spec.containers[0].image}'", "查看第二个 Pod 的镜像", "busybox:1.36", 80],
    ["JSONPath · 筛选", "kubectl get pods -o jsonpath='{.items[?(@.status.phase==\"Running\")].metadata.name}'", "筛选运行中的 Pod", "web-1", 85],
    ["JSONPath · 筛选", "kubectl get pods -o jsonpath='{.items[?(@.status.phase==\"Pending\")].metadata.name}'", "筛选等待中的 Pod", "api-1", 85],
    ["JSONPath · 筛选", "kubectl get pods -o jsonpath='{.items[?(@.metadata.labels.app==\"web\")].metadata.name}'", "按应用标签筛选 Pod", "web-1", 80],
    ["JSONPath · 筛选", "kubectl get pods -o jsonpath='{.items[?(@.spec.nodeName==\"node-b\")].metadata.name}'", "查找 node-b 上的 Pod", "api-1", 75],
    ["JSONPath · 遍历", "kubectl get pods -o jsonpath='{range .items[*]}{.metadata.name}{\"\\n\"}{end}'", "逐行输出 Pod 名称", "web-1\napi-1\n", 85],
    ["JSONPath · 遍历", "kubectl get pods -o jsonpath='{range .items[*]}{.status.phase}{\"\\n\"}{end}'", "逐行输出 Pod 状态", "Running\nPending\n", 80],
    ["JSONPath · 组合", "kubectl get pods -o jsonpath='{range .items[*]}{.metadata.name}{\"\\t\"}{.status.phase}{\"\\n\"}{end}'", "逐行输出名称和状态", "web-1\tRunning\napi-1\tPending\n", 85],
    ["JSONPath · 列表类型", "kubectl get pods -o jsonpath='{.kind}'", "查看资源列表类型", "PodList", 65],
    ["JSONPath · API", "kubectl get pods -o jsonpath='{.apiVersion}'", "查看资源列表 API 版本", "v1", 65]
  ];

  const levels = exercises.map(([tag, command, title, output, frequencyScore]) => ({
    tag, title, context, answers: [command], output, frequencyScore, explanation: `${title}。`
  }));
  window.startCommandGame({
    levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "JSONPath / jq"
  });
})();
