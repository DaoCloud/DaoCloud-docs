(() => {
  if (!document.getElementById("kubectl-game")) return;
  const exercises = [
    ["驱动 · 列表", "kubectl get csidrivers", "查看已注册的 CSI 驱动", "假设集群安装了示例 CSI 驱动。", "NAME                      ATTACHREQUIRED   PODINFOONMOUNT\ncsi.example.com           true             false", 85, "CSIDriver 列表展示已注册的驱动信息。"],
    ["驱动 · 节点", "kubectl get csinode node-1", "查看节点的 CSI 注册信息", "假设节点 node-1 已注册示例驱动。", "NAME     DRIVERS   AGE\nnode-1   1         1d", 80, "CSINode 可帮助检查驱动在节点上的注册情况。"],
    ["驱动 · 详情", "kubectl describe csinode node-1", "查看节点驱动详情", "假设 csi.example.com 已注册到 node-1。", "Name: node-1\nDrivers:\n  Name: csi.example.com\n  Node ID: node-1", 80, "驱动名称和节点标识用于排查节点注册问题。"],
    ["存储类 · 列表", "kubectl get storageclass", "查看存储类", "假设集群有 example-csi 存储类。", "NAME          PROVISIONER        RECLAIMPOLICY   VOLUMEBINDINGMODE\nexample-csi   csi.example.com    Delete          Immediate", 90, "存储类决定动态供应使用的驱动和策略。"],
    ["存储类 · 详情", "kubectl describe storageclass example-csi", "检查存储类配置", "假设 example-csi 是示例存储类。", "Name:            example-csi\nProvisioner:     csi.example.com\nAllowVolumeExpansion:  True", 85, "扩容前需检查存储类和驱动是否支持扩容。"],
    ["PVC · 列表", "kubectl get pvc -n demo", "查看存储声明", "假设 demo 命名空间中的 data 已绑定。", "NAME   STATUS   VOLUME     CAPACITY   ACCESS MODES   STORAGECLASS\ndata   Bound    pv-demo    10Gi       RWO            example-csi", 90, "PVC 表示应用对存储容量和访问模式的请求。"],
    ["PVC · 事件", "kubectl describe pvc data -n demo", "排查 PVC 无法绑定", "假设 data 仍为 Pending，动态供应失败。", "Name: data\nStatus: Pending\nEvents:\n  Warning  ProvisioningFailed  failed to provision volume", 90, "事件能帮助定位存储类、权限或驱动供应问题。"],
    ["PV · 列表", "kubectl get pv", "查看持久卷", "假设 PVC data 已绑定 pv-demo。", "NAME      CAPACITY   ACCESS MODES   RECLAIM POLICY   STATUS   CLAIM\npv-demo   10Gi       RWO            Delete           Bound    demo/data", 85, "PV 与 PVC 的绑定关系决定应用实际使用的卷。"],
    ["PV · 驱动", "kubectl describe pv pv-demo", "查看卷的 CSI 驱动", "假设 pv-demo 由示例 CSI 驱动供应。", "Name: pv-demo\nSource:\n  Type: CSI\n  Driver: csi.example.com\n  VolumeHandle: volume-demo", 85, "CSI source 中的驱动和卷句柄可用于后续排查。"],
    ["挂载 · 容器组", "kubectl describe pod web -n demo", "查看 Pod 卷挂载事件", "假设 web 的卷暂时挂载失败。", "Name: web\nEvents:\n  Warning  FailedMount  MountVolume.SetUp failed for volume", 90, "FailedMount 需要结合节点插件和存储后端日志排查。"],
    ["附加 · 列表", "kubectl get volumeattachments", "查看卷附加状态", "假设示例驱动需要附加卷，且对象已创建。", "NAME           ATTACHER          PV        NODE     ATTACHED\ncsi-demo       csi.example.com   pv-demo   node-1   true", 80, "并非所有 CSI 驱动都需要 VolumeAttachment。"],
    ["附加 · 详情", "kubectl describe volumeattachment csi-demo", "检查卷附加错误", "假设示例附加对象存在但尚未成功附加。", "Name: csi-demo\nAttached: false\nAttach Error:\n  Message: simulated backend unavailable", 75, "附加错误可与控制器及后端日志交叉检查。"],
    ["驱动 · Pod", "kubectl get pods -n storage-system -o wide", "检查 CSI 组件状态", "假设示例驱动组件部署在 storage-system。", "NAME                  READY   STATUS    NODE\ncsi-controller-abc    2/2     Running   node-1\ncsi-node-xyz          2/2     Running   node-1", 85, "实际命名空间和容器名称取决于驱动部署方式。"],
    ["驱动 · 日志", "kubectl logs -n storage-system csi-node-xyz -c csi-driver", "查看节点插件日志", "假设示例 Pod 包含名为 csi-driver 的容器。", "模拟日志：NodePublishVolume failed: mount error", 80, "节点插件日志可辅助定位挂载失败。"],
    ["扩容 · 查看", "kubectl get pvc data -n demo -o yaml", "检查 PVC 扩容状态", "假设请求容量已修改为 20Gi，但状态容量仍为 10Gi。", "spec:\n  resources:\n    requests:\n      storage: 20Gi\nstatus:\n  capacity:\n    storage: 10Gi\n（模拟节选）", 80, "比较请求容量与状态容量，并结合事件确认扩容进度。"],
    ["驱动 · 配置", "kubectl get csidriver csi.example.com -o yaml", "查看 CSI 驱动配置", "假设集群注册了示例驱动。", "apiVersion: storage.k8s.io/v1\nkind: CSIDriver\nmetadata:\n  name: csi.example.com\nspec:\n  attachRequired: true", 75, "attachRequired 表示该驱动是否需要卷附加操作。"],
    ["驱动 · 控制器日志", "kubectl logs -n storage-system csi-controller-abc -c csi-provisioner", "查看卷供应日志", "假设控制器 Pod 包含 csi-provisioner 容器。", "模拟日志：failed to provision volume: backend unavailable", 85, "动态供应失败时可检查 external-provisioner 日志和后端。"],
    ["驱动 · 重启日志", "kubectl logs -n storage-system csi-node-xyz -c csi-driver --previous", "查看节点插件上次运行日志", "假设节点插件容器之前发生重启。", "模拟日志：driver terminated unexpectedly", 75, "--previous 查看该容器前一次运行的日志。"],
    ["驱动 · 节点筛选", "kubectl get pods -n storage-system -o wide --field-selector spec.nodeName=node-1", "查看指定节点的 CSI 组件", "假设节点插件以 DaemonSet 运行在 node-1。", "NAME            READY   STATUS    NODE\ncsi-node-xyz    2/2     Running   node-1", 80, "挂载问题应重点查看业务 Pod 所在节点的插件。"],
    ["存储类 · 延迟绑定", "kubectl get storageclass example-csi -o yaml", "查看卷绑定模式", "假设存储类采用 WaitForFirstConsumer。", "apiVersion: storage.k8s.io/v1\nkind: StorageClass\nmetadata:\n  name: example-csi\nprovisioner: csi.example.com\nvolumeBindingMode: WaitForFirstConsumer", 80, "延迟绑定的 PVC 在消费者 Pod 调度前处于 Pending 可能是正常现象。"],
    ["PVC · 全集群", "kubectl get pvc -A", "查看各命名空间的 PVC", "假设集群中 demo 命名空间有一个 PVC。", "NAMESPACE   NAME   STATUS   VOLUME    CAPACITY   ACCESS MODES   STORAGECLASS\ndemo        data   Bound    pv-demo   10Gi       RWO            example-csi", 80, "-A 跨命名空间查看，适合排查影响范围。"],
    ["PVC · 名称", "kubectl get pvc data -n demo -o jsonpath='{.spec.volumeName}'", "提取 PVC 绑定的 PV 名称", "假设 demo/data 已绑定 pv-demo。", "pv-demo", 80, "volumeName 可用于继续检查对应的 PV。"],
    ["PVC · 存储类", "kubectl get pvc data -n demo -o jsonpath='{.spec.storageClassName}'", "提取 PVC 的存储类", "假设 demo/data 使用 example-csi 存储类。", "example-csi", 75, "使用存储类名称检查供应器和卷绑定模式。"],
    ["PVC · 事件", "kubectl get events -n demo --sort-by=.metadata.creationTimestamp", "按时间查看存储事件", "假设 data 的动态供应遇到后端错误。", "LAST SEEN   TYPE      REASON               OBJECT\n1m          Warning   ProvisioningFailed   persistentvolumeclaim/data", 85, "事件顺序可帮助还原供应失败的过程。"],
    ["PV · 回收策略", "kubectl get pv pv-demo -o jsonpath='{.spec.persistentVolumeReclaimPolicy}'", "检查卷回收策略", "假设 pv-demo 的策略为 Retain。", "Retain", 80, "回收策略决定 PVC 删除后 PV 的处理方式；实际操作前应确认。"],
    ["PV · 驱动名", "kubectl get pv pv-demo -o jsonpath='{.spec.csi.driver}'", "提取卷的 CSI 驱动", "假设 pv-demo 由 csi.example.com 提供。", "csi.example.com", 80, "从 PV 找到驱动后，可继续检查驱动组件。"],
    ["挂载 · 节点", "kubectl get pod web -n demo -o wide", "确定挂载失败的节点", "假设 web 正在 node-1 等待卷挂载。", "NAME   READY   STATUS              NODE\nweb    0/1     ContainerCreating   node-1", 85, "定位节点后检查该节点上的 CSI 节点插件。"],
    ["扩容 · 请求", "kubectl patch pvc data -n demo --type merge -p '{\"spec\":{\"resources\":{\"requests\":{\"storage\":\"20Gi\"}}}}'", "请求扩容 PVC", "假设存储类及驱动支持在线扩容，当前容量为 10Gi。", "persistentvolumeclaim/data patched", 75, "真实 patch 会修改 PVC；仅支持符合驱动要求的扩容操作。"],
    ["快照 · 类", "kubectl get volumesnapshotclass", "查看卷快照类", "假设已安装快照 CRD、控制器及支持快照的 CSI 驱动。", "NAME           DRIVER            DELETIONPOLICY\nexample-snap   csi.example.com   Delete", 70, "快照能力需要相应 CRD、控制器和驱动支持。"],
    ["快照 · 状态", "kubectl get volumesnapshot -n demo", "查看 PVC 快照状态", "假设集群已安装快照组件，demo 中存在快照。", "NAME        READYTOUSE   SOURCEPVC   RESTORESIZE\nsnap-data   true         data        10Gi", 70, "ReadyToUse 表示快照是否可用于恢复。"]
  ];
  const levels = exercises.map(([tag, command, title, context, output, frequencyScore, explanation]) => ({ tag, title, context, answers: [command], output, frequencyScore, explanation }));
  window.startCommandGame({ levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "CSI 存储排障" });
})();
