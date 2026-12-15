---
hide:
  - toc
---

# DaoCloud 开源项目

「DaoCloud 道客」坚持开源共建，从云原生基础设施到 AI 算力与推理，
项目覆盖 AI 模型与推理、GPU 与作业调度、编排与运行时、生命周期与交付、
网络与服务网格、存储与数据、可观测与运维、测试与镜像分发等领域。

下图展示了 DaoCloud 道客开源项目的整体布局与参与方式（资料统计日期 2026.11.03）：

![道客开源项目全景图](./images/opensource-portfolio.svg)

## DaoCloud 自主开源项目

<div class="grid cards" markdown>

-   :fontawesome-solid-tty:{ .lg .middle } __CloudTTY__ :simple-cncf: 已入选 CNCF Landscape

    ---

    迄今为止，社区首个开源的 Kubernetes 网页版控制台，非常好用 👍

    [:octicons-arrow-right-24: 了解更多](./cloudtty.md)

-   :simple-wikipedia:{ .lg .middle } __Clusterpedia__ :simple-cncf: 已入选 CNCF Sandbox

    ---

    Kubernetes 多集群资源一站式百科全书，已入选 CNCF 沙箱孵化，**中国移动** 等已部署至生产

    [:octicons-arrow-right-24: 了解更多](./clusterpedia.md)

-   :material-gate:{ .lg .middle } __egressgateway__

    ---

    为 Kubernetes 集群提供网络 Egress 功能的一种网关

    [:octicons-arrow-right-24: 了解更多](./egress-gw.md)

-   :material-storage-tank:{ .lg .middle } __HwameiStor__ :simple-cncf: 已入选 CNCF Sandbox

    ---

    高可用的本地存储方案，更快、更强、更可靠，已入选 CNCF 全景图和沙箱孵化

    [:octicons-arrow-right-24: 了解更多](./hwameistor.md)

-   :melon:{ .lg .middle } __HAMi__ :simple-cncf: **已入选 CNCF Incubating** 👏

    ---

    一站式管控、切分、使用国内外的异构 GPU

    [:octicons-arrow-right-24: 了解更多](./hami.md)

-   :material-doctor:{ .lg .middle } __kdoctor__

    ---

    通过压力注入的方式，实现对集群功能、性能的主动式巡检

    [:octicons-arrow-right-24: 了解更多](./kdoctor.md)

-   :simple-kubernetes:{ .lg .middle } __KLTS__

    ---

    对 k8s（最新版本 - 0.03）等 10 多个版本的持续维护

    [:octicons-arrow-right-24: 了解更多](./klts.md)

-   :material-tune:{ .lg .middle } __kube-node-tuning__

    ---

    kube-node-tuning 旨在通过 Kubernetes 调优内核

    [:octicons-arrow-right-24: 了解更多](./kube-node-tuning.md)

-   :peanuts:{ .lg .middle } __Kubean__ :simple-cncf: 已入选 CNCF Sandbox

    ---

    容器化集群的全生命周期管理工具，只要你有一个点火集群，就可以一生二，二生三，三生万物，成就无数集群。

    [:octicons-arrow-right-24: 了解更多](./kubean.md)

-   :material-forest:{ .lg .middle } __KWOK__ :simple-cncf: K8s-sigs 项目之一

    ---

    以最小资源模拟成千上万的 kubelet，已被 OpenAI、苹果、IBM、阿里云等用于测试环境

    [:octicons-arrow-right-24: 了解更多](./kwok.md)

-   :material-brain:{ .lg .middle } __MatrixHub__ :simple-cncf: 已入选 CNCF Sandbox

    ---

    企业级自托管 AI 模型仓库，Hugging Face 的私有化平替，为 vLLM、SGLang 和 Dynamo 加速模型分发

    [:octicons-arrow-right-24: 了解更多](./matrixhub.md)

-   :fontawesome-solid-bridge:{ .lg .middle } __Merbridge__ :simple-cncf: 已入选 CNCF Sandbox

    ---

    使用 eBPF 加速您的服务网格，就像利用虫洞在网络世界中穿梭，已入选 CNCF Sandbox

    [:octicons-arrow-right-24: 了解更多](./merbridge.md)

-   :material-debug-step-over:{ .lg .middle } __miragedebug__

    ---

    在本地远程调试 K8s 应用，实现完全真实环境的调试

    [:octicons-arrow-right-24: 了解更多](./miragedebug.md)

-   :material-tape-drive:{ .lg .middle } __Piraeus__ :simple-cncf: 已入选 CNCF Sandbox

    ---

    一个适用于 Kubernetes 的高性能、高可用、简单、安全且与云无关的存储解决方案

    [:octicons-arrow-right-24: 了解更多](./piraeus.md)

-   :spider:{ .lg .middle } __Spiderpool__  :simple-cncf: 已入选 CNCF Sandbox

    ---

    云原生网络 Underlay 和 RDMA 网络方案，已入选 CNCF Sandbox

    [:octicons-arrow-right-24: 了解更多](./spiderpool.md)

- :material-lan:{ .lg .middle } __Unifabric__

    ---

    面向 AI 高速网络的云原生可观测性平台：拓扑发现、RDMA/NVLink 流量归因、网络健康检查

    [:octicons-arrow-right-24: 了解更多](./unifabric.md)

-   :speedboat:{ .lg .middle } __公开镜像加速__

    ---

    很多镜像都在国外，比如 gcr。国内下载很慢，需要加速。

    [:octicons-arrow-right-24: 了解更多](./mirror.md)

-   :simple-iconify:{ .lg .middle } __DaoCloud 开源图标库__

    ---

    收集了 DaoCloud 公司内部常用的一些开源图标。

    [:octicons-arrow-right-24: 了解更多](./icons/index.md)

</div>

*[DCE]: DaoCloud Enterprise 云原生操作系统的简称，新一代 AI 智算平台
*[Sandbox]: CNCF 为初创的云原生项目提供的沙箱式孵化平台
*[Landscape]: CNCF 全景图是一个展示云原生技术生态系统中各种项目和工具的综合性图谱

!!! success

    ![lfx-dev dashboard](./images/lfx-data.png)

    世界因技术而精彩，技术因分享而进步。

    **Think Different, Think Open Source!**

<p align="center">
HAMi 已入选 <a href="https://www.cncf.io/sandbox-projects/">CNCF Incubating</a>；Clusterpedia、HwameiStor、MatrixHub、Merbridge、Spiderpool 和 Kubean 均已入选 <a href="https://www.cncf.io/sandbox-projects/">CNCF Sandbox</a>。
</p>

[下载中心](https://docs.daocloud.io/download/){ .md-button }
[了解 Token 工厂效能平台](https://docs.daocloud.io/tf/){ .md-button }
[了解 d.run AI 操作系统](https://docs.daocloud.io/drun/){ .md-button }
