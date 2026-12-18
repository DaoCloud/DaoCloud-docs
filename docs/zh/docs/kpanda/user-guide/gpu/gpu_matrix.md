---
hide:
  - toc
---

<style>
/* 固定本页表格列宽，避免“支持的型号”列被长内容撑宽 */
.gpu-matrix {
  margin: 1em 0;
  overflow-x: auto;
}

.gpu-matrix table {
  min-width: 56rem;
  table-layout: fixed;
  width: 100%;
}

.gpu-matrix th:nth-child(1),
.gpu-matrix td:nth-child(1) {
  width: 12%;
}

.gpu-matrix th:nth-child(2),
.gpu-matrix td:nth-child(2) {
  width: 22%;
}

.gpu-matrix th:nth-child(3),
.gpu-matrix td:nth-child(3) {
  width: 13%;
}

.gpu-matrix th:nth-child(4),
.gpu-matrix td:nth-child(4) {
  width: 23%;
}

.gpu-matrix th:nth-child(5),
.gpu-matrix td:nth-child(5) {
  width: 14%;
}

.gpu-matrix th:nth-child(6),
.gpu-matrix td:nth-child(6) {
  width: 16%;
}

.gpu-matrix th,
.gpu-matrix td {
  overflow-wrap: anywhere;
}
</style>

# GPU 支持矩阵

本页说明 DaoCloud 产品支持的 GPU 及操作系统适配矩阵。

> 表中的 OS 与内核版本取自各厂商官方驱动安装指南及兼容性列表；未列出的组合请参阅对应厂商最新文档。

## NVIDIA GPU

<div class="gpu-matrix" markdown>

| 类型 | 支持的型号 | 适配 OS | 适配内核 | 推荐 OS 及内核 | 安装文档 |
| :-- | :-- | :-- | :-- | :-- | :-- |
| NVIDIA GPU | NVIDIA Fermi（2.1）架构、GeForce 400 系列、Quadro 4000 系列、Tesla 20 系列、Ampere 架构系列（A100、A800、H100） | CentOS 7 | Kernel 3.10.0-123 ~ 3.10.0-1160 | CentOS 7.9；Kernel 3.10.0-1160 | [GPU Operator 离线安装](./nvidia/install_nvidia_driver_of_operator.md) |
| | | CentOS 8 | Kernel 4.18.0-80 ~ 4.18.0-348 | | |
| | | Ubuntu 20.04 | Kernel 5.4 | | |
| | | Ubuntu 22.04 | Kernel 5.19 | | |
| | | RHEL 7 | Kernel 3.10.0-123 ~ 3.10.0-1160 | | |
| | | RHEL 8 | Kernel 4.18.0-80 ~ 4.18.0-348 | | |
| NVIDIA vGPU | NVIDIA 全部型号（参阅[商业版 HAMi NVIDIA vGPU Addon](./nvidia/vgpu/busi-hami.md)） | CentOS 7 | Kernel 3.10.0-123 ~ 3.10.0-1160 | CentOS 7.9；Kernel 3.10.0-1160 | [安装商业版 HAMi NVIDIA vGPU Addon](./nvidia/vgpu/busi-hami.md) |
| | | CentOS 8 | Kernel 4.18.0-80 ~ 4.18.0-348 | | |
| | | Ubuntu 20.04 | Kernel 5.4 | | |
| | | Ubuntu 22.04 | Kernel 5.19 | | |
| | | RHEL 7 | Kernel 3.10.0-123 ~ 3.10.0-1160 | | |
| | | RHEL 8 | Kernel 4.18.0-80 ~ 4.18.0-348 | | |
| NVIDIA MIG | NVIDIA Ampere 架构系列（A100、A800、H100） | CentOS 7 | Kernel 3.10.0-123 ~ 3.10.0-1160 | CentOS 7.9；Kernel 3.10.0-1160 | [开启 MIG 功能](./nvidia/mig/create_mig.md) |
| | | CentOS 8 | Kernel 4.18.0-80 ~ 4.18.0-348 | | |
| | | Ubuntu 20.04 | Kernel 5.4 | | |
| | | Ubuntu 22.04 | Kernel 5.19 | | |
| | | RHEL 7 | Kernel 3.10.0-123 ~ 3.10.0-1160 | | |
| | | RHEL 8 | Kernel 4.18.0-80 ~ 4.18.0-348 | | |

