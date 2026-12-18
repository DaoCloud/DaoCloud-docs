---
hide:
  - toc
---

# GPU Support Matrix

This page describes the GPU and operating system compatibility matrix supported by DaoCloud products.

> OS and kernel versions in this matrix are based on the official driver installation guides and compatibility lists provided by each vendor. For combinations not listed here, refer to the vendor's latest documentation.

## NVIDIA GPU

| Type | Supported Models | Compatible OS | Compatible Kernels | Recommended OS & Kernel | Installation Guide |
| :-- | :-- | :-- | :-- | :-- | :-- |
| NVIDIA GPU | NVIDIA Fermi (2.1) architecture<br>GeForce 400 series<br>Quadro 4000 series<br>Tesla 20 series<br>Ampere architecture series<br>(A100, A800, H100) | CentOS 7 | Kernel 3.10.0-123 ~ 3.10.0-1160 | CentOS 7.9; Kernel 3.10.0-1160 | [Offline GPU Operator installation](./nvidia/install_nvidia_driver_of_operator.md) |
| | | CentOS 8 | Kernel 4.18.0-80 ~ 4.18.0-348 | | |
| | | Ubuntu 20.04 | Kernel 5.4 | | |
| | | Ubuntu 22.04 | Kernel 5.19 | | |
| | | RHEL 7 | Kernel 3.10.0-123 ~ 3.10.0-1160 | | |
| | | RHEL 8 | Kernel 4.18.0-80 ~ 4.18.0-348 | | |
| NVIDIA vGPU | All NVIDIA models<br>(see [Commercial HAMi NVIDIA vGPU Addon](./nvidia/vgpu/busi-hami.md)) | CentOS 7 | Kernel 3.10.0-123 ~ 3.10.0-1160 | CentOS 7.9; Kernel 3.10.0-1160 | [Install the Commercial HAMi NVIDIA vGPU Addon](./nvidia/vgpu/busi-hami.md) |
| | | CentOS 8 | Kernel 4.18.0-80 ~ 4.18.0-348 | | |
| | | Ubuntu 20.04 | Kernel 5.4 | | |
| | | Ubuntu 22.04 | Kernel 5.19 | | |
| | | RHEL 7 | Kernel 3.10.0-123 ~ 3.10.0-1160 | | |
| | | RHEL 8 | Kernel 4.18.0-80 ~ 4.18.0-348 | | |
| NVIDIA MIG | NVIDIA Ampere architecture series<br>(A100, A800, H100) | CentOS 7 | Kernel 3.10.0-123 ~ 3.10.0-1160 | CentOS 7.9; Kernel 3.10.0-1160 | [Enable MIG](./nvidia/mig/create_mig.md) |
| | | CentOS 8 | Kernel 4.18.0-80 ~ 4.18.0-348 | | |
| | | Ubuntu 20.04 | Kernel 5.4 | | |
| | | Ubuntu 22.04 | Kernel 5.19 | | |
| | | RHEL 7 | Kernel 3.10.0-123 ~ 3.10.0-1160 | | |
| | | RHEL 8 | Kernel 4.18.0-80 ~ 4.18.0-348 | | |

## Ascend NPU

