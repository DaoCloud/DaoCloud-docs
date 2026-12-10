# 模拟数据

Datafaker 是驾驶舱（Crane）的可选 Helm 应用，独立于 Crane 安装。它可以生成演示用 Token 用量，并提供模拟的 GPU 和 vLLM 指标，适用于测试或演示环境。

!!! warning

    模拟数据可能进入真实的用量统计和计费链路。请使用隔离环境和测试 API Key，不要在生产环境中使用。HTTP 模式会发送真实推理请求，可能产生实际费用。

## 工作方式

| 功能 | 说明 |
| --- | --- |
| Token 用量 | 默认关闭。启用后选择 Database 或 HTTP 模式，按配置的间隔和批次大小持续生成用量。 |
| GPU 指标 | 按集群和节点提供模拟 DCGM 指标。驾驶舱还需要通过 Kpanda 发现对应 GPU 节点。 |
| vLLM 指标 | 按集群和模型提供模拟请求、延迟、队列及缓存等指标。 |

指标服务与 Token 任务相互独立；仅安装 Datafaker 不会自动启动 Token 任务，也不会自动配置成员集群的指标采集。

## 安装前准备

- 已部署 Crane，能够访问 Global 集群，并有权限在 `crane-system` 中安装 Helm 应用。准备 Helm 3 和 `kubectl`，或使用容器管理平台的 Helm 应用页面。
- 准备与交付版本匹配的 Datafaker Chart 和镜像，并确认集群可以拉取镜像。默认镜像为 `release.daocloud.io/crane/datafaker`，标签取 Chart 的 `appVersion`；必要时调整镜像仓库和拉取凭据。
- 默认部署一个副本，使用 HTTP 端口 `9400` 和 NodePort `31940`。确认端口未冲突，并限制 NodePort 的网络访问。多个副本会分别运行 Token 任务并生成各自的指标，不会共享或分片工作负载。
- 若要展示 GPU 指标，准备目标成员集群、Insight 采集能力和成员集群到 Global 节点的网络；GPU 节点还须能被 Kpanda 发现。

## 配置指标并安装

以下示例模拟一个成员集群、一个两卡 GPU 节点和一个模型。将 `<TARGET_CLUSTER_NAME>` 替换为成员集群名称，模型名替换为实际使用的模型，然后保存为 `datafaker-values.yaml`。

```yaml
config:
  services:
    server:
      port: 9400
    clusters:
      - name: <TARGET_CLUSTER_NAME>
        gpuMetrics:
          nodes:
            - name: fake-gpu-node-01
              deviceCount: 2
              modelName: NVIDIA A100-SXM4-80GB
              memoryMiB: 81920
        vllmMetrics:
          models:
            - name: public/example-model
```

`clusters` 是数组，会整体替换 Chart 默认值。配置多个集群时，须在数组中完整列出每个集群的节点和模型；不需要某类指标时，可省略对应的 `gpuMetrics` 或 `vllmMetrics` 配置块。GPU 可通过 `offlineCount` 模拟离线设备，实际输出指标的设备数为 `deviceCount - offlineCount`。

在 Global 集群的容器管理平台中，选择应用商店里的 `datafaker`，选择交付的 Chart 版本，安装到 `crane-system`，并将上述配置合并到应用的 values 中。也可在取得 Chart 后使用 Helm 安装或更新：

```shell
helm upgrade --install datafaker <Chart路径或仓库中的Chart> \
  --namespace crane-system --create-namespace \
  -f datafaker-values.yaml
kubectl -n crane-system rollout status deployment/datafaker
```

若使用 Helm 仓库，请按交付版本指定 `--version`。后续修改 values 后，使用相同的 release、命名空间和 Chart 重新执行更新。Chart 更新配置时会触发 Pod 滚动更新。

## 按需启用 Token 用量