</div>

## 昇腾（Ascend）NPU

<div class="gpu-matrix" markdown>

| 类型 | 支持的型号 | 适配 OS | 适配内核 | 推荐 OS 及内核 | 安装文档 |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Ascend 310 | 310 | Ubuntu 20.04 | Kernel 5.4.0-26 及以上 | Ubuntu 22.04；Kernel 5.15.0-60（x86_64）<br>openEuler 22.03 LTS；Kernel 5.10.0-60.18.0.50（aarch64） | [昇腾 NPU 组件安装](./ascend/ascend_driver_install.md) |
| | | Ubuntu 22.04 | Kernel 5.15.0-60 | | |
| | | CentOS 7.6 | Kernel 3.10.0-957 | | |
| | | CentOS 8.2 | Kernel 4.18.0-193 | | |
| | | Kylin V10 SP1 | Kernel 4.19.90-17 | | |
| | | Kylin V10 SP2 | Kernel 4.19.90-24.4 | | |
| | | Kylin V10 SP3 | Kernel 4.19.90-52.22 | | |
| | | openEuler 20.03 LTS | Kernel 4.19.90-2003 | | |
| | | openEuler 22.03 LTS | Kernel 5.10.0-60.18.0.50 | | |
| Ascend 310P | 310P | Ubuntu 20.04 | Kernel 5.4.0-26 及以上 | Ubuntu 22.04；Kernel 5.15.0-60（x86_64）<br>openEuler 22.03 LTS；Kernel 5.10.0-60.18.0.50（aarch64） | [昇腾 NPU 组件安装](./ascend/ascend_driver_install.md) |
| | | Ubuntu 22.04 | Kernel 5.15.0-60 | | |
| | | CentOS 7.6 | Kernel 3.10.0-957 | | |
| | | CentOS 8.2 | Kernel 4.18.0-193 | | |
| | | Kylin V10 SP1 | Kernel 4.19.90-17 | | |
| | | Kylin V10 SP2 | Kernel 4.19.90-24.4 | | |
| | | Kylin V10 SP3 | Kernel 4.19.90-52.22 | | |
| | | openEuler 20.03 LTS | Kernel 4.19.90-2003 | | |
| | | openEuler 22.03 LTS | Kernel 5.10.0-60.18.0.50 | | |
| Ascend 310P VIR | 310P 虚拟化实例（vir01、vir02、vir04、vir04_3c、vir04_4c_dvpp 等模板） | 同 Ascend 310P | 同 Ascend 310P | 同 Ascend 310P | [启用昇腾虚拟化](./ascend/vnpu.md) |
| Ascend 310P VNPU | 由 310P 切分出的 vNPU | 同 Ascend 310P | 同 Ascend 310P | 同 Ascend 310P | [启用昇腾虚拟化](./ascend/vnpu.md) |
| Ascend 910 | 910、910A、910B、910B2/B3/B4/B4-1 | Ubuntu 20.04 | Kernel 5.4.0-26 及以上 | Ubuntu 22.04；Kernel 5.15.0-60（x86_64）<br>openEuler 22.03 LTS；Kernel 5.10.0-60.18.0.50（aarch64） | [昇腾 NPU 组件安装](./ascend/ascend_driver_install.md) |
| | | Ubuntu 22.04 | Kernel 5.15.0-60 | | |
| | | CentOS 7.6 | Kernel 3.10.0-957 | | |
| | | CentOS 8.2 | Kernel 4.18.0-193 | | |
| | | Kylin V10 SP1 | Kernel 4.19.90-17 | | |
| | | Kylin V10 SP2 | Kernel 4.19.90-24.4 | | |
| | | Kylin V10 SP3 | Kernel 4.19.90-52.22 | | |
| | | openEuler 20.03 LTS | Kernel 4.19.90-2003 | | |
| | | openEuler 22.03 LTS | Kernel 5.10.0-60.18.0.50 | | |
| Ascend 910 VIR | 910 虚拟化实例（vir02、vir04、vir08、vir16 等模板） | 同 Ascend 910 | 同 Ascend 910 | 同 Ascend 910 | [启用昇腾虚拟化](./ascend/vnpu.md) |
| Ascend 910A VNPU | 910A（30/32 个 AI Core）切分出的 vNPU | 同 Ascend 910 | 同 Ascend 910 | 同 Ascend 910 | [启用昇腾虚拟化](./ascend/vnpu.md) |
| Ascend 910B2 VNPU | 910B2（24 个 AI Core）切分出的 vNPU | 同 Ascend 910 | 同 Ascend 910 | 同 Ascend 910 | [启用昇腾虚拟化](./ascend/vnpu.md) |
| Ascend 910B3 VNPU | 910B3（20 个 AI Core）切分出的 vNPU | 同 Ascend 910 | 同 Ascend 910 | 同 Ascend 910 | [启用昇腾虚拟化](./ascend/vnpu.md) |
| Ascend 910B4 VNPU | 910B4（20 个 AI Core）切分出的 vNPU | 同 Ascend 910 | 同 Ascend 910 | 同 Ascend 910 | [启用昇腾虚拟化](./ascend/vnpu.md) |
| Ascend 910B4-1 VNPU | 910B4-1 切分出的 vNPU | 同 Ascend 910 | 同 Ascend 910 | 同 Ascend 910 | [启用昇腾虚拟化](./ascend/vnpu.md) |
| Ascend 910C | 910C（Atlas A3 系列） | Ubuntu 22.04 | Kernel 5.15.0 | openEuler 22.03 LTS；Kernel 5.10.0-60.18.0.50（aarch64）<br>Ubuntu 22.04；Kernel 5.15.0（aarch64） | [昇腾 NPU 组件安装](./ascend/ascend_driver_install.md) |
| | | openEuler 22.03 LTS | Kernel 5.10.0-60.18.0.50 | | |
| | | Kylin V10 SP3 | Kernel 4.19.90-52.22 | | |
| Ascend 910C VNPU | 910C 切分出的 vNPU（容器管理 v0.51.0 起支持） | 同 Ascend 910C | 同 Ascend 910C | 同 Ascend 910C | [启用昇腾虚拟化](./ascend/vnpu.md)（参阅[容器管理 Release Notes](../../intro/release-notes.md#v0510)） |
| Ascend NPU | 310、310P、910、910B、910C（按节点标签识别具体型号） | 同对应型号行 | 同对应型号行 | 同对应型号行 | [昇腾 NPU 组件安装](./ascend/ascend_driver_install.md) |

</div>

## 天数智芯（Iluvatar）GPU

<div class="gpu-matrix" markdown>

| 类型 | 支持的型号 | 适配 OS | 适配内核 | 推荐 OS 及内核 | 安装文档 |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Iluvatar | BI-V100（天垓 100）、BI-V150（天垓 150）、MR-V100（智铠 100）、MR-V50（智铠 50） | CentOS 7 | Kernel 3.10.0-957.el7.x86_64 ~ 3.10.0-1160.42.2.el7.x86_64 | CentOS 7.9；Kernel 3.10.0-1160 | [App 使用天数智芯（Iluvatar）GPU](./Iluvatar_usage.md) |
| | | CentOS 8 | Kernel 4.18.0-80.el8.x86_64 ~ 4.18.0-305.19.1.el8_4.x86_64 | | |
| | | Ubuntu 20.04 | Kernel 4.15.0-20-generic ~ 4.15.0-160-generic<br>Kernel 5.4.0-26-generic ~ 5.4.0-89-generic<br>Kernel 5.8.0-23-generic ~ 5.8.0-63-generic | | |
| | | Ubuntu 21.04 | 同 Ubuntu 20.04 | | |
| | | openEuler 22.03 LTS | Kernel 5.1 ~ 5.10 | | |
| Iluvatar VGPU MR V100 | MR-V100（智铠 100） | 同 Iluvatar | 同 Iluvatar | 同 Iluvatar | [App 使用天数智芯（Iluvatar）GPU](./Iluvatar_usage.md) |
| Iluvatar VGPU MR V50 | MR-V50（智铠 50） | 同 Iluvatar | 同 Iluvatar | 同 Iluvatar | [App 使用天数智芯（Iluvatar）GPU](./Iluvatar_usage.md) |
| Iluvatar VGPU BI V100 | BI-V100（天垓 100） | 同 Iluvatar | 同 Iluvatar | 同 Iluvatar | [App 使用天数智芯（Iluvatar）GPU](./Iluvatar_usage.md) |
| Iluvatar VGPU BI V150 | BI-V150（天垓 150） | 同 Iluvatar | 同 Iluvatar | 同 Iluvatar | [App 使用天数智芯（Iluvatar）GPU](./Iluvatar_usage.md) |

</div>

## 沐曦（Metax）GPU

<div class="gpu-matrix" markdown>

| 类型 | 支持的型号 | 适配 OS | 适配内核 | 推荐 OS 及内核 | 安装文档 |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Metax GPU | 曦云 C500 系列（C500、C500X、C550）、C280、C290；曦思 N260 | Ubuntu 18.04 | Kernel 5.4.0-42-generic<br>Kernel 5.4.0-131-generic<br>Kernel 5.4.0-148-generic | Ubuntu 22.04；Kernel 5.15.0-72-generic | [沐曦 GPU 组件安装与使用](./metax/online-metax.md) |
| | | Ubuntu 20.04 | Kernel 5.4.0-26-generic<br>Kernel 5.4.0-42-generic<br>Kernel 5.4.0-144-generic<br>Kernel 5.4.0-176-generic<br>Kernel 5.15.0-58-generic | | |
| | | Ubuntu 22.04 | Kernel 5.15.0-25/72/78/88/100/112/119-generic<br>Kernel 5.19.0-46-generic | | |
| | | Ubuntu 24.04 | Kernel 6.14.0-27-generic | | |
| | | CentOS 7 | Kernel 4.19.0-1.el7.elrepo.x86_64（仅容器内加载驱动） | | |
| | | CentOS 8 | Kernel 4.18.0-240.el8.x86_64 | | |
| | | RHEL 8.3、8.6 | Kernel 4.18.0-240.el8.x86_64<br>Kernel 4.18.0-372.9.1.el8 | | |
| | | Kylin V10 SP2 | Kernel 4.19.90-24.4.v2101.ky10.x86_64 | | |
| | | BCLinux R8 U2 | Kernel 4.19.0-240.23.11.el8_2.bclinux.x86_64 | | |
| | | ALinux 3 | Kernel 5.10.134-13.1.al8.x86_64 | | |
| | | CTyunOS 23.01 | Kernel 5.10.0-136.12.0.86.ctl3.x86_64 | | |
| | | RockyOS 9.2 | Kernel 5.14.0-284.11.1.el9_2.x86_64 | | |
| | | KeyarchOS 5.8 | Kernel 4.18.0-477.27.1.3.kos5.x86_64 | | |
| | | TencentOS 3.1 | Kernel 5.4.119-19.0009.54<br>Kernel 5.4.119-19.0009.44 | | |
| | | OpenCloudOS 8、9 | Kernel 5.4.241-30.0017.19.oc8<br>Kernel 6.6.104-41.oc9 | | |
| | | Kylin V10（aarch64） | Kernel 5.15.0-1.10.6.v2307.ky10h.aarch64 | | |

</div>

## 燧原（Enflame）GPU

<div class="gpu-matrix" markdown>

| 类型 | 支持的型号 | 适配 OS | 适配内核 | 推荐 OS 及内核 | 安装文档 |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Enflame GPU | 云燧 S60 | Ubuntu 20.04 | Kernel 5.4<br>Kernel 5.11<br>Kernel 5.13<br>Kernel 5.15 | Ubuntu 22.04；Kernel 5.15 | 参阅 [TopsRider 安装综述](https://support.enflame-tech.com/onlinedoc_dev_3.7/2-install/sw_install/content/source/topsinstaller.html) |
| | | Ubuntu 22.04 | Kernel 5.15 | | |
| | | Ubuntu 24.04 | Kernel 6.8（仅驱动在 Host 上适配） | | |
| | | TencentOS 3、TencentOS 4 | Kernel 5.4<br>Kernel 6.6.30<br>Kernel 6.6.80-29 | | |
| | | Kylin V10、UOS 20 Server | Kernel 4.19.0（仅驱动在 Host 上适配） | | |
| | | openEuler | Kernel 5.10.0（仅驱动在 Host 上适配） | | |
| | | Anolis OS 8.2、8.6 | Kernel 4.18.0（仅驱动在 Host 上适配）<br>Kernel 4.19.90（仅驱动在 Host 上适配） | | |
| | | Ubuntu 22.04（aarch64） | Kernel 5.15.0 | | |
| | | Kylin V10（aarch64） | Kernel 4.19.90（仅驱动在 Host 上适配） | | |
| | 云燧 T 系列（T20、T21） | Ubuntu 18.04 | Kernel 4.15.0、5.4 | Ubuntu 20.04；Kernel 5.4 | 参阅 [TopsRider 3.0.10.1 发布说明](https://www.enflame-tech.com/news/324) |
| | | Ubuntu 20.04 | Kernel 5.4、5.11、5.13、5.15 | | |
| | | Ubuntu 22.04 | Kernel 5.15 | | |
| | | CentOS 7.9 | Kernel 3.10 | | |
| | | Kylin V10 | Kernel 4.19.0 | | |
| | | UOS 20 Server | Kernel 4.19.0 | | |
| | | openEuler | Kernel 5.10.0 | | |
| | | Anolis OS 8.2 | Kernel 4.18.0 | | |
| | | Anolis OS 8.6 | Kernel 4.19.90 | | |
| | 云燧 I 系列（i20） | Ubuntu 18.04 | Kernel 4.15.0、5.4 | Ubuntu 20.04；Kernel 5.4 | 参阅 [TopsRider 3.0.10.1 发布说明](https://www.enflame-tech.com/news/324) |
| | | Ubuntu 20.04 | Kernel 5.4、5.11、5.13、5.15 | | |
| | | Ubuntu 22.04 | Kernel 5.15 | | |
| | | CentOS 7.9 | Kernel 3.10 | | |
| | | Kylin V10 | Kernel 4.19.0 | | |
| | | UOS 20 Server | Kernel 4.19.0 | | |
| | | openEuler | Kernel 5.10.0 | | |
| | | Anolis OS 8.2 | Kernel 4.18.0 | | |
| | | Anolis OS 8.6 | Kernel 4.19.90 | | |

</div>

## 壁仞（Birentech）GPU

<div class="gpu-matrix" markdown>

| 类型 | 支持的型号 | 适配 OS | 适配内核 | 推荐 OS 及内核 | 安装文档 |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Birentech GPU | Biren 110E | Ubuntu 22.04.4 LTS | Kernel 5.15.0-97-generic | Ubuntu 22.04.4 LTS；Kernel 5.15.0-97-generic | 参阅[壁仞开发者社区文档中心](https://developers.birentech.com/doc)（BIRENSUPA Driver 安装指南） |
| | | Ubuntu 20.04.1 LTS | Kernel 5.4.0-139-generic | | |
| | | openEuler 22.03 LTS | Kernel 5.10.0-60.18.0.50.oe2203.x86_64 | | |
| | | BCLinux for Euler 21.10 LTS | Kernel 4.19.90-2107.6.0.0100.oe1.bclinux.x86_64 | | |
| | Biren 106M | 同 Biren 110E | 同 Biren 110E | 同 Biren 110E | 同上 |
| | Biren 106B、106C | 同 Biren 110E | 同 Biren 110E | 同 Biren 110E | 同上 |

</div>

## 寒武纪（MLU）

<div class="gpu-matrix" markdown>

| 类型 | 支持的型号 | 适配 OS | 适配内核 | 推荐 OS 及内核 | 安装文档 |
| :-- | :-- | :-- | :-- | :-- | :-- |
| MLU | MLU270、MLU370、MLU590 | CentOS 7.4、7.6 | Kernel 3.10.0-693<br>Kernel 3.10.0-957 | Ubuntu 20.04；Kernel 5.4.0-80 | [使用寒武纪 GPU](./mlu/use-mlu.md) |
| | | Ubuntu 16.04、18.04、20.04 | Kernel 4.4.0-112<br>Kernel 4.15.0-32<br>Kernel 5.4.0-80 | | |
| | | Debian 10.11 | Kernel 4.19.0-18 | | |
| | | Kylin V10、UOS、Rocky Linux、openEuler、Anolis OS、CTyunOS、BCLinux、Linx | 使用官方 linux-driver 5.10.22 驱动包对应内核 | | |
| MLU Share | MLU270、MLU370、MLU590（整卡共享） | 同上 | 同 MLU | 同 MLU | [使用寒武纪 GPU](./mlu/use-mlu.md) |
| MLU VGPU | MLU270、MLU370、MLU590（虚拟化切分） | 同上 | 同 MLU | 同 MLU | [使用寒武纪 GPU](./mlu/use-mlu.md) |

</div>

## 阿里巴巴（Alibaba）vPPU

<div class="gpu-matrix" markdown>

| 类型 | 支持的型号 | 适配 OS | 适配内核 | 推荐 OS 及内核 | 安装文档 |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Alibaba vPPU | PPU 810E、M890、M890P、M890L | Ubuntu 18.04 | Kernel 4.15 | Ubuntu 22.04；Kernel 5.15 | 参阅[阿里云 PPU SDK Release Note](https://help.aliyun.com/document_detail/2879820.html) |
| | | Ubuntu 20.04 | Kernel 5.4 | | |
| | | Ubuntu 22.04 | Kernel 5.15 | | |
| | | Ubuntu 24.04 | Kernel 6.8 | | |

</div>

## 海光（Hygon）DCU

<div class="gpu-matrix" markdown>

| 类型 | 支持的型号 | 适配 OS | 适配内核 | 推荐 OS 及内核 | 安装文档 |
| :-- | :-- | :-- | :-- | :-- | :-- |
| hygon-gpu | Z100、Z100L、K100、K100-AI、BW100、BW150、BW1000、BW1100 | CentOS 7.6 | Kernel 3.10.0-957.el7.x86_64 | Ubuntu 20.04.1；Kernel 5.4.0-42-generic | 参阅[光合开发者社区驱动安装指南](https://developer.sourcefind.cn/developer-channel) |
| | | CentOS 8.5 | Kernel 4.18.0-348.el8.x86_64 | | |
| | | Ubuntu 20.04.1 | Kernel 5.4.0-42-generic | | |
| | | Ubuntu 22.04 | Kernel 5.15.0-43-generic | | |
| | | Kylin V10 SP2 | Kernel 4.19.90-24.4.v2101.ky10.x86_64 | | |
| | | UOS 20 1021e | Kernel 4.19.90-2109.1.0.0108.up2.uel20.x86_64 | | |
| | | openEuler 22.03 | Kernel 5.10.0-60.18.0.50.oe2203.x86_64 | | |
| | | OpenCloudOS 9 | Kernel 6.6 | | |
| hygon-vdcu | 支持 SR-IOV 虚拟化的 DCU 型号（Z100、K100、K100-AI 等） | 同上 | 同 hygon-gpu | 同 hygon-gpu | 参阅[光合开发者社区驱动安装指南](https://developer.sourcefind.cn/developer-channel) |

</div>

## 瀚博（Vastai）GPU

<div class="gpu-matrix" markdown>

| 类型 | 支持的型号 | 适配 OS | 适配内核 | 推荐 OS 及内核 | 安装文档 |
| :-- | :-- | :-- | :-- | :-- | :-- |
| vasta-gpu | VA10、VA10L、VA1L、VA16、VA1A | Ubuntu 22.04 | 参阅[瀚博驱动安装指南](https://developer.vastaitech.com/home) | Ubuntu 22.04（x86_64）；Kernel 版本参阅[瀚博驱动安装指南](https://developer.vastaitech.com/home) | 参阅[瀚博开发者中心驱动](https://developer.vastaitech.com/home)与 [VastStream 文档](https://www.vastaitech.com/software/vaststream) |
| | | Kylin、UOS、Anolis OS、openEuler | | | |

</div>

!!! note "说明"

    在 UI 上查看系统支持的 GPU 类型：进入 __容器管理__，点击目标集群，依次进入 __集群运维__ -> __集群设置__ -> __Addon 插件__，在 __系统支持的 GPU 类型__ 中查看。

    ![查看系统支持的 GPU 类型](./images/supported-gpu-types-ui.png)
