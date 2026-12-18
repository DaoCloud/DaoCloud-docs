# GPU Fault Handling Reference

This guide helps platform administrators and operators respond to GPU fault events detected in **GPU Health Management**. Follow the platform-reported **RecommendedAction** to collect diagnostics, perform tiered recovery, validate device health, and initiate hardware RMA when needed.

!!! note "Data Source"

    The recommended actions and common error mappings in this document are aligned with the built-in **NVIDIA Official XID Catalog** (for A100 / H100 / B100 / GB200 GPUs) and the **DCGM error mapping rules** shipped in the platform's GPU health monitoring components. Because default mappings may vary across component versions, always follow the `RecommendedAction` displayed in the console. For the complete list of error codes and driver-specific updates, refer to the [NVIDIA Official Documentation](#nvidia-official-docs) at the end of this page.

## General Investigation and Diagnostics Collection

Before performing any recovery action, complete the following three steps to preserve diagnostic context before a reset or reboot clears it:

1. **Record Event Context**: In the GPU Health Management console, note the affected node, GPU UUID / PCI Bus ID, error code (`XID`, `SXID`, or `DCGM_FR_*`), `RecommendedAction`, and impacted Pods.
2. **Cordon Before Migrating Workloads**: Ensure the affected node is cordoned (unschedulable) or otherwise isolated from scheduling before migrating or draining workloads, so replacement Pods are not scheduled back onto the faulty GPU.
3. **Collect Node Diagnostics**:

```bash
# Inspect GPU status, ECC counters, and driver-reported GPU Recovery Action
nvidia-smi -q

# Inspect ECC memory, Page Retirement, and Row Remapper status
nvidia-smi -q -d ECC,PAGE_RETIREMENT,ROW_REMAPPER

# Search kernel logs for XID / SXID and driver errors
dmesg -T | grep -iE "NVRM|Xid|SXid|nvswitch" | tail -n 100

# Generate the official NVIDIA diagnostic bundle (required for vendor support or RMA)
sudo nvidia-bug-report.sh
```

## RecommendedAction Playbook

Although underlying monitors track hundreds of error codes (100+ active XIDs and 130+ DCGM error codes), the platform normalizes them into a compact set of standard **RecommendedAction** values. Follow the playbook corresponding to the action shown in the console:

| RecommendedAction | Meaning | Standard Procedure |
| --- | --- | --- |
| **NONE** | No hardware or node-level recovery required | Informational, sympathetic, or application-level events (such as `RESTART_APP` or `IGNORE`). Check application logs and restart the impacted Pod if needed; no GPU reset or node reboot is required. |
| **COMPONENT_RESET** | Reset the faulty GPU | 1. Stop all processes or Pods using the affected GPU.<br>2. Run `nvidia-smi --gpu-reset -i <GPU_ID>`.<br>3. If the reset fails or single-GPU reset is not supported on the host, escalate to **RESTART_VM / RESTART_BM**.<br>4. Verify health with `dcgmi health -c` or `dcgmi diag -r 2` before uncordoning the node. |
| **RESTART_VM** | Restart the VM or node instance | 1. Drain all workload Pods from the node.<br>2. Reboot the VM or node operating system (physical host reboot is not required).<br>3. Verify `nvidia-smi` and `dcgmi health -c` are healthy before uncordoning. |
| **RESTART_BM** | Restart the bare-metal host | 1. Preserve `nvidia-bug-report.sh` output and BMC/IPMI hardware logs.<br>2. Drain all workload Pods from the node.<br>3. Reboot the physical server (a BMC cold reboot / power cycle is recommended for fallen-off-bus or PCIe failures).<br>4. Validate with `nvidia-smi` and `dcgmi diag -r 2`; escalate to RMA if the fault recurs. |
| **REPLACE_VM** | Replace the VM / node instance | The cloud or virtualized instance cannot be recovered in place. Keep the node cordoned, migrate workloads, and reprovision or replace the instance. |
| **RUN_FIELDDIAG** / **RUN_DCGMEUD** | Run deep hardware diagnostics | Keep the node cordoned with no production workloads running, then execute NVIDIA Field Diagnostics or DCGM EUD per vendor instructions (or run `dcgmi diag -r 3` as an initial check). Escalate to hardware RMA if diagnostics fail. |
| **CONTACT_SUPPORT** | Contact technical support / hardware RMA | Indicates a hardware fault, interconnect error, thermal/power violation, or issue requiring deeper vendor analysis. Keep the node cordoned, attach `nvidia-bug-report.log.gz`, BMC logs, and event details, and contact your hardware vendor or NVIDIA support. |