将以下两种模式之一合并到同一个 `datafaker-values.yaml` 中，不要同时配置两种模式。模型名应与目标环境一致；`apiKeys` 和 `models` 可包含多个条目，`weight` 用于控制相对选择概率。`interval` 是批次间隔，`batchSize` 是每批事件或请求数，首次批次在一个间隔后执行。

直接将测试环境的数据库 DSN、API Key 等配置填写到 values 中。Chart 会将这些配置渲染到 ConfigMap，Helm release 也会保存 values；请限制相关文件、Helm release 和 ConfigMap 的访问权限，不要将含凭据的文件提交到版本库。Chart 在解析 YAML 前会展开环境变量，凭据中的 `$` 可能被当作变量展开；请检查最终加载的配置。

### Database 模式

Database 模式需要能访问 Hydra MySQL 和 Hydra 中有效的 API Key。它直接向 Hydra 的 `api_key_usage_event` 写入模拟用量。将以下配置合并到 values，并替换 DSN、API Key 和模型名称：

```yaml
config:
  dataSources:
    hydra:
      dsn: "<HYDRA_DSN>"
  jobs:
    tokenUsage:
      enabled: true
      mode: database
      interval: 60s
      batchSize: 1
      apiKeys:
        - value: "<HYDRA_API_KEY>"
          weight: 1
      models:
        - value: public/example-model
          weight: 1
      database:
        cacheHitRate: 0.8
        weekendFactor: 0.5
        tokenPeriods:
          - { start: 0, end: 24, min: 100, max: 200 }
```

`cacheHitRate` 是输入 Token 的缓存命中比例；`weekendFactor` 在周末缩放输出 Token 范围。`tokenPeriods` 按容器本地时区生效，各时段须无重叠、无空缺地覆盖 24 小时。默认只写入 Hydra；CSP 环境可按需在 values 的 `config.dataSources` 下增加以下配置，向 Leopard 上报用量。该上报需要可访问 Product API 和 RabbitMQ，URI 中的密码须经过 URL 编码。

```yaml
config:
  dataSources:
    leopard:
      grpc:
        addr: "<LEOPARD_PRODUCT_API_ADDRESS>"
        timeout: 10s
      metering:
        eventURI: "<RABBITMQ_AMQP_URI>"
```

Hydra 写入与 Leopard 上报不是跨系统原子操作，上报失败不会回滚已提交的 Hydra 用量。

### HTTP 模式

HTTP 模式向 OpenAI 兼容的 Chat Completions 接口发送真实请求，由 Hydra 自身处理计量；Datafaker 不直接上报 Leopard。将以下配置合并到 values，并替换 API Key、URL 和模型：

```yaml
config:
  jobs:
    tokenUsage:
      enabled: true
      mode: http
      interval: 60s
      batchSize: 1
      apiKeys:
        - value: "<INFERENCE_API_KEY>"
          weight: 1
      models:
        - value: public/example-model
          weight: 1
      database: null
      http:
        url: https://example.com/v1/chat/completions
        prompts:
          - Explain what machine learning is.
```

`url` 必须是包含 `/chat/completions` 路径的完整 HTTP(S) 地址。由于 Chart 默认包含 Database 配置，切换到 HTTP 模式时必须设置 `database: null`。

如果只需要 Token 任务，不需要指标服务，可设置 `service.enabled: false` 和 `config.services.clusters: []`。至少需要启用一个任务或配置一个服务，否则程序会退出。

## 配置字段说明

以下字段路径均为 `values.yaml` 中的路径。Chart 有自己的预置配置，合并后的实际值可能与程序默认值不同；数组会整体替换。

### Token 用量任务

下表字段相对于 `config.jobs.tokenUsage`。任务关闭时无需配置模式，但已配置的模式和子配置仍须匹配。

