# Simulated Data

Datafaker is an optional Helm application installed separately from Cockpit (Crane). It generates demonstration token usage and simulated GPU and vLLM metrics for testing or demonstrations.

!!! warning

    Simulated data may enter real usage statistics and billing pipelines. Use an isolated environment and test API keys; do not use Datafaker in production. HTTP mode sends real inference requests that may incur charges.

## How It Works

| Feature | Description |
| --- | --- |
| Token usage | Disabled by default. When enabled, choose Database or HTTP mode to continuously generate usage at the configured interval and batch size. |
| GPU metrics | Provides simulated DCGM metrics per cluster and node. Cockpit also requires Kpanda to discover the corresponding GPU nodes. |
| vLLM metrics | Provides simulated request, latency, queue, and cache metrics per cluster and model. |

The metrics service and token job run independently. Installing Datafaker alone does not enable the token job or configure metrics collection in member clusters.

## Prerequisites

- Crane is installed, you can access the Global cluster, and you have permission to install Helm applications in `crane-system`. Prepare Helm 3 and `kubectl`, or use the Helm application page in the container management platform.
- Obtain the Datafaker chart and image matching your delivered version, and ensure the cluster can pull the image. The default image is `release.daocloud.io/crane/datafaker` with the chart's `appVersion` as its tag. Adjust the image registry and pull credentials if necessary.
- The default deployment uses one replica, HTTP port `9400`, and NodePort `31940`. Check for port conflicts and restrict network access to the NodePort. Multiple replicas each run their own token jobs and generate their own metrics; the workload is not shared or sharded.
- To display GPU metrics, prepare a target member cluster, Insight metrics collection, and network connectivity from the member cluster to a Global node. GPU nodes must also be discoverable by Kpanda.

## Configure Metrics and Install

This example simulates one member cluster, one GPU node with two cards, and one model. Replace `<TARGET_CLUSTER_NAME>` with the member cluster name and the model name with the model used in your environment, then save the configuration as `datafaker-values.yaml`.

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

`clusters` is an array and replaces the chart's default array entirely. When configuring multiple clusters, list the nodes and models for each cluster in full. You can omit `gpuMetrics` or `vllmMetrics` if you do not need that type of metric. Set `offlineCount` to simulate offline GPUs; the number of devices for which metrics are exposed is `deviceCount - offlineCount`.

In the Global cluster's container management platform, select `datafaker` from the application store, choose the delivered chart version, install it in `crane-system`, and merge the configuration above into the application values. Alternatively, after obtaining the chart, install or update it with Helm:

```shell
helm upgrade --install datafaker <chart-path-or-repository-chart> \
  --namespace crane-system --create-namespace \
  -f datafaker-values.yaml
kubectl -n crane-system rollout status deployment/datafaker
```

When using a Helm repository, specify the delivered chart version with `--version`. After changing the values, repeat the update using the same release, namespace, and chart. Configuration updates trigger a rolling Pod update.

## Enable Token Usage

Merge one of the following modes into the same `datafaker-values.yaml`; do not configure both modes. Model names should match the target environment. `apiKeys` and `models` can contain multiple entries, and `weight` controls their relative selection probability. `interval` is the batch interval, `batchSize` is the number of events or requests per batch, and the first batch runs after one interval.

Enter the test environment's database DSN, API keys, and other settings directly in values. The chart renders these settings into ConfigMaps, and the Helm release also stores the values. Restrict access to the files, Helm release, and ConfigMaps, and do not commit files containing credentials to a repository. The chart expands environment variables before parsing YAML, so `$` in credentials may be treated as a variable; check the resulting loaded configuration.

### Database Mode

Database mode requires access to Hydra MySQL and an API key that is valid in Hydra. It writes simulated usage directly to Hydra's `api_key_usage_event`. Merge the following configuration into values and replace the DSN, API key, and model name:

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

`cacheHitRate` is the cache hit ratio for input tokens; `weekendFactor` scales the output token range on weekends. `tokenPeriods` uses the container's local time zone, and its periods must cover all 24 hours without gaps or overlaps. By default, usage is written only to Hydra. In a CSP environment, you can add the following settings under `config.dataSources` in values to report usage to Leopard. This requires access to the Product API and RabbitMQ; the password in the URI must be URL-encoded.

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

Hydra writes and Leopard reporting are not atomic across systems, so a reporting failure does not roll back usage already committed to Hydra.

### HTTP Mode

HTTP mode sends real requests to an OpenAI-compatible Chat Completions endpoint. Hydra handles metering; Datafaker does not report directly to Leopard. Merge the following configuration into values and replace the API key, URL, and model:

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