!!! warning "Validation Caution"

    After recovering a GPU or node, combine passive health checks and active diagnostics to confirm no residual faults remain:

    - `dcgmi health -c` only evaluates enabled health watches. After a node or `nv-hostengine` restart, verify watches with `dcgmi health -f` (enable them with `dcgmi health -s a` if needed) and allow samples to accumulate before relying on `dcgmi health -c` to uncordon the node.
    - Because `dcgmi diag -r 2` consumes GPU compute and memory, **always run it while the node is cordoned and idle**.

## Common Fault Quick Reference

### Common XID Errors

The table below is extracted from the official NVIDIA `Xid-Catalog` (for A100 / H100 / B100 / GB200) and the platform's action mapping:

| Error Code | Official Description | NVIDIA Immediate / Investigatory Action | Platform RecommendedAction | Handling Notes |
| --- | --- | --- | --- | --- |
| **XID 13** | Graphics Engine Exception | `RESTART_APP` / `WORKFLOW_XID_13` | `NONE` | Typically caused by a CUDA kernel or application issue. Restart the impacted workload and inspect application logs; check hardware only if it recurs frequently across healthy jobs on the same GPU. |
| **XID 31** | GPU memory page fault | `RESTART_APP` / `WORKFLOW_XID_31` | `NONE` | Illegal GPU memory access by an application. Check application/framework code and restart the job. |
| **XID 32** | Invalid or corrupted push buffer stream | `RESTART_APP` / `CHECK_APP/CUDA` | `NONE` | Restart the application and verify CUDA/driver versions; investigate PCIe link health if it persists. |
| **XID 43** | GPU stopped processing | `IGNORE` / `CONTACT_SUPPORT` | `NONE` | Often triggered by an earlier error or aborted context. Restart the workload and correlate with preceding XIDs. |
| **XID 45** | Preemptive cleanup | `WORKFLOW_XID_45` | `CONTACT_SUPPORT` | When accompanied by another XID (such as 48, 94, or 95), follow the primary XID's guidance; if seen solo, restart Fabric Manager and investigate. |
| **XID 48** | Double Bit ECC Error | `WORKFLOW_XID_48` | `COMPONENT_RESET` | Uncorrectable double-bit ECC error. Reset the GPU and consider running FieldDiag when seen solo; if paired with XID 63/64, drain and reset per memory remapping guidance. |
| **XID 62** | Internal micro-controller halt | `RESET_GPU` / `CONTACT_SUPPORT` | `COMPONENT_RESET` | Internal micro-controller halted. Perform a GPU reset; collect diagnostics and contact support if it recurs. |
| **XID 63** | GPU memory remapping event | `IGNORE` / `IGNORE` | `NONE` | Row remapping recording event, usually paired with XID 48/94/95. Monitor `nvidia-smi -q -d ROW_REMAPPER`. |
| **XID 64** | GPU memory remapping failure | `RESET_GPU` / `CONTACT_SUPPORT` | `COMPONENT_RESET` | Row remapping failed. Attempt a GPU reset and validate; if it fails again or pairs with `DCGM_FR_ROW_REMAP_FAILURE`, contact hardware support. |
| **XID 74** | NVLINK Error | `WORKFLOW_NVLINK_ERR` / `CONTACT_SUPPORT` | `CONTACT_SUPPORT` | NVLink error. Inspect `nvidia-smi nvlink -e` and register logs to distinguish sympathetic errors from physical link faults. |
| **XID 79** | GPU has fallen off the bus | `RESTART_BM` / `CONTACT_SUPPORT` | `RESTART_BM` | GPU became unreachable over PCIe. Check BMC/system logs, power, and cooling, then perform a cold host reboot; RMA if it recurs. |
| **XID 92** | High single-bit ECC error rate | `IGNORE` / `CONTACT_SUPPORT` | `NONE` | Elevated correctable single-bit ECC rate. Continue monitoring memory health and run diagnostics during a maintenance window if needed. |
| **XID 94** | Contained memory error | `RESTART_APP` / `IGNORE (sympathetic)` | `NONE` | Contained error affecting only one application. Restart the affected application and schedule a GPU reset when convenient. |
| **XID 95** | Uncontained memory error | `RESET_GPU` / `IGNORE (sympathetic)` | `COMPONENT_RESET` | Uncontained error affecting multiple applications. The GPU must be reset before restarting workloads. |
| **XID 119 / 120** | GSP RPC Timeout / GSP Error | `RESET_GPU` / `INVESTIGATE_SW` | `COMPONENT_RESET` | GSP firmware RPC timeout or error. Reset the GPU; if persistent, power cycle the node and check driver version. |
| **XID 140** | ECC Unrecovered Error | `RESET_GPU` / `CONTACT_SUPPORT` | `COMPONENT_RESET` | Uncorrectable ECC error prevented page offlining or row remapping. Reset the GPU and contact support if it persists. |
| **XID 154** | GPU Recovery Action Changed | `XID_154` (per log payload) | Dynamic (per log payload) | Appears alongside other XIDs and summarizes the driver-required recovery action (`None`, `Drain P2P`, `Drain and Reset`, `GPU Reset Required`, or `Node Reboot Required`). Follow `GPU Recovery Action` in `nvidia-smi -q`. |