| 字段 | 说明 |
| --- | --- |
| `enabled` | 是否启用，Chart 默认 `false`。 |
| `mode` | 启用时必填，选择 `database` 或 `http`，Chart 默认 `database`。 |
| `interval` | 批次间隔，如 `60s`；必须为正数，零值使用程序默认值 `1s`。Chart 默认 `60s`，首次批次在一个间隔后执行。 |
| `batchSize` | 每批事件数或 HTTP 请求数；必须为正数，零值使用默认值 `1`。 |
| `apiKeys` | 启用时至少配置一项，按权重选择；Database 模式只使用 Hydra 中有效的 API Key。 |
| `apiKeys[].value` | 非空 API Key。 |
| `apiKeys[].weight` | 相对权重；正整数，省略或为 `0` 时使用 `1`。 |
| `models` | 启用时至少配置一项，按权重选择模型。 |
| `models[].value` | 非空模型名称。 |
| `models[].weight` | 相对权重；正整数，省略或为 `0` 时使用 `1`。 |
| `database` | Database 模式必填；HTTP 模式不得配置。 |
| `database.cacheHitRate` | 输入 Token 的缓存命中比例，范围 `0..1`，默认 `0.8`，可以显式设为 `0`。 |
| `database.weekendFactor` | 周末输出 Token 范围的缩放系数，范围 `(0, 1]`；零值使用程序默认值 `1`，Chart 默认 `0.5`。 |
| `database.tokenPeriods` | 输出 Token 范围的时段列表，须无重叠、无空缺地覆盖本地时间的全部 24 小时，可跨午夜；Chart 预置了多个时段。 |
| `database.tokenPeriods[].start` | 起始小时，`0..23`，包含起始小时。 |
| `database.tokenPeriods[].end` | 结束小时，`0..24`，不包含结束小时；小于 `start` 表示跨午夜。 |
| `database.tokenPeriods[].min` / `max` | 每条事件输出 Token 的范围，最小值至少为 `1`，最大值不小于最小值，包含两端。 |
| `http` | HTTP 模式必填；Database 模式不得配置。 |
| `http.url` | 完整 HTTP(S) Chat Completions 地址，包含 `/chat/completions`。 |
| `http.prompts` | 非空 Prompt 列表，元素不能是空白；每个请求随机选择一项。 |

### 指标服务

| 字段 | 说明 |
| --- | --- |
| `service.enabled` | 是否创建 Kubernetes Service，默认 `true`。 |
| `service.port` / `service.nodePort` | Service 端口和 NodePort，默认分别为 `9400` 和 `31940`；修改 NodePort 后须同步调整采集端。 |
| `config.services.server.port` | 指标 HTTP 服务端口，默认 `9400`，所有集群共享；应与 Service 目标端口一致。 |
| `config.services.clusters` | 模拟集群列表；每个集群可配置 GPU 和/或 vLLM 指标。 |
| `config.services.clusters[].name` | 非空且唯一的集群名称，用于指标路径。 |

GPU 字段相对于 `config.services.clusters[].gpuMetrics`：

| 字段 | 说明 |
| --- | --- |
| `defaults.util` | GPU 利用率范围，单位 `%`，程序默认 `20..85`。 |
| `defaults.memUsed` | 已用显存范围，单位 MiB，程序默认 `16000..68000`；继承默认值时会按设备显存容量限制。 |
| `defaults.temp` | GPU 温度范围，单位 °C，程序默认 `40..75`。 |
| `defaults.power` | GPU 功率范围，单位 W，程序默认 `100..300`。 |
| `nodes` | 模拟节点列表，至少包含一个节点。 |
| `nodes[].name` | 非空节点名称，应与 Kpanda 发现的节点名称一致。 |
| `nodes[].hostname` | 指标中的主机名；省略时使用节点名称。 |
| `nodes[].deviceCount` | 自动生成的 GPU 总数，须大于 `0`。 |
| `nodes[].offlineCount` | 离线 GPU 数，范围 `0..deviceCount`，默认 `0`。 |
| `nodes[].modelName` | GPU 型号，自动生成设备时必填。 |
| `nodes[].memoryMiB` | 单卡显存，单位 MiB，自动生成设备时须大于 `0`。 |
| `nodes[].devices` | 可选的设备明细列表，用于代替自动生成设备；每项需配置唯一的 `uuid`、`index`、`modelName` 和正数 `memoryMiB`，可配置 `offline` 及 `util`、`memUsed`、`temp`、`power` 范围覆盖默认值。 |