`url` must be a complete HTTP(S) URL containing the `/chat/completions` path. The chart includes Database configuration by default, so set `database: null` when switching to HTTP mode.

If you only need the token job and not the metrics service, set `service.enabled: false` and `config.services.clusters: []`. At least one job must be enabled or one service configured; otherwise, the application exits.

## Configuration Reference

The following paths are relative to `values.yaml`. The chart has its own preset configuration, so the final merged values may differ from the application defaults. Arrays are replaced as a whole.

### Token Usage Job

The following fields are relative to `config.jobs.tokenUsage`. A disabled job does not require a mode, but any configured mode and subconfiguration must still match.

| Field | Description |
| --- | --- |
| `enabled` | Whether to enable the job; the chart default is `false`. |
| `mode` | Required when enabled; choose `database` or `http`. The chart default is `database`. |
| `interval` | Batch interval, such as `60s`; must be positive. Zero uses the application default of `1s`. The chart default is `60s`; the first batch runs after one interval. |
| `batchSize` | Events or HTTP requests per batch; must be positive. Zero uses the default of `1`. |
| `apiKeys` | At least one entry is required when enabled; keys are selected by weight. Database mode only uses API keys valid in Hydra. |
| `apiKeys[].value` | Non-empty API key. |
| `apiKeys[].weight` | Relative weight; a positive integer. An omitted or zero value uses `1`. |
| `models` | At least one entry is required when enabled; models are selected by weight. |
| `models[].value` | Non-empty model name. |
| `models[].weight` | Relative weight; a positive integer. An omitted or zero value uses `1`. |
| `database` | Required in Database mode; must not be configured in HTTP mode. |
| `database.cacheHitRate` | Cache hit ratio for input tokens, `0..1`; default `0.8`. It can be explicitly set to `0`. |
| `database.weekendFactor` | Scaling factor for the output token range on weekends, `(0, 1]`. Zero uses the application default of `1`; the chart default is `0.5`. |
| `database.tokenPeriods` | Time periods for output token ranges. They must cover all 24 hours of local time without gaps or overlaps and can cross midnight. The chart presets several periods. |
| `database.tokenPeriods[].start` | Start hour, `0..23`, inclusive. |
| `database.tokenPeriods[].end` | End hour, `0..24`, exclusive; a value less than `start` crosses midnight. |
| `database.tokenPeriods[].min` / `max` | Inclusive output token range per event. The minimum must be at least `1`, and the maximum must be at least the minimum. |
| `http` | Required in HTTP mode; must not be configured in Database mode. |
| `http.url` | Complete HTTP(S) Chat Completions URL, including `/chat/completions`. |
| `http.prompts` | Non-empty list of non-blank prompts; one is randomly selected per request. |

### Metrics Service

| Field | Description |
| --- | --- |
| `service.enabled` | Whether to create the Kubernetes Service; default `true`. |
| `service.port` / `service.nodePort` | Service port and NodePort; defaults are `9400` and `31940`, respectively. Update the scrape configuration if the NodePort changes. |
| `config.services.server.port` | Shared HTTP metrics server port; default `9400`. It should match the Service target port. |
| `config.services.clusters` | List of simulated clusters; each can configure GPU and/or vLLM metrics. |
| `config.services.clusters[].name` | Non-empty, unique cluster name used in metrics paths. |

GPU fields are relative to `config.services.clusters[].gpuMetrics`:

| Field | Description |
| --- | --- |
| `defaults.util` | GPU utilization range, in `%`; application default `20..85`. |
| `defaults.memUsed` | Used GPU memory range, in MiB; application default `16000..68000`. Inherited defaults are capped at the device's memory capacity. |
| `defaults.temp` | GPU temperature range, in °C; application default `40..75`. |
| `defaults.power` | GPU power range, in W; application default `100..300`. |
| `nodes` | List of simulated nodes; at least one node is required. |
| `nodes[].name` | Non-empty node name, matching the node discovered by Kpanda. |
| `nodes[].hostname` | Hostname in metrics; defaults to the node name. |
| `nodes[].deviceCount` | Total number of automatically generated GPUs; must be greater than `0`. |
| `nodes[].offlineCount` | Number of offline GPUs, `0..deviceCount`; default `0`. |
| `nodes[].modelName` | GPU model; required for automatically generated devices. |
| `nodes[].memoryMiB` | Memory per card in MiB; must be greater than `0` for automatically generated devices. |
| `nodes[].devices` | Optional list of explicit devices instead of automatically generated devices. Each entry requires a unique `uuid`, `index`, `modelName`, and positive `memoryMiB`. It can also set `offline` and override `util`, `memUsed`, `temp`, and `power` ranges. |

