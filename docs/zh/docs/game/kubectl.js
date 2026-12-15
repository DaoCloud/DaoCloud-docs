(() => {
  const game = document.getElementById("kubectl-game");
  if (!game) return;

  const levels = [
    {
      tag: "入门 · 集群", title: "查看集群节点",
      context: "集群有一个控制平面节点和一个工作节点。",
      answers: ["kubectl get nodes", "kubectl get node", "kubectl get no"],
      output: "NAME           STATUS   ROLES           AGE\ncontrol-plane  Ready    control-plane   8d\nworker-1       Ready    <none>          8d",
      explanation: "get nodes 用于查看集群节点及其状态。"
    },
    {
      tag: "入门 · Pod", title: "查看当前命名空间的 Pod",
      context: "当前命名空间是 default，包含一个独立的 web Pod 和 Deployment 管理的 Pod。",
      answers: ["kubectl get pods", "kubectl get pod", "kubectl get po"],
      explanation: "不指定命名空间时，kubectl 使用当前上下文中的命名空间。"
    },
    {
      tag: "基础 · 命名空间", title: "查看指定命名空间",
      context: "dev 命名空间中运行着一个 api Pod。",
      answers: ["kubectl get pods -n dev", "kubectl get pod -n dev", "kubectl get po -n dev", "kubectl -n dev get pods", "kubectl -n dev get pod", "kubectl -n dev get po", "kubectl get pods --namespace dev", "kubectl get pod --namespace dev", "kubectl get po --namespace dev", "kubectl get pods --namespace=dev", "kubectl get pod --namespace=dev", "kubectl get po --namespace=dev"],
      output: "NAME   READY   STATUS    RESTARTS   AGE\napi    1/1     Running   0          1h",
      explanation: "-n 用于指定命名空间，不会改变当前上下文。"
    },
    {
      tag: "排障 · 详情", title: "检查 Pod 详情",
      context: "Pod 名称是 web；当前命名空间已设置为 default。",
      answers: ["kubectl describe pod web", "kubectl describe pods web", "kubectl describe po web", "kubectl describe pod/web"],
      output: "Name:   web\nStatus: Running\nEvents: <none>",
      explanation: "describe 是排查调度、启动和事件问题的常用入口。"
    },
    {
      tag: "排障 · 日志", title: "读取应用日志",
      context: "web Pod 只有一个容器，正在运行。",
      answers: ["kubectl logs web", "kubectl logs pod/web"],
      output: "Server listening on :8080\nGET /healthz 200",
      explanation: "logs 用于读取容器日志；多容器 Pod 可用 -c 指定容器。"
    },
    {
      tag: "基础 · 工作负载", title: "查看 Deployment",
      context: "当前命名空间有一个名为 web 的 Deployment。",
      answers: ["kubectl get deployments", "kubectl get deployment", "kubectl get deploy"],
      explanation: "Deployment 管理应用副本，并支持声明式更新。"
    },
    {
      tag: "进阶 · 扩容", title: "调整副本数量",
      context: "web 初始有 2 个副本。这里的操作仅为模拟。",
      answers: ["kubectl scale deployment web --replicas=3", "kubectl scale deployment/web --replicas=3", "kubectl scale deploy web --replicas=3", "kubectl scale deployment web --replicas 3", "kubectl scale deployment/web --replicas 3", "kubectl scale deploy web --replicas 3"],
      output: "deployment.apps/web scaled",
      explanation: "scale 会修改期望副本数；真实集群中执行前请确认上下文。"
    },
    {
      tag: "进阶 · 发布", title: "检查发布状态",
      context: "web 的新版本已经完成发布。",
      answers: ["kubectl rollout status deployment/web", "kubectl rollout status deployment web", "kubectl rollout status deploy/web"],
      output: "deployment \"web\" successfully rolled out",
      explanation: "rollout status 用于观察 Deployment 等工作负载的发布进度。"
    },
    {
      tag: "基础 · 服务", title: "查看 Service",
      context: "default 命名空间中有一个为 web 应用提供访问入口的 Service。",
      answers: ["kubectl get services", "kubectl get service", "kubectl get svc"],
      output: "NAME         TYPE        CLUSTER-IP      EXTERNAL-IP   PORT(S)    AGE\nkubernetes   ClusterIP   10.96.0.1       <none>        443/TCP    8d\nweb          ClusterIP   10.96.100.10    <none>        80/TCP     2h",
      explanation: "Service 为一组 Pod 提供稳定的网络访问入口。"
    },
    {
      tag: "基础 · 命名空间", title: "查看命名空间",
      context: "模拟集群包括 default 和 dev 等命名空间。",
      answers: ["kubectl get namespaces", "kubectl get namespace", "kubectl get ns"],
      output: "NAME          STATUS   AGE\ndefault       Active   8d\ndev           Active   3d\nkube-system   Active   8d",
      explanation: "命名空间用于在同一个集群中组织和隔离资源。"
    }
  ];

  const extraExercises = [
    {
      tag: "集群 · 基础信息",
      scores: [65, 65, 45, 50, 25, 30, 30, 85, 75, 45],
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
      scores: [95, 90, 85, 55, 60, 35, 90, 50, 80, 75],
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
      scores: [90, 75, 85, 65, 90, 65, 35, 35, 55, 25],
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
      scores: [85, 70, 80, 65, 60, 35, 35, 30, 55, 35],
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
      scores: [65, 55, 45, 55, 25, 85, 75, 45, 60, 85],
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
      scores: [90, 55, 75, 70, 65, 85, 50, 35, 65, 75],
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
      scores: [65, 55, 40, 35, 35, 35, 55, 45, 45, 45],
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
      scores: [60, 45, 60, 50, 55, 60, 55, 55, 50, 65],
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
      scores: [80, 70, 60, 35, 75, 60, 65, 55, 55, 60],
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

  const initialScores = [90, 100, 95, 90, 95, 90, 70, 65, 85, 80];
  levels.forEach((level, index) => { level.frequencyScore = initialScores[index]; });

  for (const group of extraExercises) {
    for (const [index, [command, effect, output]] of group.entries.entries()) {
      levels.push({
        tag: group.tag,
        title: effect,
        context: "独立模拟场景，操作不影响其他关卡。",
        answers: [command],
        output,
        frequencyScore: group.scores[index],
        explanation: `${effect}。`
      });
    }
  }

  let replicas = 2;

  function outputFor(levelIndex, applyState) {
    if (levelIndex === 1) {
      const pods = Array.from({ length: replicas }, (_, i) =>
        `web-${i + 1}  1/1     Running   0          2h`);
      return ["NAME   READY   STATUS    RESTARTS   AGE", "web    1/1     Running   0          2h", ...pods].join("\n");
    }
    if (levelIndex === 5) {
      return `NAME   READY   UP-TO-DATE   AVAILABLE   AGE\nweb    ${replicas}/${replicas}     ${replicas}            ${replicas}           2h`;
    }
    if (levelIndex === 6 && applyState) replicas = 3;
    return levels[levelIndex].output;
  }

  window.startCommandGame({
    levels, outputFor,
    resetEnvironment: targetIndex => { replicas = targetIndex > 6 ? 3 : 2; },
    gameName: "kubectl"
  });
})();