vLLM 字段相对于 `config.services.clusters[].vllmMetrics`：

| 字段 | 说明 |
| --- | --- |
| `models` | 模型列表，至少包含一个模型。 |
| `models[].name` | 非空模型名称，应与目标环境模型名称一致。 |
| `models[].requestRate` | 请求速率范围，单位 req/s，程序默认 `5..20`。 |
| `models[].ttftSeconds` | 首 Token 延迟范围，单位秒，程序默认 `0.05..0.5`。 |
| `models[].tpotSeconds` | 每输出 Token 延迟范围，单位秒/Token，程序默认 `0.01..0.06`。 |
| `models[].queueDepth` | 排队请求数范围，程序默认 `0..10`。 |
| `models[].runningRequests` | 正在处理的请求数范围，程序默认 `1..8`。 |
| `models[].kvCacheUsage` | KV Cache 使用比例范围，程序默认 `0.30..0.85`。 |
| `models[].prefixCacheHitPc` | Prefix Cache 命中比例范围，程序默认 `0.20..0.50`。 |

GPU 和 vLLM 范围使用 `{min: ..., max: ...}`，`min` 须非负且 `max` 不小于 `min`；省略或同时设为 `0` 时使用默认范围。上述范围是程序默认值，Chart 的默认模型配置可能不同，实际以合并后的配置为准。

## 采集指标并展示