| Type | Supported Models | Compatible OS | Compatible Kernels | Recommended OS & Kernel | Installation Guide |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Ascend 310 | 310 | Ubuntu 20.04 | Kernel 5.4.0-26 and later | Ubuntu 22.04; Kernel 5.15.0-60 (x86_64)<br>openEuler 22.03 LTS; Kernel 5.10.0-60.18.0.50 (aarch64) | [Ascend NPU component installation](./ascend/ascend_driver_install.md) |
| | | Ubuntu 22.04 | Kernel 5.15.0-60 | | |
| | | CentOS 7.6 | Kernel 3.10.0-957 | | |
| | | CentOS 8.2 | Kernel 4.18.0-193 | | |
| | | Kylin V10 SP1 | Kernel 4.19.90-17 | | |
| | | Kylin V10 SP2 | Kernel 4.19.90-24.4 | | |
| | | Kylin V10 SP3 | Kernel 4.19.90-52.22 | | |
| | | openEuler 20.03 LTS | Kernel 4.19.90-2003 | | |
| | | openEuler 22.03 LTS | Kernel 5.10.0-60.18.0.50 | | |
| Ascend 310P | 310P | Ubuntu 20.04 | Kernel 5.4.0-26 and later | Ubuntu 22.04; Kernel 5.15.0-60 (x86_64)<br>openEuler 22.03 LTS; Kernel 5.10.0-60.18.0.50 (aarch64) | [Ascend NPU component installation](./ascend/ascend_driver_install.md) |
| | | Ubuntu 22.04 | Kernel 5.15.0-60 | | |
| | | CentOS 7.6 | Kernel 3.10.0-957 | | |
| | | CentOS 8.2 | Kernel 4.18.0-193 | | |
| | | Kylin V10 SP1 | Kernel 4.19.90-17 | | |
| | | Kylin V10 SP2 | Kernel 4.19.90-24.4 | | |
| | | Kylin V10 SP3 | Kernel 4.19.90-52.22 | | |
| | | openEuler 20.03 LTS | Kernel 4.19.90-2003 | | |
| | | openEuler 22.03 LTS | Kernel 5.10.0-60.18.0.50 | | |
| Ascend 310P VIR | 310P virtualized instances<br>(vir01, vir02, vir04<br>vir04_3c, vir04_4c_dvpp, and other templates) | Same as Ascend 310P | Same as Ascend 310P | Same as Ascend 310P | [Enable Ascend virtualization](./ascend/vnpu.md) |
| Ascend 310P VNPU | vNPUs split from 310P | Same as Ascend 310P | Same as Ascend 310P | Same as Ascend 310P | [Enable Ascend virtualization](./ascend/vnpu.md) |
| Ascend 910 | 910, 910A, 910B<br>910B2/B3/B4/B4-1 | Ubuntu 20.04 | Kernel 5.4.0-26 and later | Ubuntu 22.04; Kernel 5.15.0-60 (x86_64)<br>openEuler 22.03 LTS; Kernel 5.10.0-60.18.0.50 (aarch64) | [Ascend NPU component installation](./ascend/ascend_driver_install.md) |
| | | Ubuntu 22.04 | Kernel 5.15.0-60 | | |
| | | CentOS 7.6 | Kernel 3.10.0-957 | | |
| | | CentOS 8.2 | Kernel 4.18.0-193 | | |
| | | Kylin V10 SP1 | Kernel 4.19.90-17 | | |
| | | Kylin V10 SP2 | Kernel 4.19.90-24.4 | | |
| | | Kylin V10 SP3 | Kernel 4.19.90-52.22 | | |
| | | openEuler 20.03 LTS | Kernel 4.19.90-2003 | | |
| | | openEuler 22.03 LTS | Kernel 5.10.0-60.18.0.50 | | |
| Ascend 910 VIR | 910 virtualized instances<br>(vir02, vir04, vir08, vir16, and other templates) | Same as Ascend 910 | Same as Ascend 910 | Same as Ascend 910 | [Enable Ascend virtualization](./ascend/vnpu.md) |
| Ascend 910A VNPU | vNPUs split from 910A (30/32 AI cores) | Same as Ascend 910 | Same as Ascend 910 | Same as Ascend 910 | [Enable Ascend virtualization](./ascend/vnpu.md) |
| Ascend 910B2 VNPU | vNPUs split from 910B2 (24 AI cores) | Same as Ascend 910 | Same as Ascend 910 | Same as Ascend 910 | [Enable Ascend virtualization](./ascend/vnpu.md) |
| Ascend 910B3 VNPU | vNPUs split from 910B3 (20 AI cores) | Same as Ascend 910 | Same as Ascend 910 | Same as Ascend 910 | [Enable Ascend virtualization](./ascend/vnpu.md) |
| Ascend 910B4 VNPU | vNPUs split from 910B4 (20 AI cores) | Same as Ascend 910 | Same as Ascend 910 | Same as Ascend 910 | [Enable Ascend virtualization](./ascend/vnpu.md) |
| Ascend 910B4-1 VNPU | vNPUs split from 910B4-1 | Same as Ascend 910 | Same as Ascend 910 | Same as Ascend 910 | [Enable Ascend virtualization](./ascend/vnpu.md) |
| Ascend 910C | 910C (Atlas A3 series) | Ubuntu 22.04 | Kernel 5.15.0 | openEuler 22.03 LTS; Kernel 5.10.0-60.18.0.50 (aarch64)<br>Ubuntu 22.04; Kernel 5.15.0 (aarch64) | [Ascend NPU component installation](./ascend/ascend_driver_install.md) |
| | | openEuler 22.03 LTS | Kernel 5.10.0-60.18.0.50 | | |
| | | Kylin V10 SP3 | Kernel 4.19.90-52.22 | | |
| Ascend 910C VNPU | vNPUs split from 910C<br>(supported since [Container Management v0.51.0](../../intro/release-notes.md#v0510)) | Same as Ascend 910C | Same as Ascend 910C | Same as Ascend 910C | [Enable Ascend virtualization](./ascend/vnpu.md) |
| Ascend NPU | 950DT (supported since Container Management v0.52.0) | openEuler 24.03 LTS SP4 (aarch64) | See the [Ascend compatibility assistant](https://www.hiascend.com/hardware/compatibility) | openEuler 24.03 LTS SP4 (aarch64); for the kernel version, see the [Ascend compatibility assistant](https://www.hiascend.com/hardware/compatibility) | [Ascend NPU component installation](./ascend/ascend_driver_install.md); for supported OSes, see the [openEuler AI Computing Zone compatibility list](https://www.openeuler.org/en/compatibility/ai) |

## Iluvatar GPU

| Type | Supported Models | Compatible OS | Compatible Kernels | Recommended OS & Kernel | Installation Guide |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Iluvatar | BI-V100 (Tiangui 100)<br>BI-V150 (Tiangui 150)<br>MR-V100 (Zhikai 100)<br>MR-V50 (Zhikai 50) | CentOS 7 | Kernel 3.10.0-957.el7.x86_64 ~ 3.10.0-1160.42.2.el7.x86_64 | CentOS 7.9; Kernel 3.10.0-1160 | [Use Iluvatar GPUs in applications](./Iluvatar_usage.md) |
| | | CentOS 8 | Kernel 4.18.0-80.el8.x86_64 ~ 4.18.0-305.19.1.el8_4.x86_64 | | |
| | | Ubuntu 20.04 | Kernel 4.15.0-20-generic ~ 4.15.0-160-generic<br>Kernel 5.4.0-26-generic ~ 5.4.0-89-generic<br>Kernel 5.8.0-23-generic ~ 5.8.0-63-generic | | |
| | | Ubuntu 21.04 | Same as Ubuntu 20.04 | | |
| | | openEuler 22.03 LTS | Kernel 5.1 ~ 5.10 | | |
| Iluvatar VGPU MR V100 | MR-V100 (Zhikai 100) | Same as Iluvatar | Same as Iluvatar | Same as Iluvatar | [Use Iluvatar GPUs in applications](./Iluvatar_usage.md) |
| Iluvatar VGPU MR V50 | MR-V50 (Zhikai 50) | Same as Iluvatar | Same as Iluvatar | Same as Iluvatar | [Use Iluvatar GPUs in applications](./Iluvatar_usage.md) |
| Iluvatar VGPU BI V100 | BI-V100 (Tiangui 100) | Same as Iluvatar | Same as Iluvatar | Same as Iluvatar | [Use Iluvatar GPUs in applications](./Iluvatar_usage.md) |
| Iluvatar VGPU BI V150 | BI-V150 (Tiangui 150) | Same as Iluvatar | Same as Iluvatar | Same as Iluvatar | [Use Iluvatar GPUs in applications](./Iluvatar_usage.md) |

## Metax GPU

| Type | Supported Models | Compatible OS | Compatible Kernels | Recommended OS & Kernel | Installation Guide |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Metax GPU | Xiyun C500 series<br>(C500, C500X, C550)<br>C280, C290; Xisi N260 | Ubuntu 18.04 | Kernel 5.4.0-42-generic<br>Kernel 5.4.0-131-generic<br>Kernel 5.4.0-148-generic | Ubuntu 22.04; Kernel 5.15.0-72-generic | [Metax GPU component installation and usage](./metax/online-metax.md) |
| | | Ubuntu 20.04 | Kernel 5.4.0-26-generic<br>Kernel 5.4.0-42-generic<br>Kernel 5.4.0-144-generic<br>Kernel 5.4.0-176-generic<br>Kernel 5.15.0-58-generic | | |
| | | Ubuntu 22.04 | Kernel 5.15.0-25/72/78/88/100/112/119-generic<br>Kernel 5.19.0-46-generic | | |
| | | Ubuntu 24.04 | Kernel 6.14.0-27-generic | | |
| | | CentOS 7 | Kernel 4.19.0-1.el7.elrepo.x86_64(drivers can only be loaded inside containers) | | |
| | | CentOS 8 | Kernel 4.18.0-240.el8.x86_64 | | |
| | | RHEL 8.3, 8.6 | Kernel 4.18.0-240.el8.x86_64<br>Kernel 4.18.0-372.9.1.el8 | | |
| | | Kylin V10 SP2 | Kernel 4.19.90-24.4.v2101.ky10.x86_64 | | |
| | | BCLinux R8 U2 | Kernel 4.19.0-240.23.11.el8_2.bclinux.x86_64 | | |
| | | ALinux 3 | Kernel 5.10.134-13.1.al8.x86_64 | | |
| | | CTyunOS 23.01 | Kernel 5.10.0-136.12.0.86.ctl3.x86_64 | | |
| | | RockyOS 9.2 | Kernel 5.14.0-284.11.1.el9_2.x86_64 | | |
| | | KeyarchOS 5.8 | Kernel 4.18.0-477.27.1.3.kos5.x86_64 | | |
| | | TencentOS 3.1 | Kernel 5.4.119-19.0009.54<br>Kernel 5.4.119-19.0009.44 | | |
| | | OpenCloudOS 8, 9 | Kernel 5.4.241-30.0017.19.oc8<br>Kernel 6.6.104-41.oc9 | | |
| | | Kylin V10 (aarch64) | Kernel 5.15.0-1.10.6.v2307.ky10h.aarch64 | | |

## Enflame GPU

| Type | Supported Models | Compatible OS | Compatible Kernels | Recommended OS & Kernel | Installation Guide |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Enflame GPU | CloudFlame S60 | Ubuntu 20.04 | Kernel 5.4<br>Kernel 5.11<br>Kernel 5.13<br>Kernel 5.15 | Ubuntu 22.04; Kernel 5.15 | [See TopsRider installation overview](https://support.enflame-tech.com/onlinedoc_dev_3.7/2-install/sw_install/content/source/topsinstaller.html) |
| | | Ubuntu 22.04 | Kernel 5.15 | | |
| | | Ubuntu 24.04 | Kernel 6.8(only drivers are adapted on the host) | | |
| | | TencentOS 3, TencentOS 4 | Kernel 5.4<br>Kernel 6.6.30<br>Kernel 6.6.80-29 | | |
| | | Kylin V10, UOS 20 Server | Kernel 4.19.0(only drivers are adapted on the host) | | |
| | | openEuler | Kernel 5.10.0(only drivers are adapted on the host) | | |
| | | Anolis OS 8.2, 8.6 | Kernel 4.18.0(only drivers are adapted on the host)<br>Kernel 4.19.90(only drivers are adapted on the host) | | |
| | | Ubuntu 22.04 (aarch64) | Kernel 5.15.0 | | |
| | | Kylin V10 (aarch64) | Kernel 4.19.90(only drivers are adapted on the host) | | |
| | CloudFlame T series (T20, T21) | Ubuntu 18.04 | Kernel 4.15.0, 5.4 | Ubuntu 20.04; Kernel 5.4 | [See TopsRider 3.0.10.1 release notes](https://www.enflame-tech.com/news/324) |
| | | Ubuntu 20.04 | Kernel 5.4, 5.11, 5.13, 5.15 | | |
| | | Ubuntu 22.04 | Kernel 5.15 | | |
| | | CentOS 7.9 | Kernel 3.10 | | |
| | | Kylin V10 | Kernel 4.19.0 | | |
| | | UOS 20 Server | Kernel 4.19.0 | | |
| | | openEuler | Kernel 5.10.0 | | |
| | | Anolis OS 8.2 | Kernel 4.18.0 | | |
| | | Anolis OS 8.6 | Kernel 4.19.90 | | |
| | CloudFlame I series (i20) | Ubuntu 18.04 | Kernel 4.15.0, 5.4 | Ubuntu 20.04; Kernel 5.4 | [See TopsRider 3.0.10.1 release notes](https://www.enflame-tech.com/news/324) |
| | | Ubuntu 20.04 | Kernel 5.4, 5.11, 5.13, 5.15 | | |
| | | Ubuntu 22.04 | Kernel 5.15 | | |
| | | CentOS 7.9 | Kernel 3.10 | | |
| | | Kylin V10 | Kernel 4.19.0 | | |
| | | UOS 20 Server | Kernel 4.19.0 | | |
| | | openEuler | Kernel 5.10.0 | | |
| | | Anolis OS 8.2 | Kernel 4.18.0 | | |
| | | Anolis OS 8.6 | Kernel 4.19.90 | | |

## Birentech GPU

| Type | Supported Models | Compatible OS | Compatible Kernels | Recommended OS & Kernel | Installation Guide |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Birentech GPU | Biren 110E | Ubuntu 22.04.4 LTS | Kernel 5.15.0-97-generic | Ubuntu 22.04.4 LTS; Kernel 5.15.0-97-generic | See [Biren developer community documentation](https://developers.birentech.com/doc) (BIRENSUPA Driver installation guide) |
| | | Ubuntu 20.04.1 LTS | Kernel 5.4.0-139-generic | | |
| | | openEuler 22.03 LTS | Kernel 5.10.0-60.18.0.50.oe2203.x86_64 | | |
| | | BCLinux for Euler 21.10 LTS | Kernel 4.19.90-2107.6.0.0100.oe1.bclinux.x86_64 | | |
| | Biren 106M | Same as Biren 110E | Same as Biren 110E | Same as Biren 110E | Same as above |
| | Biren 106B, 106C | Same as Biren 110E | Same as Biren 110E | Same as Biren 110E | Same as above |

## Cambricon (MLU)

| Type | Supported Models | Compatible OS | Compatible Kernels | Recommended OS & Kernel | Installation Guide |
| :-- | :-- | :-- | :-- | :-- | :-- |
| MLU | MLU270, MLU370, MLU590 | CentOS 7.4, 7.6 | Kernel 3.10.0-693<br>Kernel 3.10.0-957 | Ubuntu 20.04; Kernel 5.4.0-80 | [Use Cambricon GPUs](./mlu/use-mlu.md) |
| | | Ubuntu 16.04, 18.04, 20.04 | Kernel 4.4.0-112<br>Kernel 4.15.0-32<br>Kernel 5.4.0-80 | | |
| | | Debian 10.11 | Kernel 4.19.0-18 | | |
| | | Kylin V10, UOS, Rocky Linux, openEuler, Anolis OS, CTyunOS, BCLinux, Linx | Use the kernels supported by the official linux-driver 5.10.22 driver package | | |
| MLU Share | MLU270, MLU370, MLU590<br>(full-card sharing) | Same as above | Same as MLU | Same as MLU | [Use Cambricon GPUs](./mlu/use-mlu.md) |
| MLU VGPU | MLU270, MLU370, MLU590<br>(Dynamic SMLU virtualization partitioning) | Same MLU OS list, but use the compatibility list for Driver >= 5.10.27 | Dynamic SMLU requires Driver >= 5.10.27 and CNDev >= 3.9.0 (see [Cambricon Device Plugin prerequisites](https://pkg.go.dev/github.com/Cambricon/cambricon-k8s-device-plugin/device-plugin)) | Same as MLU, but Driver >= 5.10.27 | [Use Cambricon GPUs](./mlu/use-mlu.md) |

## Alibaba vPPU

| Type | Supported Models | Compatible OS | Compatible Kernels | Recommended OS & Kernel | Installation Guide |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Alibaba vPPU | PPU 810E, M890<br>M890P, M890L | Ubuntu 18.04 | Kernel 4.15 | Ubuntu 22.04; Kernel 5.15 | See [Alibaba Cloud PPU SDK release notes](https://help.aliyun.com/document_detail/2879820.html) |
| | | Ubuntu 20.04 | Kernel 5.4 | | |
| | | Ubuntu 22.04 | Kernel 5.15 | | |
| | | Ubuntu 24.04 | Kernel 6.8 | | |

## Hygon DCU

| Type | Supported Models | Compatible OS | Compatible Kernels | Recommended OS & Kernel | Installation Guide |
| :-- | :-- | :-- | :-- | :-- | :-- |
| hygon-gpu | Z100, Z100L, K100, K100-AI<br>BW100, BW150, BW1000, BW1100 | CentOS 7.6 | Kernel 3.10.0-957.el7.x86_64 | Ubuntu 20.04.1; Kernel 5.4.0-42-generic | See [Guanghe developer community driver installation guide](https://developer.sourcefind.cn/developer-channel) |
| | | CentOS 8.5 | Kernel 4.18.0-348.el8.x86_64 | | |
| | | Ubuntu 20.04.1 | Kernel 5.4.0-42-generic | | |
| | | Ubuntu 22.04 | Kernel 5.15.0-43-generic | | |
| | | Kylin V10 SP2 | Kernel 4.19.90-24.4.v2101.ky10.x86_64 | | |
| | | UOS 20 1021e | Kernel 4.19.90-2109.1.0.0108.up2.uel20.x86_64 | | |
| | | openEuler 22.03 | Kernel 5.10.0-60.18.0.50.oe2203.x86_64 | | |
| | | OpenCloudOS 9 | Kernel 6.6 | | |
| hygon-vdcu | DCU models supporting SR-IOV virtualization<br>(Z100, K100, K100-AI and others) | Same as above | Same as hygon-gpu | Same as hygon-gpu | See [Guanghe developer community driver installation guide](https://developer.sourcefind.cn/developer-channel) |

## Vastai GPU

| Type | Supported Models | Compatible OS | Compatible Kernels | Recommended OS & Kernel | Installation Guide |
| :-- | :-- | :-- | :-- | :-- | :-- |
| vasta-gpu | VA10, VA10L, VA1L, VA16, VA1A | Ubuntu 22.04 | See [Vastai driver installation guide](https://developer.vastaitech.com/home) | Ubuntu 22.04 (x86_64); See the [Vastai driver installation guide](https://developer.vastaitech.com/home) for the kernel version | See [Vastai developer center drivers](https://developer.vastaitech.com/home) and [VastStream documentation](https://www.vastaitech.com/software/vaststream) |
| | | Kylin, UOS, Anolis OS, openEuler | | | |

!!! note "Note"

    To view supported GPU types in the UI, go to __Container Management__, click the target cluster, and navigate to __Operations and Maintenance__ -> __Cluster Settings__ -> __Addons__. Click __Supported GPUs__ to view the GPU types supported by the system.

    ![View GPU types supported by the system](./images/supported-gpu-types-ui.png)
