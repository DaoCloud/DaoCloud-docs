---
hide:
  - toc
---

# 适用场景

DCE 集成社区最优秀的众多技术，内置依赖项数以万计，经海量调测后熔于一炉，铸就新一代 PaaS 服务平台，在各类使用场景中都游刃有余。

DCE 从总体上看，可以支持以下场景：

=== "生产级容器管理"

    方案优势：提供全集群生命周期管理，复用现有网络基础设施，可选 MacVLAN、SR-IOV、SpiderPool IPAM、Cilium eBPF、Underlay/Overlay 协同等方案，并通过自主开源的 Clusterpedia 统一控制平面支持上千人并发。

    涉及模块：[容器管理](../kpanda/intro/index.md)、[容器网络](../network/intro/index.md)、容器集群生命周期管理、[SpiderPool](../network/modules/spiderpool/index.md)、[Cilium](../network/modules/cilium/index.md)、[Clusterpedia](../community/clusterpedia.md)

    ![生产级容器管理场景架构](images/scenario-prod-container.svg)

=== "多云编排"

    方案优势：多云统一发布与跨云容灾，跨云资源高并发检索，并结合容器平台能力适配边缘、信创场景。

    涉及模块：[容器管理](../kpanda/intro/index.md)、[多云编排](../kairship/intro/index.md)、[容器网络](../network/intro/index.md)、边云协同、信创云

    ![多云编排场景架构](images/scenario-multicloud.svg)

=== "融合微服务"

    方案优势：无缝融合 SpringCloud、Dubbo 等初代微服务与 Istio 服务网格，覆盖开发、部署、接入、观测、运维全生命周期。

    涉及模块：[容器管理](../kpanda/intro/index.md)、[容器网络](../network/intro/index.md)、[微服务引擎](../skoala/intro/index.md)、[服务网格](../mspider/intro/index.md)、[可观测性](../insight/intro/index.md)、[应用工作台](../amamba/intro/index.md)

    ![融合微服务场景架构](images/scenario-microservice.svg)

=== "云边协同"

    方案优势：云端统一管控边缘节点与集群，在传统云边端三层之上叠加边缘集群，形成适配强边缘算力的四层协同方案。

    涉及模块：[容器管理](../kpanda/intro/index.md)、[容器网络](../network/intro/index.md)、容器集群生命周期管理、边缘节点

    ![云边协同场景架构](images/scenario-edge.svg)

=== "信创云原生"

    方案优势：北向支持国产芯片及服务器，南向支持容器内信创操作系统及应用生态。

    涉及模块：[容器管理](../kpanda/intro/index.md)、[容器网络](../network/intro/index.md)、容器集群生命周期管理

    ![信创云原生场景架构](images/scenario-xinchuang.svg)

=== "应用交付"

    方案优势：层级多租户适配组织架构，CI/CD 流水线自动化构建部署，并引入 GitOps 与渐进式交付实现精细化交付管理。

    涉及模块：[容器管理](../kpanda/intro/index.md)、[应用工作台](../amamba/intro/index.md)、[容器网络](../network/intro/index.md)、[镜像仓库](../kangaroo/intro/index.md)、边云协同、信创云

    ![应用交付场景架构](images/scenario-delivery.svg)

=== "云原生可观测"

    方案优势：观测数据统一汇总，一屏查询所有集群及负载，深度支持微服务、服务网格与网络 eBPF 观测。

    涉及模块：[容器管理](../kpanda/intro/index.md)、[可观测性](../insight/intro/index.md)、[容器网络](../network/intro/index.md)、边云协同、信创云

    ![云原生可观测场景架构](images/scenario-observability.svg)

=== "数据服务"

    方案优势：为有状态应用提供云原生本地存储，统一平台管理中间件并覆盖多租户、部署、观测、备份、运维全生命周期，适配边缘与信创场景。

    涉及模块：[容器管理](../kpanda/intro/index.md)、[容器网络](../network/intro/index.md)、[容器本地存储](../storage/index.md)、[云原生中间件](../middleware/index.md)、边云协同、信创云

    ![数据服务场景架构](images/scenario-data.svg)

=== "应用商店"

    方案优势：收录生态伙伴十大领域的软件产品，提供面向企业需求的完整软件堆栈，可开箱即用地查找、测试与部署消息/数据中间件、低代码应用等。

    涉及模块：[容器管理](../kpanda/intro/index.md)、应用商店

    ![应用商店场景架构](images/scenario-store.svg)

## DCE 场景化视频

我们精心制作了 Step-By-Step 场景化视频，以满足具体的场景化业务需求：

=== "多云和混合云"

    - [如何将单云应用一键转换为多云应用？](../videos/use-cases.md#_2)
    - [如何在 DCE 中部署混合云应用？](../videos/use-cases.md#dce-50)

=== "可观测"

    - [如何利用可观测性快速定位异常并排障？](../videos/use-cases.md#_6)
    
=== "流量治理"

    - [如何将微服务接入 DCE 并治理南北向流量？](../videos/use-cases.md#_3)
    - [如何借助服务网格治理传统微服务东西向流量？](../videos/use-cases.md#_4)

=== "OEM IN 和 OUT"

    - [如何将客户系统集成到 DCE？](../videos/use-cases.md#dce-50oem-in)
    - [如何将 DCE 集成到客户系统？](../videos/use-cases.md#dce-50-oem-out)

=== "网络和通信"

    - [如何让传统应用上云后仍通过固定 IP 对外通信？](../videos/use-cases.md#underlay-ip)
    - [如何实现应用加速与跨集群通信？](../videos/use-cases.md#_5)

=== "CICD 和 GitOps"

    - [如何利用 CICD 快速交付应用？](../videos/use-cases.md#cicd)
    - [如何利用 GitOps 持续部署云原生应用？](../videos/use-cases.md#gitops)

=== "中间件及 AI&向量库"

    - [如何用中间件和 pgvector 部署 ChatGPT 应用？](../videos/use-cases.md#pgvector-chatgpt)
    - [如何实现 Redis 的跨集群数据同步？](../videos/use-cases.md#redis)

[下载中心](https://docs.daocloud.io/download/){ .md-button }
[了解 Token 工厂效能平台](https://docs.daocloud.io/tf/){ .md-button }
[了解 d.run AI 操作系统](https://docs.daocloud.io/drun/){ .md-button }
[DCE 场景化视频](../videos/use-cases.md){ .md-button }