Datafaker 只提供指标端点，需在目标成员集群配置 Insight 抓取。GPU 指标还需要目标集群中存在 Kpanda 可发现的 GPU 节点；无真实 GPU 时，可使用 [KWOK](https://kwok.sigs.k8s.io/docs/user/kwok-in-cluster/) 创建模拟节点。

例如，安装 KWOK 后，在目标成员集群创建与上例匹配的节点：

```yaml
apiVersion: v1
kind: Node
metadata:
  name: fake-gpu-node-01
  annotations:
    kwok.x-k8s.io/node: fake
  labels:
    kubernetes.io/arch: amd64
    kubernetes.io/hostname: fake-gpu-node-01
    kubernetes.io/os: linux
    node-role.kubernetes.io/gpu: ""
    node.kpanda.io/gpu-vendor: Nvidia-GPU
    gpu.node.kpanda.io/nvidia-gpu-mode: full
    nvidia.com/gpu.present: "true"
    nvidia.com/gpu.product: NVIDIA-A100-SXM4-80GB
    nvidia.com/gpu.memory: "81920"
    nvidia.com/gpu.replicas: "2"
spec:
  taints:
    - key: kwok.x-k8s.io/node
      value: fake
      effect: NoSchedule
```

节点名称、GPU 型号和卡数须与 Datafaker 配置一致。`nvidia.com/gpu.product` 因 Kubernetes 标签限制使用连字符；Datafaker 的 `modelName` 使用对应的可读型号。资源成本页的 GPU 总数以 Crane 成本配置中的该型号 `count` 为准，应与模拟节点及 Datafaker 的总卡数一致。

在目标成员集群的 `insight-system` 命名空间创建以下资源。将 `<GLOBAL_NODE_IP>` 替换为成员集群可访问的 Global 节点 IP，`<TARGET_CLUSTER_NAME>` 替换为 Datafaker 中配置的集群名称，`<TARGET_CLUSTER_ID>` 替换为 Kpanda 内部集群 UUID。可以在 Insight 的指标查询中选择目标集群，查询已有指标并查看其 `cluster` 标签获取 UUID。

```yaml
apiVersion: v1
kind: Service
metadata:
  name: datafaker-gpu-external
  namespace: insight-system
  labels:
    app: datafaker-gpu-external
spec:
  ports:
    - name: metrics
      port: 9400
      targetPort: 31940
    - name: vllm-metrics
      port: 9401
      targetPort: 31940
---
apiVersion: v1
kind: Endpoints
metadata:
  name: datafaker-gpu-external
  namespace: insight-system
subsets:
  - addresses:
      - ip: <GLOBAL_NODE_IP>
    ports:
      - name: metrics
        port: 31940
        protocol: TCP
      - name: vllm-metrics
        port: 31940
        protocol: TCP
---
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: datafaker-gpu-external
  namespace: insight-system
  labels:
    operator.insight.io/managed-by: insight
spec:
  namespaceSelector:
    matchNames:
      - insight-system
  selector:
    matchLabels:
      app: datafaker-gpu-external
  endpoints:
    - port: metrics
      path: /clusters/<TARGET_CLUSTER_NAME>/nodes/fake-gpu-node-01/gpu-metrics
      interval: 15s
      scrapeTimeout: 5s
      honorLabels: true
      metricRelabelings:
        - action: replace
          targetLabel: cluster
          replacement: <TARGET_CLUSTER_ID>
    - port: vllm-metrics
      path: /clusters/<TARGET_CLUSTER_NAME>/vllm-metrics
      interval: 15s
      scrapeTimeout: 5s
      honorLabels: true
      metricRelabelings:
        - action: replace
          targetLabel: cluster
          replacement: <TARGET_CLUSTER_ID>
```

每个 GPU 节点需要单独的采集 endpoint；增减节点时同步更新路径。若更改 NodePort，也须同步修改 Service 和 Endpoints 的端口。`cluster` 标签必须替换为内部 UUID，而不是显示名称；ServiceMonitor 的标签须匹配环境中 Prometheus 的 `serviceMonitorSelector`。

## 验证和排障

在 Global 集群检查部署、日志和端点；关闭指标服务时跳过 `curl`：

```shell
kubectl -n crane-system get deploy,pod,svc -l app.kubernetes.io/instance=datafaker
kubectl -n crane-system logs deployment/datafaker --tail=100
curl http://<GLOBAL_NODE_IP>:31940/healthz
curl http://<GLOBAL_NODE_IP>:31940/clusters/<TARGET_CLUSTER_NAME>/nodes/fake-gpu-node-01/gpu-metrics
curl http://<GLOBAL_NODE_IP>:31940/clusters/<TARGET_CLUSTER_NAME>/vllm-metrics
```

健康检查应返回 `ok`，指标端点应返回 Prometheus 文本。在成员集群 Prometheus 中查询 `up{job="datafaker-gpu-external"}`、`DCGM_FI_DEV_GPU_UTIL` 和 `vllm:request_success_total`，检查采集状态及 `cluster` 标签。随后在驾驶舱的[生产运营](./production-operations.md)页面查看热点 GPU 池和模型性能指标。

启用 Token 任务后，等待至少一个 `interval`，并检查日志。Database 模式可检查 Hydra 中新增的用量事件；HTTP 模式可检查推理服务的请求和计量记录。任务批次出错会记录日志，并在后续间隔继续调度。

| 现象 | 检查方向 |
| --- | --- |
| Pod 启动失败 | 检查镜像、values、数据源连通性和日志中的配置校验错误，确认模式与子配置匹配。 |
| 指标端点返回 404 | 核对集群名、节点名和路径。GPU 指标按节点暴露，不使用 `/metrics` 聚合路径。 |
| Prometheus 未采集或驾驶舱无 GPU 数据 | 检查 NodePort 连通性、ServiceMonitor selector、Kpanda 节点标签及 `cluster` UUID。 |
| Token 用量未出现 | 确认任务已启用，等待一个间隔并检查日志；Database 模式检查 API Key 和数据库，HTTP 模式检查 URL 和推理服务响应。 |
