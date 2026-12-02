(() => {
  const game = document.getElementById("kubectl-game");
  if (!game) return;

  const levels = [
    {
      tag: "入门 · 集群", title: "查看集群节点",
      description: "先认识一下集群：列出所有节点。",
      context: "集群有一个控制平面节点和一个工作节点。",
      hint: "输入：kubectl get nodes\n作用：列出集群中的节点及其状态。",
      answers: ["kubectl get nodes", "kubectl get node", "kubectl get no"],
      output: "NAME           STATUS   ROLES           AGE\ncontrol-plane  Ready    control-plane   8d\nworker-1       Ready    <none>          8d",
      explanation: "get nodes 用于查看集群节点及其状态。"
    },
    {
      tag: "入门 · Pod", title: "查看当前命名空间的 Pod",
      description: "列出当前命名空间中的所有 Pod。",
      context: "当前命名空间是 default，包含一个独立的 web Pod 和 Deployment 管理的 Pod。",
      hint: "输入：kubectl get pods\n作用：列出当前命名空间中的 Pod 及其状态。",
      answers: ["kubectl get pods", "kubectl get pod", "kubectl get po"],
      explanation: "不指定命名空间时，kubectl 使用当前上下文中的命名空间。"
    },
    {
      tag: "基础 · 命名空间", title: "查看指定命名空间",
      description: "列出 dev 命名空间中的 Pod。",
      context: "dev 命名空间中运行着一个 api Pod。",
      hint: "输入：kubectl get pods -n dev\n作用：列出 dev 命名空间中的 Pod；-n 用于指定命名空间。",
      answers: ["kubectl get pods -n dev", "kubectl get pod -n dev", "kubectl get po -n dev", "kubectl -n dev get pods", "kubectl -n dev get pod", "kubectl -n dev get po", "kubectl get pods --namespace dev", "kubectl get pod --namespace dev", "kubectl get po --namespace dev", "kubectl get pods --namespace=dev", "kubectl get pod --namespace=dev", "kubectl get po --namespace=dev"],
      output: "NAME   READY   STATUS    RESTARTS   AGE\napi    1/1     Running   0          1h",
      explanation: "-n 用于指定命名空间，不会改变当前上下文。"
    },
    {
      tag: "排障 · 详情", title: "检查 Pod 详情",
      description: "查看 default 命名空间中 web Pod 的详细信息和事件。",
      context: "Pod 名称是 web；当前命名空间已设置为 default。",
      hint: "输入：kubectl describe pod web\n作用：查看 web Pod 的详细信息和相关事件，帮助排查问题。",
      answers: ["kubectl describe pod web", "kubectl describe pods web", "kubectl describe po web", "kubectl describe pod/web"],
      output: "Name:   web\nStatus: Running\nEvents: <none>",
      explanation: "describe 是排查调度、启动和事件问题的常用入口。"
    },
    {
      tag: "排障 · 日志", title: "读取应用日志",
      description: "查看当前命名空间中 web Pod 的日志。",
      context: "web Pod 只有一个容器，正在运行。",
      hint: "输入：kubectl logs web\n作用：查看 web Pod 中容器的日志。",
      answers: ["kubectl logs web", "kubectl logs pod/web"],
      output: "Server listening on :8080\nGET /healthz 200",
      explanation: "logs 用于读取容器日志；多容器 Pod 可用 -c 指定容器。"
    },
    {
      tag: "基础 · 工作负载", title: "查看 Deployment",
      description: "列出当前命名空间中的 Deployment。",
      context: "当前命名空间有一个名为 web 的 Deployment。",
      hint: "输入：kubectl get deployments\n作用：列出当前命名空间中的 Deployment 及其副本状态。",
      answers: ["kubectl get deployments", "kubectl get deployment", "kubectl get deploy"],
      explanation: "Deployment 管理应用副本，并支持声明式更新。"
    },
    {
      tag: "进阶 · 扩容", title: "调整副本数量",
      description: "将当前命名空间中 web Deployment 的副本数调整为 3。",
      context: "web 初始有 2 个副本。这里的操作仅为模拟。",
      hint: "输入：kubectl scale deployment web --replicas=3\n作用：将 web Deployment 的期望副本数设置为 3。真实集群中执行前请确认上下文。",
      answers: ["kubectl scale deployment web --replicas=3", "kubectl scale deployment/web --replicas=3", "kubectl scale deploy web --replicas=3", "kubectl scale deployment web --replicas 3", "kubectl scale deployment/web --replicas 3", "kubectl scale deploy web --replicas 3"],
      output: "deployment.apps/web scaled",
      explanation: "scale 会修改期望副本数；真实集群中执行前请确认上下文。"
    },
    {
      tag: "进阶 · 发布", title: "检查发布状态",
      description: "查看当前命名空间中 web Deployment 的滚动发布状态。",
      context: "web 的新版本已经完成发布。",
      hint: "输入：kubectl rollout status deployment/web\n作用：查看 web Deployment 的滚动发布是否完成。",
      answers: ["kubectl rollout status deployment/web", "kubectl rollout status deployment web", "kubectl rollout status deploy/web"],
      output: "deployment \"web\" successfully rolled out",
      explanation: "rollout status 用于观察 Deployment 等工作负载的发布进度。"
    },
    {
      tag: "基础 · 服务", title: "查看 Service",
      description: "列出当前命名空间中的 Service。",
      context: "default 命名空间中有一个为 web 应用提供访问入口的 Service。",
      hint: "输入：kubectl get services\n作用：列出当前命名空间中的 Service、集群 IP 和端口。",
      answers: ["kubectl get services", "kubectl get service", "kubectl get svc"],
      output: "NAME         TYPE        CLUSTER-IP      EXTERNAL-IP   PORT(S)    AGE\nkubernetes   ClusterIP   10.96.0.1       <none>        443/TCP    8d\nweb          ClusterIP   10.96.100.10    <none>        80/TCP     2h",
      explanation: "Service 为一组 Pod 提供稳定的网络访问入口。"
    },
    {
      tag: "基础 · 命名空间", title: "查看命名空间",
      description: "列出集群中的命名空间。",
      context: "模拟集群包括 default 和 dev 等命名空间。",
      hint: "输入：kubectl get namespaces\n作用：列出集群中的命名空间及其状态。",
      answers: ["kubectl get namespaces", "kubectl get namespace", "kubectl get ns"],
      output: "NAME          STATUS   AGE\ndefault       Active   8d\ndev           Active   3d\nkube-system   Active   8d",
      explanation: "命名空间用于在同一个集群中组织和隔离资源。"
    }
  ];

  const extraExercises = [
    {
      tag: "集群 · 基础信息",
      entries: [
        ["kubectl version --client", "查看客户端版本", "Client Version: v1.30.0\nKustomize Version: v5.4.1"],
        ["kubectl cluster-info", "查看控制平面地址", "Kubernetes control plane is running at https://127.0.0.1:6443\nCoreDNS is running at https://127.0.0.1:6443/api/v1/namespaces/kube-system/services/kube-dns:dns/proxy"],
        ["kubectl api-versions", "查看服务端支持的 API 版本", "apps/v1\nbatch/v1\nnetworking.k8s.io/v1\nv1"],
        ["kubectl api-resources", "查看支持的资源类型", "NAME          SHORTNAMES   APIVERSION   NAMESPACED   KIND\nnodes         no           v1           false        Node\npods          po           v1           true         Pod\nservices      svc          v1           true         Service"],
        ["kubectl api-resources --namespaced=false", "查看集群级资源类型", "NAME         SHORTNAMES   APIVERSION   NAMESPACED   KIND\nnamespaces   ns           v1           false        Namespace\nnodes        no           v1           false        Node"],
        ["kubectl api-resources --namespaced=true", "查看命名空间级资源类型", "NAME       SHORTNAMES   APIVERSION   NAMESPACED   KIND\npods       po           v1           true         Pod\nservices   svc          v1           true         Service"],
        ["kubectl api-resources --api-group=apps", "查看 apps API 组中的资源", "NAME          SHORTNAMES   APIVERSION   NAMESPACED   KIND\ndeployments   deploy       apps/v1      true         Deployment\nstatefulsets  sts          apps/v1      true         StatefulSet"],
        ["kubectl get nodes -o wide", "查看节点的详细列表", "NAME       STATUS   ROLES           AGE   VERSION   INTERNAL-IP\nnode-1     Ready    control-plane   8d    v1.30.0   10.0.0.10"],
        ["kubectl describe node node-1", "查看节点详情和事件", "Name:               node-1\nRoles:              control-plane\nConditions:\n  Type    Status\n  Ready   True\nEvents:  <none>"],
        ["kubectl get nodes --show-labels", "查看节点及其标签", "NAME     STATUS   ROLES           AGE   VERSION   LABELS\nnode-1   Ready    control-plane   8d    v1.30.0   kubernetes.io/hostname=node-1"]
      ]
    },
    {
      tag: "Pod · 查询",
      entries: [
        ["kubectl get pod web", "查看指定 Pod 的状态", "NAME   READY   STATUS    RESTARTS   AGE\nweb    1/1     Running   0          2h"],
        ["kubectl get pod web -o wide", "查看 Pod 所在节点和 IP", "NAME   READY   STATUS    RESTARTS   AGE   IP           NODE\nweb    1/1     Running   0          2h    10.244.0.5   node-1"],
        ["kubectl get pod web -o yaml", "以 YAML 格式查看 Pod", "apiVersion: v1\nkind: Pod\nmetadata:\n  name: web\n  namespace: default\nspec:\n  containers:\n  - image: nginx:1.27\n    name: web\nstatus:\n  phase: Running"],
        ["kubectl run nginx --image=nginx:1.27", "使用指定镜像创建 Pod", "pod/nginx created"],
        ["kubectl delete pod web", "删除指定 Pod", "pod \"web\" deleted"],
        ["kubectl get pod web -o jsonpath='{.status.phase}'", "提取 Pod 的运行阶段", "Running"],
        ["kubectl exec web -- printenv HOSTNAME", "在 Pod 中执行命令并查看主机名", "web"],
        ["kubectl get pods -l app=web", "按标签筛选 Pod", "NAME   READY   STATUS    RESTARTS   AGE\nweb    1/1     Running   0          2h"],
        ["kubectl get pods --field-selector=status.phase=Running", "按运行阶段筛选 Pod", "NAME   READY   STATUS    RESTARTS   AGE\nweb    1/1     Running   0          2h"],
        ["kubectl get pods --show-labels", "查看 Pod 及其标签", "NAME   READY   STATUS    RESTARTS   AGE   LABELS\nweb    1/1     Running   0          2h    app=web"]
      ]
    },
    {
      tag: "Deployment · 查询",
      entries: [
        ["kubectl get deployment web", "查看指定 Deployment", "NAME   READY   UP-TO-DATE   AVAILABLE   AGE\nweb    2/2     2            2           2h"],
        ["kubectl get deployment web -o wide", "查看 Deployment 的镜像和选择器", "NAME   READY   UP-TO-DATE   AVAILABLE   AGE   CONTAINERS   IMAGES       SELECTOR\nweb    2/2     2            2           2h    web          nginx:1.27   app=web"],
        ["kubectl describe deployment web", "查看 Deployment 详情", "Name:                   web\nNamespace:              default\nReplicas:               2 desired | 2 updated | 2 available\nEvents:                 <none>"],
        ["kubectl rollout restart deployment/web", "重启 Deployment 管理的 Pod", "deployment.apps/web restarted"],
        ["kubectl apply -f web.yaml", "根据 YAML 文件创建或更新资源", "deployment.apps/web configured"],
        ["kubectl set image deployment/web web=nginx:1.28", "更新 Deployment 的容器镜像", "deployment.apps/web image updated"],
        ["kubectl get deployment web -o jsonpath='{.spec.replicas}'", "提取期望副本数", "2"],
        ["kubectl get deployment web -o jsonpath='{.spec.template.spec.containers[0].image}'", "提取 Deployment 的容器镜像", "nginx:1.27"],
        ["kubectl rollout history deployment/web", "查看 Deployment 的发布历史", "deployment.apps/web\nREVISION  CHANGE-CAUSE\n1         <none>\n2         <none>"],
        ["kubectl rollout history deployment/web --revision=2", "查看指定版本的发布历史", "deployment.apps/web with revision #2\nPod Template:\n  Containers:\n   web:\n    Image: nginx:1.27"]
      ]
    },
    {
      tag: "Service · 查询",
      entries: [
        ["kubectl get service web", "查看指定 Service", "NAME   TYPE        CLUSTER-IP     EXTERNAL-IP   PORT(S)   AGE\nweb    ClusterIP   10.96.100.10   <none>        80/TCP    2h"],
        ["kubectl get service web -o wide", "查看 Service 的选择器", "NAME   TYPE        CLUSTER-IP     EXTERNAL-IP   PORT(S)   AGE   SELECTOR\nweb    ClusterIP   10.96.100.10   <none>        80/TCP    2h    app=web"],
        ["kubectl describe service web", "查看 Service 的端口和后端", "Name:              web\nNamespace:         default\nSelector:          app=web\nType:              ClusterIP\nIP:                10.96.100.10\nPort:              http  80/TCP\nTargetPort:        8080/TCP\nEndpoints:         10.244.0.5:8080"],
        ["kubectl get service web -o yaml", "以 YAML 格式查看 Service", "apiVersion: v1\nkind: Service\nmetadata:\n  name: web\nspec:\n  clusterIP: 10.96.100.10\n  type: ClusterIP\n  selector:\n    app: web\n  ports:\n  - port: 80\n    targetPort: 8080"],
        ["kubectl expose deployment web --port=80 --target-port=8080", "为 Deployment 创建 Service", "service/web exposed"],
        ["kubectl get service web -o name", "只显示 Service 的资源名称", "service/web"],
        ["kubectl get service web -o jsonpath='{.spec.clusterIP}'", "提取 Service 的集群 IP", "10.96.100.10"],
        ["kubectl get service web -o jsonpath='{.spec.ports[0].port}'", "提取 Service 的服务端口", "80"],
        ["kubectl get endpoints web", "查看 Service 的 Endpoints", "NAME   ENDPOINTS         AGE\nweb    10.244.0.5:8080   2h"],
        ["kubectl get endpointslices -l kubernetes.io/service-name=web", "查看 Service 对应的 EndpointSlice", "NAME        ADDRESSTYPE   PORTS   ENDPOINTS    AGE\nweb-abcde   IPv4          8080    10.244.0.5   2h"]
      ]
    },
    {
      tag: "命名空间 · 上下文",
      entries: [
        ["kubectl get namespace default", "查看 default 命名空间", "NAME      STATUS   AGE\ndefault   Active   8d"],
        ["kubectl describe namespace dev", "查看 dev 命名空间详情", "Name:         dev\nLabels:       kubernetes.io/metadata.name=dev\nStatus:       Active\nNo resource quota.\nNo LimitRange resource."],
        ["kubectl get namespace dev -o yaml", "以 YAML 格式查看命名空间", "apiVersion: v1\nkind: Namespace\nmetadata:\n  name: dev\nstatus:\n  phase: Active"],
        ["kubectl create namespace staging", "创建命名空间", "namespace/staging created"],
        ["kubectl get namespace dev -o jsonpath='{.status.phase}'", "提取命名空间的状态", "Active"],
        ["kubectl config current-context", "查看当前上下文", "demo"],
        ["kubectl config get-contexts", "列出 kubeconfig 中的上下文", "CURRENT   NAME   CLUSTER   AUTHINFO   NAMESPACE\n*         demo   demo      learner    default"],
        ["kubectl config get-clusters", "列出 kubeconfig 中的集群", "NAME\ndemo"],
        ["kubectl config view --minify", "查看当前上下文的配置", "apiVersion: v1\nclusters:\n- cluster:\n    server: https://127.0.0.1:6443\n  name: demo\ncontexts:\n- context:\n    cluster: demo\n    namespace: default\n    user: learner\n  name: demo\ncurrent-context: demo\nkind: Config\nusers:\n- name: learner\n  user: {}"],
        ["kubectl get pods -A", "查看所有命名空间中的 Pod", "NAMESPACE     NAME      READY   STATUS    RESTARTS   AGE\ndefault       web       1/1     Running   0          2h\ndev           api       1/1     Running   0          1h\nkube-system   coredns   1/1     Running   0          8d"]
      ]
    },
    {
      tag: "排障 · 日志与事件",
      entries: [
        ["kubectl logs web --tail=2", "查看 Pod 最后两行日志", "Server listening on :8080\nGET /healthz 200"],
        ["kubectl logs web --timestamps", "查看带时间戳的日志", "2026-01-01T10:00:00Z Server listening on :8080\n2026-01-01T10:01:00Z GET /healthz 200"],
        ["kubectl logs web -c web", "查看指定容器的日志", "Server listening on :8080\nGET /healthz 200"],
        ["kubectl logs web --since=1h", "查看最近一小时的日志", "GET /healthz 200"],
        ["kubectl logs deployment/web --tail=1", "查看 Deployment 中一个 Pod 的日志", "GET /healthz 200"],
        ["kubectl get events", "查看当前命名空间中的事件", "LAST SEEN   TYPE     REASON    OBJECT    MESSAGE\n2h          Normal   Started   pod/web   Started container web"],
        ["kubectl get events --sort-by=.lastTimestamp", "按最后发生时间排序事件", "LAST SEEN   TYPE     REASON    OBJECT    MESSAGE\n2h          Normal   Started   pod/web   Started container web\n1h          Normal   Pulled    pod/api   Container image already present on machine"],
        ["kubectl get events --field-selector involvedObject.name=web", "筛选与 web 对象相关的事件", "LAST SEEN   TYPE     REASON    OBJECT    MESSAGE\n2h          Normal   Started   pod/web   Started container web"],
        ["kubectl describe pod api -n dev", "查看 dev 命名空间中 api Pod 的详情", "Name:         api\nNamespace:    dev\nStatus:       Running\nEvents:       <none>"],
        ["kubectl logs api -n dev", "查看 dev 命名空间中 api Pod 的日志", "API listening on :8080"]
      ]
    },
    {
      tag: "权限 · 只读检查",
      entries: [
        ["kubectl auth can-i get pods", "检查是否有读取 Pod 的权限", "yes"],
        ["kubectl auth can-i list pods -n dev", "检查是否有列出 dev 中 Pod 的权限", "yes"],
        ["kubectl auth can-i create deployments", "检查是否有创建 Deployment 的权限", "no"],
        ["kubectl auth can-i delete pods", "检查是否有删除 Pod 的权限", "no"],
        ["kubectl auth can-i get secrets", "检查是否有读取 Secret 的权限", "no"],
        ["kubectl auth can-i list nodes", "检查是否有列出节点的权限", "yes"],
        ["kubectl get serviceaccounts", "查看当前命名空间的 ServiceAccount", "NAME      SECRETS   AGE\ndefault   0         8d\nweb       0         2h"],
        ["kubectl get serviceaccount web", "查看指定 ServiceAccount", "NAME   SECRETS   AGE\nweb    0         2h"],
        ["kubectl get roles", "查看当前命名空间中的 Role", "NAME         CREATED AT\npod-reader   2026-01-01T00:00:00Z"],
        ["kubectl get rolebindings", "查看当前命名空间中的 RoleBinding", "NAME              ROLE              AGE\nweb-pod-reader    Role/pod-reader   2h"]
      ]
    },
    {
      tag: "工作负载 · 查询",
      entries: [
        ["kubectl get replicasets", "查看 ReplicaSet", "NAME             DESIRED   CURRENT   READY   AGE\nweb-6b9f5d789    2         2         2       2h"],
        ["kubectl delete job backup", "删除指定 Job", "job.batch \"backup\" deleted"],
        ["kubectl get statefulsets", "查看 StatefulSet", "NAME       READY   AGE\ndatabase   1/1     1d"],
        ["kubectl describe statefulset database", "查看 StatefulSet 详情", "Name:               database\nNamespace:          default\nReplicas:           1 desired | 1 total\nService Name:       database"],
        ["kubectl get daemonsets -n kube-system", "查看系统命名空间中的 DaemonSet", "NAME         DESIRED   CURRENT   READY   UP-TO-DATE   AVAILABLE   AGE\nnode-agent   1         1         1       1            1           8d"],
        ["kubectl get jobs", "查看 Job", "NAME     COMPLETIONS   DURATION   AGE\nbackup   1/1           12s        1h"],
        ["kubectl describe job backup", "查看 Job 详情", "Name:             backup\nNamespace:        default\nParallelism:      1\nCompletions:      1\nPods Statuses:    0 Active (0 Ready) / 1 Succeeded / 0 Failed"],
        ["kubectl get cronjobs", "查看 CronJob", "NAME     SCHEDULE    TIMEZONE   SUSPEND   ACTIVE   LAST SCHEDULE   AGE\nbackup   0 2 * * *   <none>     False     0        1h              7d"],
        ["kubectl get horizontalpodautoscalers", "查看水平自动扩缩容配置", "NAME   REFERENCE        TARGETS       MINPODS   MAXPODS   REPLICAS   AGE\nweb    Deployment/web   cpu: 20%/80%  2         5         2          2h"],
        ["kubectl get ingress", "查看 Ingress", "NAME   CLASS   HOSTS         ADDRESS   PORTS   AGE\nweb    nginx   example.test            80      2h"]
      ]
    },
    {
      tag: "配置与存储 · 查询",
      entries: [
        ["kubectl get configmaps", "查看 ConfigMap", "NAME         DATA   AGE\napp-config   1      2h"],
        ["kubectl describe configmap app-config", "查看 ConfigMap 的键和值", "Name:         app-config\nNamespace:    default\nData\n====\nLOG_LEVEL:\n----\ninfo\nEvents:  <none>"],
        ["kubectl create configmap app-config --from-literal=LOG_LEVEL=info", "从键值对创建 ConfigMap", "configmap/app-config created"],
        ["kubectl get configmap app-config -o jsonpath='{.data.LOG_LEVEL}'", "提取 ConfigMap 中的配置值", "info"],
        ["kubectl get secrets", "查看 Secret 名称和类型", "NAME          TYPE     DATA   AGE\napp-credentials   Opaque   1      2h"],
        ["kubectl describe secret app-credentials", "查看 Secret 元信息而不显示值", "Name:         app-credentials\nNamespace:    default\nType:         Opaque\nData\n====\npassword:  12 bytes"],
        ["kubectl get persistentvolumeclaims", "查看持久卷声明", "NAME        STATUS   VOLUME     CAPACITY   ACCESS MODES   STORAGECLASS   AGE\nweb-data    Bound    pv-demo    1Gi        RWO            standard       2h"],
        ["kubectl get persistentvolumes", "查看持久卷", "NAME      CAPACITY   ACCESS MODES   RECLAIM POLICY   STATUS   CLAIM              STORAGECLASS   AGE\npv-demo   1Gi        RWO            Retain           Bound    default/web-data   standard       2h"],
        ["kubectl get storageclasses", "查看存储类", "NAME       PROVISIONER            RECLAIMPOLICY   VOLUMEBINDINGMODE   AGE\nstandard   example.test/storage   Delete          Immediate           8d"],
        ["kubectl describe persistentvolumeclaim web-data", "查看持久卷声明详情", "Name:          web-data\nNamespace:     default\nStorageClass:  standard\nStatus:        Bound\nVolume:        pv-demo\nCapacity:      1Gi\nAccess Modes:  RWO\nEvents:        <none>"]
      ]
    }
  ];

  for (const group of extraExercises) {
    for (const [command, effect, output] of group.entries) {
      levels.push({
        tag: group.tag,
        title: effect,
        description: "输入下方命令，观察模拟结果。",
        context: "本关使用独立的示例场景，假设所需对象和文件已准备好；输出经过精简，操作不会影响其他场景。",
        hint: `输入：${command}\n作用：${effect}。`,
        answers: [command],
        output,
        explanation: `${effect}。`
      });
    }
  }

  const frequentCommands = new Set([
    "kubectl get nodes", "kubectl get pods", "kubectl get pods -n dev",
    "kubectl describe pod web", "kubectl logs web", "kubectl get deployments",
    "kubectl get services", "kubectl get namespaces", "kubectl get pod web",
    "kubectl get pod web -o wide", "kubectl get pod web -o yaml",
    "kubectl get pods -l app=web", "kubectl get pods --show-labels",
    "kubectl get deployment web", "kubectl describe deployment web",
    "kubectl apply -f web.yaml", "kubectl get service web",
    "kubectl describe service web", "kubectl get pods -A",
    "kubectl logs web --tail=2", "kubectl get events", "kubectl exec web -- printenv HOSTNAME"
  ]);
  const situationalCommands = new Set([
    "kubectl api-resources --namespaced=false", "kubectl api-resources --namespaced=true",
    "kubectl api-resources --api-group=apps", "kubectl get pod web -o jsonpath='{.status.phase}'",
    "kubectl get pods --field-selector=status.phase=Running",
    "kubectl get deployment web -o jsonpath='{.spec.replicas}'",
    "kubectl get deployment web -o jsonpath='{.spec.template.spec.containers[0].image}'",
    "kubectl rollout history deployment/web --revision=2",
    "kubectl get service web -o name", "kubectl get service web -o jsonpath='{.spec.clusterIP}'",
    "kubectl get service web -o jsonpath='{.spec.ports[0].port}'",
    "kubectl get endpointslices -l kubernetes.io/service-name=web",
    "kubectl get namespace dev -o jsonpath='{.status.phase}'", "kubectl config get-clusters",
    "kubectl logs web --timestamps", "kubectl get events --sort-by=.lastTimestamp",
    "kubectl get events --field-selector involvedObject.name=web",
    "kubectl auth can-i create deployments", "kubectl auth can-i delete pods",
    "kubectl auth can-i get secrets", "kubectl auth can-i list nodes",
    "kubectl get serviceaccount web", "kubectl get roles", "kubectl get rolebindings",
    "kubectl get horizontalpodautoscalers",
    "kubectl get configmap app-config -o jsonpath='{.data.LOG_LEVEL}'"
  ]);

  function frequencyFor(command) {
    if (frequentCommands.has(command)) return "常用";
    if (situationalCommands.has(command)) return "按需使用";
    return "较常用";
  }

  const byId = id => document.getElementById(id);
  const form = byId("game-form");
  const input = byId("game-input");
  const feedback = byId("game-feedback");
  const transcript = byId("game-transcript");
  const hint = byId("game-hint");
  const frequency = byId("game-frequency");
  let index = 0;
  let completed = false;
  let replicas = 2;
  let streak = 0;
  let bestStreak = 0;

  function renderStreak() {
    byId("game-streak").textContent = `连胜：${streak} · 最佳：${bestStreak}`;
  }

  function outputFor(levelIndex) {
    if (levelIndex === 1) {
      const pods = Array.from({ length: replicas }, (_, i) =>
        `web-${i + 1}  1/1     Running   0          2h`);
      return ["NAME   READY   STATUS    RESTARTS   AGE", "web    1/1     Running   0          2h", ...pods].join("\n");
    }
    if (levelIndex === 5) {
      return `NAME   READY   UP-TO-DATE   AVAILABLE   AGE\nweb    ${replicas}/${replicas}     ${replicas}            ${replicas}           2h`;
    }
    if (levelIndex === 6) replicas = 3;
    return levels[levelIndex].output;
  }

  function appendEntry(command, output) {
    const entry = document.createElement("div");
    const commandLine = document.createElement("div");
    const outputBlock = document.createElement("pre");
    entry.className = "terminal-entry";
    commandLine.className = "terminal-command";
    outputBlock.className = "terminal-output";
    commandLine.textContent = `$ ${command}`;
    outputBlock.textContent = output;
    entry.append(commandLine, outputBlock);
    transcript.append(entry);
    if (transcript.childElementCount > 100) transcript.firstElementChild.remove();
    transcript.scrollTop = transcript.scrollHeight;
  }

  function render() {
    const level = levels[index];
    byId("game-progress-label").textContent = `第 ${index + 1} / ${levels.length} 关`;
    byId("game-score").textContent = `积分：${index * 10} / ${levels.length * 10}`;
    renderStreak();
    byId("game-progress").setAttribute("aria-valuenow", index);
    byId("game-progress-fill").style.width = `${index / levels.length * 100}%`;
    byId("mission-tag").textContent = level.tag;
    byId("mission-title").textContent = level.title;
    byId("mission-description").textContent = level.description;
    byId("mission-context").textContent = level.context;
    hint.textContent = level.hint;
    hint.hidden = false;
    frequency.textContent = `使用频率：${frequencyFor(level.answers[0])}（经验估计）`;
    frequency.hidden = false;
    feedback.textContent = "";
    input.value = "";
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const command = input.value.trim().replace(/\s+/g, " ");
    if (!command) return;
    input.value = "";
    const commandIndex = levels.findIndex(level => level.answers.includes(command));
    if (commandIndex === -1) {
      appendEntry(command, "未识别此命令。模拟终端仅支持练习中的命令，请查看关卡提示。");
      if (!completed) streak = 0;
      renderStreak();
      feedback.textContent = completed ? "未执行任何操作。" : "未执行任何操作，连胜已中断。";
      return;
    }
    appendEntry(command, outputFor(commandIndex));
    if (completed) {
      feedback.textContent = levels[commandIndex].explanation;
      return;
    }
    if (commandIndex !== index) {
      feedback.textContent = "命令已模拟执行；要完成当前任务，请查看关卡要求。";
      return;
    }
    const explanation = levels[index].explanation;
    streak += 1;
    bestStreak = Math.max(bestStreak, streak);
    const finished = index + 1;
    const milestone = finished % 10 === 0 ? `解锁里程碑：完成 ${finished} 关！` : "";
    if (index < levels.length - 1) {
      index += 1;
      render();
      feedback.textContent = `✓ 任务完成，积分 +10！${explanation}${milestone}已进入下一关。`;
      input.focus();
      return;
    }
    byId("game-progress").setAttribute("aria-valuenow", levels.length);
    byId("game-progress-fill").style.width = "100%";
    byId("game-progress-label").textContent = `已完成 ${levels.length} / ${levels.length} 关`;
    byId("game-score").textContent = `积分：${levels.length * 10} / ${levels.length * 10}`;
    renderStreak();
    byId("mission-tag").textContent = "任务完成";
    byId("mission-title").textContent = "恭喜通关！";
    byId("mission-description").textContent = "你已完成全部 kubectl 命令练习。";
    byId("mission-context").textContent = "想再练一次？点击下方的重新开始。";
    hint.hidden = true;
    frequency.hidden = true;
    completed = true;
    feedback.textContent = `✓ 所有关卡已完成，积分 +10！${explanation}${milestone}你可以继续在模拟终端中练习。`;
    input.focus();
  });

  byId("game-reset").addEventListener("click", () => {
    index = 0;
    completed = false;
    replicas = 2;
    streak = 0;
    bestStreak = 0;
    transcript.replaceChildren();
    render();
    input.focus();
  });
  render();
})();
