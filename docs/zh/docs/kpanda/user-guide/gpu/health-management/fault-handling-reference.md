# GPU 故障处理参考

本文档用于指导平台管理员与运维人员在 **GPU 健康管理** 中发现故障事件后，依据平台输出的 **建议动作（RecommendedAction）** 快速完成现场取证、分级恢复、健康复检及硬件报修。

!!! note "数据来源说明"

    本文中的建议动作与高频错误码映射均对齐当前平台集成的 GPU 健康监测组件内置的 **NVIDIA 官方 XID Catalog**（适用于 A100 / H100 / B100 / GB200）及 **DCGM 错误映射规则**。不同组件版本的默认映射可能略有差异，实际处置时请以控制台页面展示的 `RecommendedAction` 为准；长尾错误码及随驱动版本演进的最新说明，请以文末的 [NVIDIA 官方参考文档](#nvidia-official-docs) 为准。

## 通用排查与取证步骤

无论触发哪类 GPU 故障，执行恢复操作前建议先完成以下三步，避免重启后丢失现场：

1. **记录平台事件上下文**：在 GPU 健康管理页面确认故障节点、GPU UUID / PCI Bus ID、错误码（`XID` / `SXID` / `DCGM_FR_*`）、建议动作（`RecommendedAction`）及受影响的 Pod。
2. **先隔离节点再迁移业务**：确认故障节点已设为不可调度（Cordon 或同等调度隔离），然后再迁移或驱逐受影响业务，避免新 Pod 在迁移或恢复期间再次调度到异常 GPU。
3. **登录节点采集诊断信息**：

```bash
# 查看 GPU 基础状态、ECC 计数与驱动上报的 GPU Recovery Action
nvidia-smi -q

# 查看显存 ECC、Page Retirement 与 Row Remapper 状态
nvidia-smi -q -d ECC,PAGE_RETIREMENT,ROW_REMAPPER

# 查看内核日志中的 XID / SXID 与驱动异常
dmesg -T | grep -iE "NVRM|Xid|SXid|nvswitch" | tail -n 100

# 生成 NVIDIA 官方标准诊断包（提交厂商排查或 RMA 时必备）
sudo nvidia-bug-report.sh
```

## 建议动作（RecommendedAction）处置手册

尽管底层错误码超过数百条（100+ 有效 XID、130+ DCGM 错误码），但平台最终都会将其收敛为以下标准 **建议动作**。运维人员优先按页面展示的建议动作执行处置即可：

| 建议动作 | 含义 | 标准操作步骤 |
| --- | --- | --- |
| **NONE** | 无需硬件/节点级恢复 | 属于信息类告警、伴随事件或应用层错误（如 `RESTART_APP` / `IGNORE`）。检查业务日志并按需重启异常 Pod，无需执行 GPU Reset 或重启节点。 |
| **COMPONENT_RESET** | 重置故障 GPU | 1. 停止占用该 GPU 的全部进程或 Pod；<br>2. 执行 `nvidia-smi --gpu-reset -i <GPU_ID>`；<br>3. 若重置失败或宿主机不支持单卡重置，升级为 **重启节点（RESTART_VM / RESTART_BM）**；<br>4. 执行 `dcgmi health -c` 或 `dcgmi diag -r 2` 复检通过后再解除隔离。 |
| **RESTART_VM** | 重启虚拟机 / 节点实例 | 1. 驱逐节点上全部业务 Pod；<br>2. 重启对应虚拟机或节点操作系统（无需重置物理宿主机）；<br>3. 启动后确认 `nvidia-smi` 与 `dcgmi health -c` 正常，再解除隔离。 |
| **RESTART_BM** | 重启物理机（裸金属节点） | 1. 保留 `nvidia-bug-report.sh` 诊断包与 BMC/IPMI 硬件日志；<br>2. 驱逐节点上全部业务 Pod；<br>3. 执行物理机重启（掉卡或 PCIe 异常时建议通过 BMC 执行冷重启/下电重启）；<br>4. 重启后通过 `nvidia-smi` 与 `dcgmi diag -r 2` 复检，若仍复现则转报修。 |
| **REPLACE_VM** | 替换虚拟机 / 故障节点 | 云主机或虚拟化环境下当前实例已不可恢复，建议保持节点隔离、迁移业务并重建或替换该节点实例。 |
| **RUN_FIELDDIAG** / **RUN_DCGMEUD** | 运行深度硬件诊断 | 保持节点隔离且无生产任务运行，按厂商指导执行 NVIDIA Field Diagnostics 或 DCGM EUD 诊断（常规环境可先运行 `dcgmi diag -r 3` 排查）；诊断不通过则联系硬件报修。 |
| **CONTACT_SUPPORT** | 联系技术支持 / 硬件报修 | 存在硬件故障、链路异常、散热/供电违规或需深度分析的错误。保持节点隔离，收集 `nvidia-bug-report.log.gz`、BMC 日志及事件上下文，联系服务器厂商或 NVIDIA 支持团队处理。 |

!!! warning "复检注意事项"

    节点或 GPU 恢复后，推荐结合被动健康检查与主动诊断确认无残留故障：

    - `dcgmi health -c` 仅评估当前已启用的健康监测项（Health Watches）；若节点重启或 `nv-hostengine` 重启后未配置监测项，请先通过 `dcgmi health -f` 确认（必要时执行 `dcgmi health -s a` 开启）并等待采样积累，再运行 `dcgmi health -c`。
    - `dcgmi diag -r 2` 主动诊断会占用 GPU 算力与显存，**务必在节点处于隔离且无业务运行时执行**。

## 高频故障速查表

### 高频 XID 错误

下表摘自 NVIDIA 官方 `Xid-Catalog`（适用于 A100 / H100 / B100 / GB200）及平台实际动作映射：

| 错误码 | 官方描述 | 官方 Immediate / Investigatory 建议 | 平台建议动作 | 处置说明 |
| --- | --- | --- | --- | --- |
| **XID 13** | Graphics Engine Exception | `RESTART_APP` / `WORKFLOW_XID_13` | `NONE` | 常见于 CUDA Kernel 或应用异常，重启受影响业务并排查业务日志；仅在同卡多任务高频复现时排查硬件 |
| **XID 31** | GPU memory page fault | `RESTART_APP` / `WORKFLOW_XID_31` | `NONE` | 应用非法显存访问，优先排查业务代码或框架并重启任务 |
| **XID 32** | Invalid or corrupted push buffer stream | `RESTART_APP` / `CHECK_APP/CUDA` | `NONE` | 重启应用并检查 CUDA 与驱动版本；持续出现时排查 PCIe 链路 |
| **XID 43** | GPU stopped processing | `IGNORE` / `CONTACT_SUPPORT` | `NONE` | 通常由其他错误或上下文中止引发，重启业务并结合前序 XID 定位 |
| **XID 45** | Preemptive cleanup | `WORKFLOW_XID_45` | `CONTACT_SUPPORT` | 若伴随其他 XID（如 48/94/95）出现，按主 XID 处理；若单独出现，尝试重启 Fabric Manager 并排查 |
| **XID 48** | Double Bit ECC Error | `WORKFLOW_XID_48` | `COMPONENT_RESET` | 显存双比特不可纠正错误。单独出现执行 GPU Reset 并建议跑 FieldDiag；伴随 XID 63/64 时按显存重映射流程排空并重置 |
| **XID 62** | Internal micro-controller halt | `RESET_GPU` / `CONTACT_SUPPORT` | `COMPONENT_RESET` | 内部微控制器停机，执行 GPU Reset；若复现则收集诊断包并报修 |
| **XID 63** | GPU memory remapping event | `IGNORE` / `IGNORE` | `NONE` | 显存行重映射记录事件，常伴随 XID 48/94/95，关注 `nvidia-smi -q -d ROW_REMAPPER` 状态 |
| **XID 64** | GPU memory remapping failure | `RESET_GPU` / `CONTACT_SUPPORT` | `COMPONENT_RESET` | 显存行重映射失败。先尝试 GPU Reset 并复检；若仍失败或伴随 `DCGM_FR_ROW_REMAP_FAILURE`，联系硬件报修 |
| **XID 74** | NVLINK Error | `WORKFLOW_NVLINK_ERR` / `CONTACT_SUPPORT` | `CONTACT_SUPPORT` | NVLink 链路错误。结合 `nvidia-smi nvlink -e` 与寄存器日志排查，区分偶发/伴随错误与物理链路硬件故障 |
| **XID 79** | GPU has fallen off the bus | `RESTART_BM` / `CONTACT_SUPPORT` | `RESTART_BM` | GPU 从 PCIe 总线掉线。先查 BMC/系统日志、供电与散热，执行物理机冷重启；反复掉卡需报修 |
| **XID 92** | High single-bit ECC error rate | `IGNORE` / `CONTACT_SUPPORT` | `NONE` | 单比特 ECC 错误率过高（可纠正）。持续观察显存健康，必要时在维护窗口复检 |
| **XID 94** | Contained memory error | `RESTART_APP` / `IGNORE (sympathetic)` | `NONE` | 可控内存错误（仅影响单个应用），重启受影响应用即可，建议在方便时做一次 GPU Reset |
| **XID 95** | Uncontained memory error | `RESET_GPU` / `IGNORE (sympathetic)` | `COMPONENT_RESET` | 不可控内存错误（影响多应用），必须重置该 GPU 后再恢复业务 |
| **XID 119 / 120** | GSP RPC Timeout / GSP Error | `RESET_GPU` / `INVESTIGATE_SW` | `COMPONENT_RESET` | GSP 固件超时或异常，执行 GPU Reset；若持续出现可冷启节点并排查驱动版本 |
| **XID 140** | ECC Unrecovered Error | `RESET_GPU` / `CONTACT_SUPPORT` | `COMPONENT_RESET` | 不可恢复 ECC 错误导致无法正常执行页下线/行重映射，执行 GPU Reset，复现即报修 |
| **XID 154** | GPU Recovery Action Changed | `XID_154`（按日志内动作） | 视日志动作而定 | 伴随其他 XID 出现，汇总驱动要求的恢复动作（`None` / `Drain P2P` / `Drain and Reset` / `GPU Reset Required` / `Node Reboot Required`），按 `nvidia-smi -q` 中 `GPU Recovery Action` 执行 |

### GPU 掉卡与 NVSwitch SXID

| 故障类型 | 检测来源 | 平台建议动作 | 处置说明 |
| --- | --- | --- | --- |
| **GPU Fallen Off Bus** | `syslog-health-monitor`（`gpufallen`） | `RESTART_BM` | 检查供电、散热与 PCIe 硬件日志，驱逐业务后执行物理机重启；复现则报修 |
| **Non-Fatal SXID** | `syslog-health-monitor`（`sxid`） | `NONE` | NVSwitch 非致命错误，不中断当前任务；保留 `/var/log/fabricmanager.log` 持续观察 |
| **Fatal SXID** | `syslog-health-monitor`（`sxid`） | `CONTACT_SUPPORT` | NVSwitch 致命错误，常伴随 XID 74 / 45 导致任务中止；隔离节点，收集 Fabric Manager 与 `nvidia-bug-report.sh` 日志，按需尝试 GPU Reset 或重启节点并联系厂商支持 |

### 常见 DCGM 健康告警

下表摘自 `gpu-health-monitor` 内置的 `dcgmerrorsmapping.csv`：

| DCGM 错误码 | 所属子系统 / 含义 | 平台建议动作 | 处置说明 |
| --- | --- | --- | --- |
| `DCGM_FR_VOLATILE_DBE_DETECTED` | 显存检测到不可纠正双比特 ECC 错误 | `COMPONENT_RESET` | 停止该卡业务并执行 GPU Reset，完成后复检 |
| `DCGM_FR_PENDING_ROW_REMAP` | 存在待生效的显存行重映射 | `COMPONENT_RESET` | 择机排空该卡并执行 GPU Reset，使行重映射生效 |
| `DCGM_FR_CORRUPT_INFOROM` | GPU 板载 InfoROM 校验异常 | `COMPONENT_RESET` | 尝试重置后复检；若仍报损坏则采集诊断包联系厂商报修 |
| `DCGM_FR_NVLINK_DOWN` | GPU NVLink 链路断开 | `RESTART_VM` | 检查 `nvidia-fabricmanager` 与 `nvidia-smi nvlink -s`，驱逐业务并重启节点（无 NVLink 桥接机型可忽略） |
| `DCGM_FR_POWER_UNREADABLE` | GPU 功耗传感器不可读 | `RESTART_VM` | 驱逐业务并重启节点，若重启后仍不可读则检查 BMC 与硬件 |
| `DCGM_FR_DBE_PENDING_PAGE_RETIREMENTS` | 存在待下线的 DBE 坏页 | `RESTART_VM` | 驱逐业务并重启节点使坏页下线生效 |
| `DCGM_FR_ROW_REMAP_FAILURE` | 显存行重映射失败（坏块耗尽） | `CONTACT_SUPPORT` | 显存存在硬件退化风险，隔离节点并联系硬件报修 |
| `DCGM_FR_RETIRED_PAGES_DBE_LIMIT` | DBE 退休页数达到上限 | `CONTACT_SUPPORT` | 显存达到退休阈值，隔离节点并申请硬件报修 |
| `DCGM_FR_PCI_REPLAY_RATE` / `DCGM_FR_PCIE_GENERATION` / `DCGM_FR_PCIE_WIDTH` | PCIe 重传率过高或带宽/代际降级 | `CONTACT_SUPPORT` | 检查 BIOS PCIe 配置、插槽与转接卡接触情况，必要时联系厂商排查 |
| `DCGM_FR_THERMAL_VIOLATIONS` | 温度超过阈值触发过温违规 | `CONTACT_SUPPORT` | 检查机房制冷、服务器风扇转速（BMC）及散热模组 |
| `DCGM_FR_NVSWITCH_NVLINK_DOWN` / `DCGM_FR_FABRIC_MANAGER_TRAINING_ERROR` | NVSwitch 链路断开或 Fabric Manager 训练失败 | `CONTACT_SUPPORT` | 检查 Fabric Manager 服务日志与互联硬件，联系厂商支持 |
| `DCGM_FR_VOLATILE_SBE_DETECTED` / `DCGM_FR_CLOCK_THROTTLE_THERMAL` / `DCGM_FR_CLOCK_THROTTLE_POWER` | 单比特可纠正 ECC 或温控/功耗降频 | `NONE` | 属于可纠正或提示类事件，持续观察指标趋势即可 |

## NVIDIA 官方参考文档 {#nvidia-official-docs}

如需查询完整的 100+ 有效 XID、NVLink 5 子码（XID 144–150）或全部 130+ DCGM 错误码，请参考 NVIDIA 官方文档：

- **XID 错误目录（XID Catalog）**：<https://docs.nvidia.com/deploy/xid-errors/latest/analyzing-xid-catalog.html>
- **XID 排查与日志解读（Working with Xid Errors）**：<https://docs.nvidia.com/deploy/xid-errors/latest/working-with-xid-errors.html>
- **NVSwitch SXID 错误与恢复（Fabric Manager User Guide）**：<https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html>
- **GPU 通用排障流程（NVIDIA GPU Debug Guidelines）**：<https://docs.nvidia.com/deploy/gpu-debug-guidelines/latest/index.html>
- **GPU 显存错误管理（Dynamic Page Offlining & Row Remapping）**：<https://docs.nvidia.com/deploy/a100-gpu-mem-error-mgmt/dynamic-page-offlining.html>
- **DCGM 健康监测与主动诊断**：
    - Health Monitoring：<https://docs.nvidia.com/datacenter/dcgm/latest/learn/modules/health-monitoring.html>
    - Diagnostics（`dcgmi diag`）：<https://docs.nvidia.com/datacenter/dcgm/latest/learn/modules/dcgm-diagnostics.html>
