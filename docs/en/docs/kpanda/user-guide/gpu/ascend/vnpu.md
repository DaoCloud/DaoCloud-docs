---
MTPE: windsonsea
Date: 2024-07-12
---

# Enable Ascend Virtualization

Ascend virtualization is divided into dynamic virtualization and static virtualization.
This document describes how to enable and use Ascend static virtualization capabilities.

## Prerequisites

- Setup of Kubernetes cluster environment.
- The current NPU node has the Ascend driver installed.
- The current NPU node has the Ascend-Docker-Runtime component installed.
- The NPU MindX DL suite is installed on the current cluster.
- Supported NPU models:

    - Ascend 310P, verified
    - Ascend 910b (20 cores), verified
    - Ascend 910 (32 cores), officially supported but not verified
    - Ascend 910 (30 cores), officially supported but not verified
    - Ascend 910C, supported since Container Management v0.51.0

    For more details, see the [MindCluster 5.0.0 vNPU guide](https://www.hiascend.com/document/detail/zh/mindcluster/500/clustersched/usage/aviug/cpaug_017.html) and check the component version you use.

Refer to the [Ascend NPU Component Installation Documentation](./ascend_driver_install.md)
for the basic environment setup.

## Enable Virtualization Capabilities

To enable virtualization capabilities, you need to manually modify the startup parameters
of the `ascend-device-plugin-daemonset` component. Refer to the following command:

```init
- device-plugin -useAscendDocker=true -volcanoType=false -presetVirtualDevice=true
- logFile=/var/log/mindx-dl/devicePlugin/devicePlugin.log -logLevel=0
```

### Split VNPU Instances

Static virtualization requires manually splitting VNPU instances. Refer to the following command:

```bash
npu-smi set -t create-vnpu -i 13 -c 0 -f vir02
```

- `i` refers to the card id.
- `c` refers to the chip id.
- `vir02` refers to the split specification template.

Card id and chip id can be queried using `npu-smi info`. The split specifications can be found in the
[MindCluster 6.0.0 static virtualization template guide](https://www.hiascend.com/document/detail/zh/mindcluster/600/clustersched/usage/aviug/cpaug_0019.html).
For supported templates, consult the documentation for your product and component version.

After splitting the instance, you can query the split results using the following command:

```bash
npu-smi info -t info-vnpu -i 13 -c 0
```

The query result is as follows:

![vnpu1](../images/vnpu1.png)

### Restart `ascend-device-plugin-daemonset`

After splitting the instance, manually restart the `device-plugin` pod,
then use the `kubectl describe` command to check the resources of the registered node:

```bash
kubectl describe node {{nodename}}
```

![vnpu2](../images/vnpu2.png)

## How to Use the Device

When creating an application, specify the resource key as shown in the following YAML:

```yaml
......
resources:
  requests:
    huawei.com/Ascend310P-2c: 1
  limits:
    huawei.com/Ascend310P-2c: 1
......
```
