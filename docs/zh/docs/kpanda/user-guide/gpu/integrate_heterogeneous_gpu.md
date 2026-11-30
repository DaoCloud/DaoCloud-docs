---
hide:
  - toc
---

# 异构 GPU 接入 kpanda 操作指南

本指南说明如何将一款新的异构 GPU（如 NVIDIA、Ascend、Metax、Enflame、Biren 等）接入 kpanda，使其在 kpanda UI 中具备类型识别、资源调度、监控展示与告警能力。

## 前提条件

1. Kubernetes 基础环境
2. 固件、驱动、 Docker Runtime 等 GPU 卡相关的软件栈已经安装

## 概述

一款新 GPU 的完整接入包含以下四个步骤，需按顺序完成：

| 步骤 | 内容 | 产物 |
| --- | --- | --- |
| 1 | 配置 GPU 类型 | Global 集群的 `gpu-type-config` 配置项 |
| 2 | 添加指标 recording 规则 | GPU 所在集群的 `PrometheusRule` |
| 3 | 添加监控仪表盘 | GPU 所在集群的 `GrafanaDashboard` |
| 4 | 添加告警规则 | GPU 所在集群的 `VMRule` |

完成后，在 kpanda UI 中验证 GPU 的类型、资源、监控与告警是否正常展示。

> 下文均以 Ascend NPU 作为示例，接入其他 GPU 时请替换相应的类型标识、资源名与指标。

---

## 步骤 1：配置 GPU 类型

每一款 GPU 类型在 kpanda 中都有唯一标识，统一记录在 Global 集群 `kpanda-system` 命名空间下的 `gpu-type-config` 配置项中。接入新 GPU 时，需在该配置中新增一段类型定义。

以 Ascend 为例：

```json
{
  "type": "Ascend-NPU",
  "alias": "Ascend NPU",
  "product_key": "huawei.com/npu.chip.name",
  "dashboard_url": {
    "zh": "/ui/insight-grafana/d/ascend-950dt-node-overview/ascend-950dt-e88a82-e782b9-e680bb-e8a788",
    "en": "/ui/insight-grafana/d/ascend-950dt-node-overview/ascend-950dt-e88a82-e782b9-e680bb-e8a788"
  },
  "resource": [
    {
      "key": "huawei.com/npu",
      "alias": "NPU Card Num(Core)",
      "alias_zh": "物理卡数量(个)",
      "is_allocatable": true,
      "description": "",
      "description_zh": "",
      "range": {
        "min": 1,
        "min_desc": "Min use 1 npu",
        "max": 128,
        "max_desc": "Max use 128 npu"
      }
    }
  ]
}
```

### 字段说明

| 字段 | 层级 | 说明 |
| --- | --- | --- |
| `type` | GPU 类型 | GPU 类型的唯一标识，kpanda 内部用它区分不同 GPU，同一类型在 `gpu-type-config` 中只能有一条。需与 recording 指标的 `vendor` + `mode` 标签组合对应（NVIDIA 整卡为 `vendor="nvidia"` / `mode="GPU"`，Ascend 整卡为 `vendor="ascend"` / `mode="GPU"`）。 |
| `alias` | GPU 类型 | 类型的展示名，用于 UI 展示。 |
| `product_key` | GPU 类型 | 节点上标识该 GPU 具体型号的 node label key（如 `huawei.com/npu.chip.name`）。kpanda 据此从节点标签读取型号，用于分组、筛选与调度。 |
| `dashboard_url` | GPU 类型 | 该类型对应的 Grafana 仪表盘地址，分 `zh` / `en`。格式为 `/ui/insight-grafana/d/<CR 名称>/<uid>`，对应步骤 3 创建的 `GrafanaDashboard`。 |
| `resource` | GPU 类型 | 该 GPU 对外暴露的可调度资源列表，一个类型可包含多项（如整卡、显存、算力）。下列字段描述其中每一项。 |
| `resource[].key` | 资源项 | 资源的 Kubernetes 资源名（`resources.limits` / `requests` 中使用的 key，如 `huawei.com/npu`），即调度时申请的资源名。 |
| `resource[].alias` / `alias_zh` | 资源项 | 资源的英文 / 中文展示名。 |
| `resource[].is_allocatable` | 资源项 | 是否可被工作负载申请分配。为 `true` 时，该资源出现在容器资源申请界面并可填写数量。 |
| `resource[].description` / `description_zh` | 资源项 | 资源的英文 / 中文描述，可留空。 |
| `resource[].range` | 资源项 | 单容器可申请的取值范围，含 `min` / `max` 及对应的 `min_desc` / `max_desc` 文案，用于界面输入校验与提示。 |

---

## 步骤 2：添加指标 recording 规则