### GPU Fallen Off Bus and NVSwitch SXID

| Fault Type | Detection Source | Platform RecommendedAction | Handling Notes |
| --- | --- | --- | --- |
| **GPU Fallen Off Bus** | `syslog-health-monitor` (`gpufallen`) | `RESTART_BM` | Check power, cooling, and PCIe logs, drain workloads, and reboot the bare-metal node; contact support if it recurs. |
| **Non-Fatal SXID** | `syslog-health-monitor` (`sxid`) | `NONE` | Non-fatal NVSwitch error that does not abort running jobs. Retain `/var/log/fabricmanager.log` and monitor error frequency. |
| **Fatal SXID** | `syslog-health-monitor` (`sxid`) | `CONTACT_SUPPORT` | Fatal NVSwitch error that typically aborts workloads alongside XID 74/45. Cordon the node, collect Fabric Manager logs and `nvidia-bug-report.sh`, attempt GPU reset or node reboot if appropriate, and contact vendor support. |

### Common DCGM Health Alerts

The table below is extracted from the built-in `dcgmerrorsmapping.csv` used by `gpu-health-monitor`:

| DCGM Error Code | Subsystem / Meaning | Platform RecommendedAction | Handling Notes |
| --- | --- | --- | --- |
| `DCGM_FR_VOLATILE_DBE_DETECTED` | Uncorrectable double-bit ECC error detected in GPU memory | `COMPONENT_RESET` | Stop workloads on the GPU, perform a GPU reset, and validate health. |
| `DCGM_FR_PENDING_ROW_REMAP` | Pending memory row remapping awaits reset | `COMPONENT_RESET` | Drain the GPU during a maintenance window and perform a GPU reset to apply row remapping. |
| `DCGM_FR_CORRUPT_INFOROM` | Corrupted GPU InfoROM checksum | `COMPONENT_RESET` | Attempt a GPU reset and recheck; if corruption persists, collect diagnostics and contact vendor support. |
| `DCGM_FR_NVLINK_DOWN` | GPU NVLink link is down | `RESTART_VM` | Check `nvidia-fabricmanager` and `nvidia-smi nvlink -s`, drain workloads, and reboot the node (not applicable to systems without NVLink bridges). |
| `DCGM_FR_POWER_UNREADABLE` | GPU power sensor is unreadable | `RESTART_VM` | Drain workloads and reboot the node; inspect BMC and hardware if it remains unreadable. |
| `DCGM_FR_DBE_PENDING_PAGE_RETIREMENTS` | Pending page retirement due to DBE | `RESTART_VM` | Drain workloads and reboot the node so page retirement takes effect. |
| `DCGM_FR_ROW_REMAP_FAILURE` | Memory row remapping failed (remapping capacity exhausted) | `CONTACT_SUPPORT` | Indicates GPU memory degradation. Cordon the node and initiate hardware RMA. |
| `DCGM_FR_RETIRED_PAGES_DBE_LIMIT` | Retired pages due to DBE reached the limit | `CONTACT_SUPPORT` | Memory retirement threshold exceeded. Cordon the node and initiate hardware RMA. |
| `DCGM_FR_PCI_REPLAY_RATE` / `DCGM_FR_PCIE_GENERATION` / `DCGM_FR_PCIE_WIDTH` | Excessive PCIe replay rate or link speed/width degradation | `CONTACT_SUPPORT` | Inspect BIOS PCIe settings, risers, and slot seating; contact vendor support if persistent. |
| `DCGM_FR_THERMAL_VIOLATIONS` | GPU temperature exceeded thermal threshold | `CONTACT_SUPPORT` | Check datacenter cooling, server fan speeds (BMC), and thermal modules. |
| `DCGM_FR_NVSWITCH_NVLINK_DOWN` / `DCGM_FR_FABRIC_MANAGER_TRAINING_ERROR` | NVSwitch link down or Fabric Manager training failure | `CONTACT_SUPPORT` | Inspect Fabric Manager logs and interconnect hardware; contact vendor support. |
| `DCGM_FR_VOLATILE_SBE_DETECTED` / `DCGM_FR_CLOCK_THROTTLE_THERMAL` / `DCGM_FR_CLOCK_THROTTLE_POWER` | Correctable single-bit ECC or thermal/power clock throttling | `NONE` | Correctable or informational event; continue monitoring metrics trends. |