vLLM fields are relative to `config.services.clusters[].vllmMetrics`:

| Field | Description |
| --- | --- |
| `models` | Model list; at least one model is required. |
| `models[].name` | Non-empty model name, matching the model in the target environment. |
| `models[].requestRate` | Request rate range, in req/s; application default `5..20`. |
| `models[].ttftSeconds` | Time-to-first-token range, in seconds; application default `0.05..0.5`. |
| `models[].tpotSeconds` | Time-per-output-token range, in seconds/token; application default `0.01..0.06`. |
| `models[].queueDepth` | Queued request count range; application default `0..10`. |
| `models[].runningRequests` | Running request count range; application default `1..8`. |
| `models[].kvCacheUsage` | KV cache usage ratio range; application default `0.30..0.85`. |
| `models[].prefixCacheHitPc` | Prefix cache hit ratio range; application default `0.20..0.50`. |

GPU and vLLM ranges use `{min: ..., max: ...}`. `min` must be non-negative and `max` must be at least `min`; an omitted range or one with both values set to `0` uses the default range. The ranges above are application defaults. The chart's default model configuration may differ; use the final merged configuration as the source of truth.

## Collect and Display Metrics

Datafaker only exposes metrics endpoints. Configure Insight in the target member cluster to scrape them. GPU metrics also require GPU nodes in the target cluster that Kpanda can discover. Without real GPUs, you can use [KWOK](https://kwok.sigs.k8s.io/docs/user/kwok-in-cluster/) to create simulated nodes.

For example, after installing KWOK, create a node in the target member cluster that matches the configuration above:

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

The node name, GPU model, and card count must match the Datafaker configuration. `nvidia.com/gpu.product` uses hyphens due to Kubernetes label restrictions; Datafaker's `modelName` uses the corresponding readable model name. The resource cost page takes the total GPU count from the model's `count` in the Crane cost configuration; it should match the total card count in the simulated nodes and Datafaker.

Create the following resources in the target member cluster's `insight-system` namespace. Replace `<GLOBAL_NODE_IP>` with the IP of a Global node reachable from the member cluster, `<TARGET_CLUSTER_NAME>` with the cluster name configured in Datafaker, and `<TARGET_CLUSTER_ID>` with the internal cluster UUID in Kpanda. To find the UUID, select the target cluster in Insight's metrics query, query an existing metric, and inspect its `cluster` label.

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

Each GPU node needs a separate scrape endpoint; update the paths when adding or removing nodes. If you change the NodePort, update the ports in the Service and Endpoints as well. Replace the `cluster` label with the internal UUID, not the display name. The ServiceMonitor label must match the environment's Prometheus `serviceMonitorSelector`.

## Verification and Troubleshooting

Check the deployment, logs, and endpoints in the Global cluster. Skip the `curl` commands if the metrics service is disabled:

```shell
kubectl -n crane-system get deploy,pod,svc -l app.kubernetes.io/instance=datafaker
kubectl -n crane-system logs deployment/datafaker --tail=100
curl http://<GLOBAL_NODE_IP>:31940/healthz
curl http://<GLOBAL_NODE_IP>:31940/clusters/<TARGET_CLUSTER_NAME>/nodes/fake-gpu-node-01/gpu-metrics
curl http://<GLOBAL_NODE_IP>:31940/clusters/<TARGET_CLUSTER_NAME>/vllm-metrics
```

The health check should return `ok`, and the metrics endpoints should return Prometheus text. In the member cluster's Prometheus, query `up{job="datafaker-gpu-external"}`, `DCGM_FI_DEV_GPU_UTIL`, and `vllm:request_success_total` to check the scrape status and `cluster` label. Then view hotspot GPU pools and model performance metrics on the Cockpit [Production Operations](./production-operations.md) page.

After enabling the token job, wait at least one `interval` and check the logs. In Database mode, check for new usage events in Hydra; in HTTP mode, check the inference service's request and metering records. Batch errors are logged, and scheduling continues at subsequent intervals.

| Symptom | What to check |
| --- | --- |
| Pod fails to start | Check the image, values, data source connectivity, and configuration validation errors in the logs. Ensure the mode matches its subconfiguration. |
| Metrics endpoint returns 404 | Check the cluster name, node name, and path. GPU metrics are exposed per node, not on an aggregated `/metrics` path. |
| Prometheus does not scrape metrics or Cockpit has no GPU data | Check NodePort connectivity, the ServiceMonitor selector, Kpanda node labels, and the `cluster` UUID. |
| Token usage does not appear | Ensure the job is enabled, wait one interval, and check the logs. Check the API key and database in Database mode, or the URL and inference service response in HTTP mode. |