recording 规则用于将各厂商原始指标标准化为 kpanda 统一的 `kpanda_gpu_*` 核心指标，下发在 **GPU 所在集群** 的 `PrometheusRule` 中。

```yaml
apiVersion: monitoring.coreos.com/v1
kind: PrometheusRule
metadata:
  labels:
    operator.insight.io/managed-by: insight
  name: insight-agent-kpanda-gpu-ascend.records
  namespace: insight-system
spec:
  groups:
    - name: gpu-records-ascend.rule
      rules:
        - expr: |-
            max by (cluster, namespace, pod, id, UUID, gpu, modelName, node) (
              label_replace(
                label_replace(
                  label_join(
                    npu_chip_info_name
                    * on(namespace, pod, id) group_left(serial_number)
                      max by (namespace, pod, id, serial_number) (npu_chip_info_serial_number{serial_number!="NA"})
                    * on(namespace, pod) group_left(node) max by (namespace, pod, node) (kube_pod_info),
                    "UUID", "-", "serial_number", "id"
                  ),
                  "gpu", "$1", "id", "(.*)"
                ),
                "modelName", "$1", "name", "(.+)"
              )
            )
          record: insight_ascend_npu_chip_meta
        - expr: (count by (node) (insight_ascend_npu_chip_meta) > 0) * 0 + 1
          labels:
            vendor: ascend
            mode: GPU
          record: kpanda_gpu_mode
        # ... 其余 kpanda_gpu_* 指标规则
```

接入任何一款新 GPU，都需按以下基准 recording 出标准指标。

### 指标基准

以 NVIDIA 整卡模式（`mode="GPU"`）为基准，共 **13 项** 标准 `kpanda_gpu_*` 指标：节点级 4 项、设备级 6 项、Pod 级 3 项。接入新卡时应提供这些指标的 recording。

> 分配量与 Pod 相关指标，在没有相应分配或没有运行 Pod 时可能没有样本，因此不能要求每次查询都返回全部 13 项。

### label 基准

- **共有 label**（13 项指标都必须携带）：
  - `cluster`：集群 ID
  - `cluster_name`：集群展示名
  - `vendor`：厂商（如 `nvidia`、`ascend` 等）
  - `mode`：GPU 模式（整卡 `GPU`、虚拟卡 `VGPU`，以及 MIG 等其他特殊模式）
  - `node`：节点名称
  - `prometheus`：采集来源标识
- `cluster_name`、`prometheus` 由采集链补齐，示例值不应硬编码。
- **特有 label**：设备级与 Pod 级指标在共有 label 基础上额外增加的维度，并非仅属于某一条指标。
  - 设备级：`UUID`（GPU 唯一标识）、`gpu`（卡序号）、`modelName`（型号名）
  - Pod 级：在设备级基础上再加 `exported_namespace`、`exported_pod`

### 必备指标清单

| 指标 | 层级 | 单位 | 共有 label 外的特有 label |
| --- | --- | --- | --- |
| `kpanda_gpu_mode` | 节点级 | - | 无 |
| `kpanda_gpu_count` | 节点级 | 个 | 无 |
| `kpanda_gpu_allocated` | 节点级 | 个 | 无 |
| `kpanda_gpu_mem_allocated` | 节点级 | MiB | 无 |
| `kpanda_gpu_device_info` | 设备级 | - | `UUID`、`gpu`、`modelName` |
| `kpanda_gpu_device_core_utilization` | 设备级 | % | `UUID`、`gpu`、`modelName` |
| `kpanda_gpu_device_core_allocated` | 设备级 | % | `UUID`、`gpu`、`modelName` |
| `kpanda_gpu_device_memory_total` | 设备级 | MiB | `UUID`、`gpu`、`modelName` |
| `kpanda_gpu_device_memory_used` | 设备级 | MiB | `UUID`、`gpu`、`modelName` |
| `kpanda_gpu_device_memory_allocated` | 设备级 | MiB | `UUID`、`gpu`、`modelName` |
| `kpanda_gpu_pod_utilization` | Pod 级 | % | `UUID`、`gpu`、`modelName`、`exported_namespace`、`exported_pod` |
| `kpanda_gpu_mem_pod_usage` | Pod 级 | MiB | `UUID`、`modelName`、`exported_namespace`、`exported_pod`（无 `gpu`） |
| `kpanda_gpu_mem_pod_utilization` | Pod 级 | % | `UUID`、`modelName`、`exported_namespace`、`exported_pod`（无 `gpu`） |

> `kpanda_gpu_mem_pod_usage` 与 `kpanda_gpu_mem_pod_utilization` 在 NVIDIA 整卡真实样本中不带 `gpu` 标签，而 `kpanda_gpu_pod_utilization` 带；接入时按各指标真实样本的维度提供即可。

### 真实样本

以下为 NVIDIA 整卡（Tesla P4）的真实样本，供对照：