## NVIDIA Official Documentation {#nvidia-official-docs}

For the complete set of 100+ active XIDs, NVLink 5 subcodes (XID 144–150), or all 130+ DCGM error codes, consult the official NVIDIA documentation:

- **XID Error Catalog**: <https://docs.nvidia.com/deploy/xid-errors/latest/analyzing-xid-catalog.html>
- **Working with Xid Errors**: <https://docs.nvidia.com/deploy/xid-errors/latest/working-with-xid-errors.html>
- **NVSwitch SXID Errors & Recovery (Fabric Manager User Guide)**: <https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html>
- **NVIDIA GPU Debug Guidelines**: <https://docs.nvidia.com/deploy/gpu-debug-guidelines/latest/index.html>
- **NVIDIA GPU Memory Error Management (Dynamic Page Offlining & Row Remapping)**: <https://docs.nvidia.com/deploy/a100-gpu-mem-error-mgmt/dynamic-page-offlining.html>
- **DCGM Health Monitoring & Diagnostics**:
    - Health Monitoring: <https://docs.nvidia.com/datacenter/dcgm/latest/learn/modules/health-monitoring.html>
    - Diagnostics (`dcgmi diag`): <https://docs.nvidia.com/datacenter/dcgm/latest/learn/modules/dcgm-diagnostics.html>