```promql
kpanda_gpu_mode{cluster="6c52dff3-...", cluster_name="jinye-gpu-cluster-1", vendor="nvidia", mode="GPU", node="controller-node-1", prometheus="insight-system/insight-agent-prometheus"} = 1

kpanda_gpu_device_memory_used{cluster="6c52dff3-...", cluster_name="jinye-gpu-cluster-1", vendor="nvidia", mode="GPU", node="controller-node-1", prometheus="insight-system/insight-agent-prometheus", UUID="GPU-dd924653-2c99-1cb5-4a3e-855a15dfb1b2", gpu="0", modelName="Tesla P4"}

kpanda_gpu_pod_utilization{..., vendor="nvidia", mode="GPU", UUID="GPU-dd924653-...", gpu="0", modelName="Tesla P4", exported_namespace="default", exported_pod="gpu-burn-demo-84dcdfbc4f-cxvfm"}
```

---

## 步骤 3：添加监控仪表盘

GPU 监控仪表盘通过 `GrafanaDashboard` 自定义资源下发，仪表盘内容以 Grafana JSON 形式填入 `spec.json`：

```yaml
apiVersion: grafana.integreatly.org/v1beta1
kind: GrafanaDashboard
metadata:
  labels:
    operator.insight.io/managed-by: insight
  name: ascend-950dt-node-overview
  namespace: insight-system
spec:
  allowCrossNamespaceImport: true
  instanceSelector:
    matchLabels:
      operator.insight.io/managed-by: insight
  json: |-
    {
      // 这里放仪表盘 JSON
    }
```

> label `operator.insight.io/managed-by: insight` 为 insight 纳管标识，**不可修改**。

### 仪表盘必须支持的参数

kpanda 在生成仪表盘访问地址时，会自动向 URL 注入一组查询参数，以实现按集群、卡、节点的联动展示。因此仪表盘 JSON 中**必须定义对应的 Grafana 模板变量**，否则无法正确过滤数据。

| 注入的查询参数 | 对应模板变量 | 含义 | 是否必须 |
| --- | --- | --- | --- |
| `var-cluster_name` | `cluster_name` | 集群展示名 | 是 |
| `var-gpu` | `gpu` | GPU 卡序号 | 是 |
| `var-node` | `node` | 节点名称 | 是 |
| `kiosk` | - | 固定为 `1`，以 kiosk 模式嵌入展示 | 自动注入 |
| `from` / `to` | - | 查询时间范围 | 自动注入 |

> 仪表盘各面板的 PromQL 查询应使用 `$cluster_name`、`$gpu`、`$node` 这些模板变量进行过滤，变量名需与上表一致，`var-*` 参数才能正确联动。

仪表盘创建后，将其访问地址回填到步骤 1 的 `gpu-type-config` 的 `dashboard_url` 字段：

```json
"dashboard_url": {
  "zh": "/ui/insight-grafana/d/ascend-950dt-node-overview/ascend-950dt-e88a82-e782b9-e680bb-e8a788",
  "en": "/ui/insight-grafana/d/ascend-950dt-node-overview/ascend-950dt-e88a82-e782b9-e680bb-e8a788"
}
```

URL 各段含义：

- `/ui/insight-grafana/d/`：Grafana URL 前缀
- `ascend-950dt-node-overview`：`GrafanaDashboard` CR 的名称
- `ascend-950dt-e88a82-e782b9-e680bb-e8a788`：仪表盘的 uid

---

## 步骤 4：添加告警规则

最后，为该 GPU 添加相关告警规则，通过 `VMRule` 下发：

```yaml
apiVersion: operator.victoriametrics.com/v1beta1
kind: VMRule
metadata:
  labels:
    operator.insight.io/builtin-rule: 'true'
  name: ascend
  namespace: insight-system
spec:
  groups:
    - name: ascend-npu
      rules:
        - alert: AscendAIProcessorNetworkPortLinkStatusDown
          annotations:
            description: 'Network port Link status changed from 1 (UP) to 0 (DOWN), current status: {{ $value }}'
            expr: '{{$expr}}'
            summary: Ascend AI Processor network port Link status is DOWN (instance {{ $labels.instance }} - NPU {{ $labels.id }})
            value: '{{$value}}'
          expr: npu_chip_info_link_status == 0
          for: 10s
          labels:
            rule_id: 01m60sx49f249nzzp1sqxj95pb
            severity: warning
            source: promql
          record: ''
        # ... 其余告警规则
```

---

## 验证

完成以上四步后，在 kpanda UI 中确认：

1. GPU 类型与资源在界面正确识别、可申请调度；
2. 监控仪表盘正常加载，`kpanda_gpu_*` 指标有数据；
3. 告警规则生效，可在告警列表中查看。
