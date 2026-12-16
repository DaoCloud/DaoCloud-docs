---
hide:
  - toc
---

# 博客文章

本页汇总 AI 及云原生技术相关的博客和公众号文章，默认按时间排序。

*[DCE]: DaoCloud Enterprise 云原生操作系统的简称，新一代 AI 智算平台

## 2026 年

- [AI 没有攻破 RSA，但后量子迁移的时钟被拨快了](./2026/ai-pqc-migration.md)

    OpenAI 和 Anthropic 把迁移提前到 2027 年上半年，浏览器也给出了 P-256 CA 链的拒绝日期。从国内院士的表态到 MiniMax 的密码学成果，再到平台侧真正要扫的五个地方——证书、mTLS、Key、审计和制品。

- [Kubernetes v1.38 发布：12 项特性进阶至稳定，5 处升级前需要检查](./2026/k8s-1.38-release.md)

    69 项增强特性中，12 项进阶至稳定，Pod 级别资源、DRA 可分区设备和 kubectl WebSocket 流式传输正式可用；工作负载感知调度与动态 Pod 持续推进。同时梳理了升级前需要逐项确认的变化。

- [利用率 50%，服务为什么还在排队？](./2026/using-psi.md)

    两个核都被吃满、`kubectl top` 都显示 50%，CPU 压力却从 0.33% 冲到 99.63%。
    三个场景说明，PSI 指标自 v1.36 稳定，能把「很忙」和「在等」分开看。

- [Kubernetes v1.38 抢先看](./2026/k8s-v138-sneak-peek.md)

    Kubernetes v1.38 预计将于 2026 年 12 月 16 日发布。容器运行时需要通过 CRI
    `RuntimeConfig` 向 kubelet 报告 cgroup 驱动，kuberc、Pod 级别资源和
    DRA 可分区设备预计进阶到稳定版，EvictionRequest API 以 Alpha 形态登场。

- [DaoCloud 开源布道：八年 KubeCon，112 个议题](2026/kubecon.md)

    2018 年 1 个议题，2024 年 33 个，到 2026 年 11 月累计 112 个，其中 44 个在海外。八年账本背后是三条变化 —— 从国内主场到海外过半，从云原生走到 AI 基础设施，从参会者走到治理者。

- [DaoCloud 助力宁波银行构建云原生 AI 资源管理与推理服务体系](2026/ningbo-bank.md)

    宁波银行与 DaoCloud 联合提交 CNCF 最终用户技术顾问委员会的用户案例：以 Kubernetes 为底座、HAMi 与 Higress 为核心，治理 GPU 与国产加速器异构算力。该案例将在 KubeCon 北美 2026 的 Keynote 中被提及。

- [Dynamo v1.5.0 发布：DaoCloud 是贡献最多的外部贡献者](2026/dynamo-v1.5.0.md)

    NVIDIA 开源分布式推理平台 Dynamo 发布第 18 个功能版本，Worker 选择变成可插拔策略；本次发布的 40 位外部贡献者中，DaoCloud 以 8 人排在名单首位。

- [Kubernetes 上的 cgroup v1 已死：接下来会发生什么](2026/kubernetes-node-swap-ai.md)

    节点交换内存最高可将密度提升约 3 倍，cgroup v2 全面接管，Edge Day 与 CiliumCon 回归。

- [Kubernetes 节点交换内存：AI 工作负载的 Pod 密度最多可提升 3 倍](2026/k8s-node-swap.md)

    把交换内存放到本地 SSD 上，AI 智能体闲置的内存就能被换出，单节点 Pod 密度最多可提升 3 倍。

- [KubeCon China 2026 参会指南](2026/kubecon-cn.md)

    KubeCon + CloudNativeCon + OpenInfra Summit + PyTorch Conference China 2026 将于 9 月 7–9 日在上海举办。

- [Kubernetes v1.37 DRA 新变化](2026/k8s-dra.md)

    以前 Pod 申请 GPU 只能"整块拿走"，现在 DRA 让这件事变得更精细、更灵活。

- [vLLM Semantic Router 七大工作组](2026/vllm-sr.md)

    vLLM Semantic Router（下称 vLLM-SR）现在有七个工作组，每个工作组负责一个持久的技术方向。

- [Agent 技能的真相：为什么有效，什么时候会失效？](2026/skills.md)

    聊到智能体，"技能"是个绕不开的词。

- [从 KV Cache Affinity 到 Token-aware Routing：llm-d 如何避免 LLM 推理热点](2026/token-aware.md)

    llm-d 尝试 Sticky Until Saturated 来避免 LLM 推理热点。

- [从"能跑"到"跑得快"：DaoCloud 异构 GPU 上的国产算力优化实践](2026/optimize-gpu.md)

    随着大模型从实验验证走向规模化生产，AI 基础设施正在经历一个明显变化：GPU 不再只是"有多少张卡"的问题，
    而逐渐演变为一个涉及硬件、驱动、计算库、AI 框架、推理引擎、调度系统和可观测性的完整系统工程。

- [Kubernetes v1.37 抢先看](./2026/k8s-v137-seak.md)

    Kubernetes v1.37 正在收敛为一次兼顾 **迁移准备、运行时安全和资源管理** 的版本更新。

- [从 GPU 利用率到 Token 产能：DaoCloud 的 GB300 NVL72 编排实践](./2026/gb300.md)

    如何用好 NVIDIA GB300 NVL72。

- [从 Copilot 到 Claude Code：如何评估 AI 编程智能体的真实生产力？](./2026/ai-agent.md)

    如何评估 AI 智能体稳定地把 Token、模型能力和工具调用，转化为真实的工程产出？

- [别让 Token 变成新 KPI：企业如何衡量 AI 的真实产出？](./2026/token-kpi.md)

    Token 可以作为信号，却不应该变成 KPI。

- [AI Infra 的下一场硬仗：不是买更多 GPU，而是把 95% 的闲置算力用起来](./2026/use-gpu.md)

    这让 AI Infra 面临一个很现实的转向：下一阶段的竞争，不只是“谁拥有更多 GPU”，而是“谁能把 GPU 用得更充分”。

- [Kubernetes 官方修正几个历史 CVE 记录](./2026/k8s-cve.md)

    Kubernetes 安全响应委员会（SRC）宣布，将于 2026 年 6 月 1 日修正部分历史 CVE 的元数据记录。

- [vLLM Elastic EP：MoE 推理终于可以在线扩缩容了](./2026/elastic-ep.md)

    Elastic EP 让 MoE 推理首次具备“运行时动态扩缩容”能力

- [Kubernetes v1.36：服务端分片 List 与 Watch](./2026/server-side-sharded-list-and-watch.md)

    Kubernetes v1.36 引入了 **服务端分片 List 与 Watch** 这一 Alpha 特性

- [2026 下半年 AI 基础设施五大趋势](./2026/ai-infra-trends.md)

    当大模型从「技术展示」走向「商业落地」，基础设施正在经历一场静默的革命

- [Kubernetes v1.36 抢先一览](./2026/k8s-136.md)

    Kubernetes v1.36 预计将于 2026 年 4 月底发布。
    本次版本不仅包含若干移除与弃用项，还带来了数量可观的功能增强。

- [DaoCloud 在 KubeCon 2026：勾勒 AI 基础设施的关键路径](./2026/kubecon-eu.md)

    欧洲 KubeCon 2026 在荷兰阿姆斯特丹 RAI 国际会展中心盛大召开，
    DaoCloud 积极参与其中，助力全球勾勒 AI 基础设施的关键路径。

- [DaoCloud 助力中国信通院制定大模型推理加速等国家标准](./2026/caict.md)

    喜讯！DaoCloud 凭借在算力互联网及算力互联互通领域的突出贡献，荣获
    **2025 年度算力互联网暨算力互联互通标准化建设突出贡献单位**

- [OCI 正在悄悄「占领一切」](./2026/oci.md)

    前阵子 KubeCon North America（亚特兰大那场）结束后，有篇文章总结得特别到位：OCI 正在悄悄地把各种东西都装进自己的体系。

- [拓扑感知调度：为 AI 工作负载打造更智能的调度方案](./2026/topology-aware-scheduling.md)

    在 KubeCon NA 2025 上，AI/ML 领域的讨论中有一个主题占据主导地位：
    **拓扑（Topology）** 。每个人都在讨论拓扑感知调度，因为它对优化 AI 工作负载性能至关重要。

- [Kubernetes x JobSet：协同演进如何让 AI 作业重启快 10 倍](./2026/jobset-ai-restart.md)

    JobSet 利用 Kubernetes 原地容器重启实现 92% 的重启速度提升。

- [2026 下半年 AI 基础设施五大趋势](./2026/ai-infra-trends.md)

    从 GPU 芯片竞争到 DeepSeek V4 崛起，2026 下半年 AI 基础设施领域正在经历深刻变革。

## 2025 年

- [DaoCloud 首批通过 CNCF Kubernetes AI Conformance 认证](./2025/ai-conformance.md)

    [DCE](https://docs.daocloud.io/) 首批通过 CNCF Kubernetes AI Conformance 认证。

- [再登云原生之巅：Paco Xu 入选 Kubernetes 指导委员会](./2025/paco-ksc.md)

    Paco Xu 再度成功入选 Kubernetes 指导委员会。

- [聚焦 Kubernetes 指导委员会](./2025/k8s-steering-spotlight.md)

    [Kubernetes 指导委员会](https://github.com/kubernetes/steering) 是 Kubernetes 项目的支柱，
    确保其充满活力的社区和治理结构顺畅高效地运行。尽管 Kubernetes 的技术卓越性常常通过其
    [特别兴趣小组（SIG）和工作组（WG）](https://github.com/kubernetes/community) 被聚焦，
    但真正默默掌舵的英雄是指导委员会的成员。他们应对复杂的组织挑战，赋能贡献者，并培育 Kubernetes 所闻名的繁荣开源生态。

- [开源文档的构建、运营和贡献](./2025/open-source-doc.md)

    聊一聊开源站点，特别是 DaoCloud 相关的开源站点。

- [2024 中国开源年度报告](./2025/open-source-report.md)

    2024 中国开源年度报告以深入全面的数据洞察，DaoCloud 为当年黑马。

## 2024 年

- [20241219 | 重磅！DaoCloud 成功加入 K8s 安全响应委员会](2024/241219-sec-privacy.md)

    2024 年 12 月 19 日，在 Paco 和开源团队的不懈努力下，Daocloud 作为社区认可的 Kubernetes 发行商成功加入
    [Kubernetes 安全响应委员会](https://github.com/kubernetes/k8s.io/blob/main/groups/committee-security-response/groups.yaml)（committee-security-response）。

- [20241108 | 从社区小白到 CNCF 大使](2024/241108-cncf-ambassador.md)

    本文不讲技术，只是浅述一段在 CNCF 开源社区成长的故事，从社区小白到 CNCF 大使的真实经历。

- [20241107 | containerd 社区项目集中发布新版本](2024/241106-containerd-nerdctl-lima.md)

    [KubeCon 北美 2024](https://events.linuxfoundation.org/kubecon-cloudnativecon-north-america/)
    将于 11 月 12 至 15 日盛大召开，预计参会人数将达到三四万人，仅门票收入就超过千万美元。
    就在会前一周，[containerd](https://github.com/containerd/containerd) v2.0、
    [nerdctl](https://github.com/containerd/nerdctl) (**contaiNERD CTL**) v2.0
    和 [Lima](https://lima-vm.io/) v1.0 集中发布 🎉。

- [20240816 | Kubernetes 1.31：基于 OCI 工件的只读卷 (Alpha)](2024/240816-1.31-image.md)

    Kubernetes 社区在 v1.31 中引入了一项新的 Alpha 特性：
    镜像卷源（[KEP-4639](https://kep.k8s.io/4639)）。
    此特性允许用户在 Pod 中指定一个镜像引用作为卷，并在容器内将其作为卷挂载进行复用。

- [20240619 | Nvidia 征服最新的 AI 测试](2024/20240619-nvidiaai.md)

    多年来，Nvidia 一直主导着许多机器学习基准测试，如今又在其腰带上增加了两个新的徽章：
    [MLPerf](https://mlcommons.org/benchmarks/training/) 和[图神经网络](https://spectrum.ieee.org/machine-learning-in-physics)。

- [20240606 | Kubernetes 十周年](2024/0606-k8s-birth.md)

    十年前，也就是 2014 年 6 月 6 日，Kubernetes
    的[第一次提交](https://github.com/kubernetes/kubernetes/commit/2c4b3a562ce34cddc3f8218a2c4d11c7310e6d56)被推送到 GitHub。
    第一次提交包含 250 个文件和 47,501 行的 Go、Bash 和 Markdown 代码，开启了我们今天所见的 K8s 项目。

- [20240516 | SIG Docs从敲代码到抒发文笔](2024/240516-sig-docs.md)

    这是一次冒险的召唤，一份超越代码领域的邀请，指引你踏入文档创作与社区协作的未知境地。
    在这里，你将为全球用户和贡献者组成的社区赋能，点亮他们前行的道路。

- [20240509 | OpenAI 大语言模型规范](2024/240509-model-spec.md)

    这是 OpenAI 最新发布的模型规范，它是一个指定 OpenAI API 和 ChatGPT 中模型期望行为的文件，
    包括一套核心目标，以及如何处理冲突目标或指令的指导。

- [20240429 | 2024 年大规模 AI 基础设施形势调研](2024/0429-ai-survey.md)

    ClearML 发布了与 FuriosaAI 和人工智能基础设施联盟（AIIA）进行的一项全球 AI 调研结果。

- [20240416 | 一颗绿色豆荚入选 CNCF Sandbox](2024/240416-kubean.md)

    2024 年 4 月 15 日，一个绿色的豆荚 Kubean 经过 [CNCF TAG 委员会 11 人投票](https://github.com/cncf/sandbox/issues/49)，
    成功入选了 CNCF Sandbox 沙箱。

- [20240410 | 云原生人工智能白皮书](2024/240410-cnai-wp.md)

    这本云原生人工智能白皮书首先概述了当前 AI/ML 技术的发展现状，接着介绍了云原生技术所提供的支持，分析了目前面临的挑战和不足，并探讨了正在不断发展中的解决方案。

- [20240326 | 巴黎 KubeCon：平台工程、API 平台和智能代理引领创新](2024/240326-kubecon-eu.md)

    3.19 - 3.22 在巴黎举行的 [KubeCon + CloudNativeCon Europe](https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/)
    大会最引人关注的热点是基于 Kubernetes 为生成式人工智能构建基础设施。干货更多聚焦在平台层面。

- [20240301 | 创建一个开源商业生态体系](2024/240301-osc-eco.md)

    成功的开源项目通常围绕着一个繁荣的公司和产品生态体系构建。那么，什么是开源商业生态体系，
    以及如何帮助创建和支持可持续的开源项目呢？以下是一些方法可以建立对项目长期可行性的信心，
    鼓励公司在开源项目基础上构建商业产品和服务，并通过贡献、内容和其他资源重新投资于它们，从而促进生态体系的发展。

- [20240203 | 好书推介《Kubernetes 云原生数据管理》](2024/240203-book.md)

    国际知名的科技书籍出版商 O'Reilly Media（奥莱利媒体）联合中国电子工业出版社悄悄上线了一本 Kubernetes 数据存储方面的专业书籍：
    [《Kubernetes 云原生数据管理》](https://www.oreilly.com.cn/index.php?func=book&isbn=978-7-121-47005-9)。

- [20240201 | 加速计算基本定义及工作原理揭秘](2024/240201-ai-compute.md)

    加速计算凭借其前所未有的处理能力，在云端基础设施中占据了核心位置，对于提升数据中心大规模信息处理效能方面发挥了重要作用。

- [20240115 | 容器化与 AI：机器学习模型的部署流程优化](2024/240115-news.md)

    探讨部署 ML 模型的挑战、容器化的基础以及 AI 和 ML 应用容器化的优势。

- [20240108 | KubeEdge v1.15.0 发布](2024/240108-kubeedge.md)

    KubeEdge v1.15.0 新增了 Windows 边缘节点支持、基于物模型的设备管理、DMI 数据面支持等功能。

## 2023 年

- [20231220 | 高速网络方案 Spiderpool 入选 CNCF Sandbox](2023/231220-spiderpool.md)

    2023 年 12 月 19 日经 DaoCloud 开源，后捐赠给 CNCF 社区的
    [Spiderpool](https://github.com/spidernet-io/spiderpool)
    网络方案经 CNCF TOC 委员会投票，入选了 CNCF Sandbox。

- [20231213 | Kubernetes 1.29 发布：宇宙主题雄心勃勃](2023/231213-k8s-1.29.md)

    太平洋时间 2023 年 12 月 13 日，主题为 Mandala（宇宙）的 Kubernetes 1.29 正式发布。

- [20231205 | Kubernetes：裸机 vs 虚机性能对比](2023/231205-vm-bm-compare.md)

    比较 Kubernetes 运行在虚拟机和裸机上的性能。

- [20231115 | Kubernetes 1.29 前瞻：弃用、移除和重大变更](2023/231115-k8s-1.29-changes.md)

    Kubernetes v1.29 计划将于 12 月初发布，这将是 2023 年的最后一个版本。
    就像每次发布一样，Kubernetes v1.29 也将弃用和移除一些特性。
    持续高质量发布的执行能力是开发周期稳健和社区健康的良好见证。
    这篇博文说明了即将发布的 Kubernetes 1.29 中的一些弃用和移除事项。

- [20231008 | 2023 年中国上海 Kubernetes 贡献者峰会回顾](2023/231008-kcs.md)

    2023 年 9 月 26 日，即 KubeCon + CloudNativeCon + Open Source Summit China 2023 第一天，
    近 50 位社区贡献者济济一堂，在上海聚首 Kubernetes 贡献者峰会。

- [20230824 | Kubernetes 本地开发工具比较：Telepresence、Gefyra 和 mirrord](2023/230824-tools.md)

    随着 K8s 项目的成熟，K8s 本地开发工具已浮出水面，
    这一类方案通过将本地运行的组件连接到 Kubernetes 集群来提升 Kubernetes 开发体验。
    这样可以在云环境中快速测试新代码，避开了 Docker 化、CI 和部署这样的传统周期。

- [20230815 | Kubernetes 1.28 震撼发布](2023/230815-k8s1.28.md)

    太平洋时间 2023 年 8 月 15 日，Kubernetes 1.28 正式发布。此版本距离上版本发布时隔 4 个月，是 2023 年的第二个版本。

- [20230808 | 尝鲜：K8sGPT 赋能 Kubernetes](2023/230808-k8sgpt.md)

    [K8sGPT](https://k8sgpt.ai/) 是一个非常新潮的云原生智能工具，它为 Kubernetes 云原生软件工程师 (SRE) 赋予了超能力。

- [20230612 | AIGC 利器 Ray 云原生探索之路 - Ray Core 下篇](2023/230615-ray.md)

    本文详细阐述 Ray 的各项能力和参数，还介绍了一些应用操作实践。

- [20230612 | AIGC 利器 Ray 云原生探索之路 - Ray Core 上篇](2023/230612-ray.md)

    本文介绍 Ray 分布式计算的底座：Ray Core 是怎样的一种分布式的计算框架。

- [20230609 | Istio 1.18 新鲜出炉：正式宣布 Ambient 模式](2023/230609-istio118.md)

    1.18 版本是 Istio 在 2023 年发布的第二个版本，也是首个支持 Ambient 模式的版本。

    本次版本更新引入了许多新功能和变化，包括但不限于 Ambient 模式的 Istio、增强的 Kubernetes Gateway API、
    针对未自动注册的虚拟机的健康检查支持、新增对 Metrics 的过期支持、增强的 istioctl analyze 等。

- [20230605 | 云原生联邦中间件--FedState 正式开源上线](2023/230605-fedstate.md)

    在云原生的场景下，有状态的服务，也有了很大的发展。在多云/联邦的环境下，
    怎么设计和实现基于多集群、多数据中心以及混合云场景下，有状态服务的编排、调度、部署和自动化运维等能力？
    最新开源的 FedState 项目正是在尝试解决这样的场景问题。

- [20230601 | API Server Tracing 特性进阶至 Beta](2023/230601-api-server-tracing.md)

    在 Kubernetes 中，API Server 是管理和调度所有集群资源的核心组件，它接收和处理来自各种客户端的请求，
    并将它们转化为底层资源操作。因此，API Server 的稳定性和可观测性对 Kubernetes 的整体健康状态至关重要。

- [20230515 | 边缘场景玩转 seccomp 配置文件](2023/230518-seccom.md)

    Security Profiles Operator (SPO) 是一个功能丰富的 Kubernetes Operator，
    相比以往可以简化 seccomp、SELinux 和 AppArmor 配置文件的管理。
    从头开始记录这些配置文件是该 Operator 的关键特性之一，这通常涉及与大型 CI/CD 系统集成。
    是否能够在边缘场景中测试 Operator 的记录能力是 SPO 的最新开发工作之一，
    非常有助于轻松玩转 seccomp 配置文件。

- [20230515 | 云原生混沌工程--Chaos Mesh 实战篇](2023/230515-chaos-mesh.md)

    安装和使用 Chaos Mesh，了解 Chaos Mesh 的能力。

- [20230509 | 安装 Kubernetes 教程 (KLTS 版)](2023/230509-k8s-install.md)

    以 DaoCloud 自主维护的 [KLTS (Kubernetes Long Term Support)](https://klts.io/zh/docs/intro/) 为例，
    简要介绍安装 Kubernetes 的准备工作、安装步骤。

- [20230508 | Cilium 基于 eBPF 实现 socket 加速](2023/230508-cilium.md)

    随着云原生的不断发展，越来越多的应用部署在云上。其中有些应用对实时性要求非常严苛，这使得我们必须提升这些应用性能，达到更快的服务速度。
    为了达到更快的服务速度，一个场景是：当两个互相调用的应用部署在同一个节点上的时候，每次请求和返回都需要经过 socket 层、TCP/IP 协议栈、数据链路层、物理层。
    如果请求和返回绕过 TCP/IP 协议栈，直接在 socket 层将数据包重定向到对端 socket，那将大大减少发送数据包耗时，从而加快服务速度。
    基于这个思路，eBPF 技术通过映射存储 socket 信息，利用帮助函数实现了将数据包重定向到对端 socket 层的能力。Cilium 正是基于 eBPF 这个能力，实现了 socket 层加速效果。

- [20230428 | Kubernetes 1.27：加快了 Pod 启动速度](2023/230428-pod-startup.md)

    如何在大型集群中加快节点上的 Pod 启动？这是企业中集群管理员常常会面临的问题。
    这篇博文重点介绍了从 kubelet 一侧加快 Pod 启动的方法。此方法不涉及通过
    kube-apiserver 由 controller-manager 创建 Pod 所用的时间段，
    也不包含 Pod 的调度时间或在其上执行 Webhook 的时间。

- [20230427 | 云原生监控 - VictoriaMetrics 之基础篇](2023/230427-victoriametrics.md)

    说到云原生监控方案，第一时间基本上都会想到 Prometheus+AlertManager+Grafana 的一套成熟解决方案。
    Prometheus 作为监控核心，具备强大的数据模型、高效率运作、丰富的监控能力、强大的查询语言 PromQL、
    简单易用、管理方便等特点。但是 Prometheus 目前在高可用层面上做得还并不完美。为此，在开源社区中，
    孕育出了许多替代、增强方案，VictoriaMetrics 属于其中较为优异的一个，是一个快速、经济高效且可扩展的监控解决方案和时间序列数据库。

- [20230418 | Karmada Failover 详解](2023/230418-karmada-failover.md)

    多云时代，如何实现应用跨数据中心，跨可用区和跨集群高可用，成为我们探讨的新话题。
    在单个集群中，如果集群发生故障，那么在集群中的所有应用将不可被访问。
    是否有方式帮助我们在集群发生故障时，应用自动迁移到新的集群，保证应用持续的对外访问呢？

- [20230417 | CNCF 平台工程白皮书](2023/230417-cncf-platform-wp.md)

    2022 年，“平台工程”这个概念很火热，也在 Gartner 的炒作周期曲线上。
    还有言论说“DevOps 已死，平台工程才是未来“。开发者不愿意和基础设施打交道，企业发展又需要自己的基础设施。
    “平台工程”统一这两个矛盾点，或者说“平台工程”是 DevOps 的下一站。

- [20230412 | 近两年功能增加最多！Kubernetes 1.27 正式发布](2023/230412-k8s-1.27.md)

    Kubernetes 1.27 正式发布。此版本距离上版本发布时隔 4 个月，是 2023 年的第一个版本。
    新版本中 release 团队跟踪了 **60 个 enhancements**，比之前版本都要多得多。

- [20230411 | Spiderpool：Calico 固定应用 IP 的新选择](2023/230411-spiderpool.md)

    Spiderpool 是一个 Kubernetes 的 IPAM 插件项目，主要针对 Underlay 网络的 IP 地址管理需求而设计，
    能够为任何兼容第三方 IPAM 插件的 CNI 项目所使用。

- [20230405 | 保姆式安装 DCE 社区版](2023/230405-step-by-step-dce5.md)

    本文在 3 个节点的集群中完成了从 0 到 1 的 DCE 社区版安装，
    包含了 K8s 集群、依赖项、网络、存储等细节及更多注意事项。

- [20230317 | 边缘原生应用准则白皮书](2023/230317-edge-app-wp.md)

    物联网边缘工作组（IOT Edge Working Group）一直在探索边缘原生的定义，
    以及“云原生”和“边缘原生”之间的异同，并发布了《边缘原生应用准则白皮书》。

- [20230315 | 在 Linux 上安装单机 DCE 社区版](2023/230315-install-on-linux.md)

    讲述如何在一台 Linux 机器上使用 Docker 和 kind 在线安装 DCE 社区版。
    这是一种极简安装方式，便于学习和体验，性能优于 macOS 单机版。

- [20230315 | 在 macOS 上安装单机 DCE 社区版](2023/230315-install-on-macos.md)

    使用 macOS 笔记本电脑创建单节点的 kind 集群，然后在线安装 DCE 社区版。
    适合初学者体验和学习，不适合生产环境。

- [20230301 | 开源项目 KWOK 介绍](2023/230301-kwok.md)

    是什么样的开源项目会在发布 5 个月内，就被 Apple、IBM、腾讯、华为纷纷使用？

    KWOK 是 Kubernetes WithOut Kubelet 的缩写，即没有 Kubelet 的 Kubernetes。
    帮助你在几秒钟内搭建一个由数千个节点构成的集群，用少量资源模拟几千个真实的节点。

- [20230214 | DCE 社区版包含多少开源项目](2023/230214-open-projects.md)

    时常听闻客户、社区成员、贡献者、公司内部的售前、交付、项目组在询问 “DCE 到底涉及了哪些开源项目？”
    这篇博文详细列出了社区版所包含的开源项目。

- [20230214 | 「DaoCloud 道客」与 Kubernetes](2023/230214-daocloud_k8s.md)

    讲述「DaoCloud 道客」如何借力 Kubernetes 打造新一代企业级云原生应用云平台 —— DaoCloud Enterprise 5.0，以及如何回馈开源社区，践行云原生信仰。

- [20230201 | 2023 年云原生预测](2023/230201-forecast.md)

    基于 CNCF 发布的云原生报告畅谈 2023 年云原生领域的各项技术和趋势发展。

- [20230201 | DCE 攻坚语录集](2023/230201-peter.md)

    2022 年，上海，疫情肆虐，封城、管控、居家，程序猿们奔走在病毒 🦠 的缝隙中，那一年是 DCE 攻坚的日子，也是每个中国人艰难的一年。

## 2022 年

- [20221209 | K8s 1.26 正式发布](2022/221209-k8s-1.26.md)

    Kubernetes 正式发布了主题为 __Electrifying__ 的 v1.26。
    作为 2022 年最后的一个版本，增加了很多新的功能，同时在稳定性上也得到显著提升，本文从多个角度介绍了 1.26 版本的更新。

- [20221130 | Karmada 资源解释器](https://mp.weixin.qq.com/s/DLDmWRmhM_gMVg1qGnj_fA)

    Karmada 已被越来越多的企业，应用到多云和混合云场景中。
    在实际应用过程中，用户经常会遇到，通过 PropagationPolicy 来分发各种资源到成员集群的使用场景。
    这就要求分发的资源类型，不仅仅要包含常见的 Kubernetes 原生或知名扩展资源，同时也需要能支持分发用户的自定义资源。
    因此 Karmada 引入了内置解释器来解析常见的 Kubernetes 原生或知名扩展资源，同时又设计了自定义解释器来解释自定义资源的结构，并且在近期提出了可配置解释器方案。
    对无论是自定义资源，还是常见的 Kubernetes 原生资源，都可以提供更加灵活可配置的自定义方法，来提取资源的指定信息，例如副本数、状态等。

- [20221125 | KubeCon 2022 北美站 | 精彩看点回顾](https://mp.weixin.qq.com/s/HIxBZjCK8ofCN6C5KRY25w)

    2022 年 11 月落幕的云原生顶级会议 2022 KubeCon 北美站上，来自世界各地的云原生技术专家、产品或解决方案供应商和使用者带来了 300 多场精彩纷呈的演讲。
    主题涵盖 Kubernetes、GitOps、可观测性、eBPF 、网络、服务网格和安全等。
    本文精心挑选了此次会议上的几个热点话题演讲，进行简单介绍，感受每一次演讲和讨论背后所蕴藏的云原生趋势。

- [20221123 | 走进车企的数字原生之路 | 论道回顾](https://mp.weixin.qq.com/s/1leu7b8KQw9pcqma8A_cuw)

    11 月 18 日，由「DaoCloud 道客」主办的「论道原生｜云原生数字生态私享会・走进车企」成功举办。
    本次活动从车企的具体案例出发，主要分享了云原生在汽车行业的应用与实践。让我们一起回顾一下本次活动的精彩内容。

- [20221115 | SpiderPool - 云原生容器网络 IPAM 插件](https://mp.weixin.qq.com/s/r6YiuUBGD2KmmMOxl26X6A)

    SpiderPool 来源于容器网络落地实践的经验积累，是「Daocloud 道客」开源的原生容器网络 IPAM 插件（github：https://github.com/spidernet-io/spiderpool），
    主要用于搭配 Underlay CNI 实现容器云平台精细化的管理和分配 IP。

- [20221110 | 源于热爱，始于坚持，不忘初心 — 「DaoCloud 道客」八岁生日快乐！](https://mp.weixin.qq.com/s/4cYUXtZFc3tIjzphVRCSLg)

    时光荏苒，岁月如梭。自 2014 年 11 月成立以来，在 DaoClouders 不懈的耕耘中，「DaoCloud 道客」已经走过了八个年头。
    在 11 月 8 日下午，「DaoCloud 道客」全体船员为 「DaoCloud 道客」举办了生日会。让我们一起来看看「DaoCloud 道客」八岁生日会的盛况吧！

- [20221105 | DaoCloud 是 K8s 资深认证服务商](2022/221116-kcsp.md)

    DaoCloud 早在 2017 年就首次顺利通过了 Kubernetes 认证，是国内最早涉足并得到 CNCF 官方认可的服务商，
    同时也是国内最早获得 Kubernetes Training Partner (KTP) 认证的厂商。

- [20221105 | 原生思维看金融数字化转型](https://mp.weixin.qq.com/s/9BggFRr0aoEzzmemXplRWg)

    2022 年 11 月 5 日至 6 日，由西南财经大学、成都市地方金融监督管理局和成都市温江区人民政府联合主办的第五届国际金融科技论坛 2022 在蓉成功举办。
    5 日下午以 “数字经济赋能金融科技创新” 为主题的论坛邀请「DaoCloud 道客」创始人兼首席执行官、云原生计算基金会大使陈齐彦先生做主题演讲。本文根据演讲内容整理。

- [20221104 | HwameiStor 入选 CNCF 全景图：生产可运维的云原生本地存储系统](https://mp.weixin.qq.com/s/QqzU_YeUKmegaMiQ9MVbww)

    近日，CNCF（云原生计算基金会）[^1] 发布了最新版的云原生全景图 [^2]。
    「DaoCloud 道客」自主开源的云原生本地存储系统 HwameiStor，被收录在 CNCF 云原生全景图中的
    RunTime（运行时）层的 Cloud Native Storage（云原生存储）象限，成为 CNCF 推荐的云原生本地存储项目。

- [20221028 | Kubean 集群生命周期管理](https://mp.weixin.qq.com/s/-NzXmyb-9yQc1ydcsZz0CA)

    Kubean 采用 Kubespray 作为底层技术依赖，一方面简化了集群部署的操作流程，降低了用户的使用门槛。
    另一方面在 Kubespray 能力基础上增加了集群操作记录、离线版本记录等诸多新特性。
    Kubean 还提供了界面化创建集群的能力（需要结合社区版 容器管理功能），让新手用户也能一键创建和管理集群。

- [20221028 | 激活医疗、人工智能的数字新动能 | 云原生底座](https://mp.weixin.qq.com/s/VoUCiXaUuEy0wKlHmTqo4w)

    10 月 28 日，由「DaoCloud 道客」主办的「论道原生｜云原生数字生态私享会・上海」成功举办。
    本次活动从云原生思维和技术出发，分享了云原生在医疗和人工智能方面的应用与实践。让我们一起回顾一下本次活动的精彩内容吧。

- [20221026 | 容器管理能力介绍](2022/221026-kpanda.md)

    说明 容器管理模块提供的能力。

- [20221018 | DCE 资源管理能力介绍](2022/221018-resource.md)

    说明 DCE 全局管理模块提供的能力。

- [20220925 | DCE 应用工作台能力介绍](2022/220925-amamba.md)

    说明 DCE 应用工作台模块提供的能力。

- [20220914 | Merbridge 入选 eBPF 全景图](https://mp.weixin.qq.com/s/Ia9Oi3pKuLcrFJwazmpEjg)

    花开自有期，绽放亦有时。在所有贡献者的共同努力和呵护下，Merbridge 的花苞徐徐绽放开来。
    2022 年 4 月初，Merbridge 顺利入选 CNCF 云原生全景图（Cloud Native Landscape），
    进入 Orchestration & Management (编排与管理) 层的 Service Mesh (服务网格) 象限，成为 CNCF 推荐的云原生服务网格加速器。

- [20220909 | Clusterpedia 使用心得](https://mp.weixin.qq.com/s/GAcBIshuaOXUrDgzIguWHg)

    Kubernetes 带来的云原生技术革命已席卷全球，越来越多的业务应用运行在 Kubernetes 平台上，
    随着业务规模的扩展，集群数量与日俱增，多集群内部资源管理和检索越来越复杂，多云管理面临巨大挑战。
    在多集群时代，我们可以通过 Cluster-api 来批量创建管理集群，使用 Karmada/Clusternet 来分发部署应用。
    不过我们貌似还是缺少了什么功能，我们要如何去统一地查看多个集群中的资源呢？

- [20220908 | 华为与「DaoCloud 道客」推出面向元宇宙的云边协同超融合一体机](https://mp.weixin.qq.com/s/r8vfFofBy7v1VcUMInp_Iw)

    2022 年 9 月 2 日，在世界人工智能大会上，华为与上海道客网络科技有限公司联合推出面向元宇宙创新业务的 “云边协同超融合一体机”，
    将云原生能力下沉至边缘，提供实时的虚拟数字世界体验，实现真正的云边一体化元宇宙。

- [20220905 | 如何打好存储基础，筑就云原生应用基石？| 论道原生](https://mp.weixin.qq.com/s/vrBAjdCkI2BKxG7SsSX2Uw)

    应用的云原生化极大地提升了自身的可用性、稳定性、扩展性、性能等核心能力，同时也深刻改变了应用的方方面面，
    存储作为应用运行的基石，也不可避免地受到了冲击。云原生时代背景下，给存储带来了怎样的挑战，又该如何应对呢？
    第十一期论道原生，「DaoCloud 道客」携华为，分享云原生存储解决方案。

- [20220810 | Cluster API 检索从未如此简单](https://mp.weixin.qq.com/s/8F20pchW6WhbEdlU56qFsg)

    Clusterpedia 是一个 CNCF 沙箱项目，用于跨集群复杂的资源检索。
    名字源于 Wikipedia，寓意是打造多集群的百科全书，可以与多个集群同步资源，
    并在与 Kubernetes OpenAPI 兼容的基础上，提供更强大的搜索功能，以帮助您快速、简便、有效地获取任何多集群资源。

- [20220808 | DCE 多云编排能力介绍](2022/220808-kairship.md)

    说明 DCE 多云编排模块提供的能力。

- [20220708 | DCE 服务网格能力介绍](2022/220708-mspider.md)

    说明 DCE 服务网格模块提供的能力。

- [20220622 | Clusterpedia 作为首个多云检索开源项目正式进入 CNCF 沙箱](https://mp.weixin.qq.com/s/K2jG64msI4j-mWqPF0qkKg)

    2022 年 6 月 15 日，云原生计算基金会 (CNCF) 宣布 Clusterpedia 正式被纳入 CNCF 沙箱（Sandbox）项目。
    Clusterpedia 是由「DaoCloud 道客」于 2021 年年底推出的开源项目，是一个通过加持 kubectl 就能完成多集群资源复杂检索的神器，
    也是目前 CNCF 唯一专注于多云信息检索的项目，正被广泛使用。

- [20220611 | CloudTTY：下一代云原生开源 Cloud Shell](https://mp.weixin.qq.com/s/sFjZmvumQNbP6gnlnpglWQ)

    CloudTTY 是一个云原生开源项目， 基于 kubernetes 之上，解决了一系列集群之上的 “网页命令行” 权限控制下的功能需求。

- [20220609 | KubeCon EU 热门云原生技术分享 | 精彩看点回顾](https://mp.weixin.qq.com/s/2ukrV3M6dGdwzRPnigovkw)

    在刚刚过去的年度最顶级的云原生旗舰会议 KubeCon + CloudNativeCon Europe 2022 上，
    全球的云原生技术专家、产品或解决方案供应商和使用者，对云原生进行广泛充分地交流和讨论。
    本文从云原生的外部融合、自身演进、内部相关功能特性这三个方面，分享一些大会上热门的云原生开源项目，一起走进云原生。

- [20220606 | Merbridge CNI 模式](https://mp.weixin.qq.com/s/3t2FshkQpVHQ44zbBIQDRQ)

    Merbridge CNI 模式的出现，旨在能够更好地适配服务网格的功能。
    之前没有 CNI 模式时，Merbridge 能够做得事情比较有限。
    其中最大的问题是不能适配注入 Istio 的 Sidecar Annotation，这就导致 Merbridge 无法排除某些端口或 IP 段的流量等。
    同时，由于之前 Merbridge 只处理 Pod 内部的连接请求，这就导致，如果是外部发送到 Pod 的流量，Merbridge 将无法处理。

- [20220606 | DCE 研发背景](2022/221008-dce-bg.md)

    简述新一代云原生操作系统 DaoCloud Enterprise 5.0 诞生的背景。

- [20220530 | 云原生布局开始加速，市场前景如何？收好这份指南](https://mp.weixin.qq.com/s/S6CUDwCDZh-I4e5D1SZa4A)

    本文以 Infographic 模式图解说明了当前快速发展的云原生与云计算浪潮。

- [20220520 | 走进可观测性 | 论道原生](https://mp.weixin.qq.com/s/f0oZV5nWfc42b-b0cLkh2g)

    2018 年起可观测性 (Observability) 被引入 IT 领域，CNCF-Landscape 组织创建了 Observability 的分组。
    自此，可观测性逐渐取代传统的系统监控，从被动监控转向主动观测应用关联的各类数据，成为云原生领域的最热门话题之一。

[^1]: CNCF：全称 Cloud Native Computing Foundation (云原生计算基金会)，隶属于 Linux 基金会，成立于 2015 年 12 月，是非营利性组织，致力于培育和维护一个厂商中立的开源生态系统，来推广云原生技术，普及云原生应用。
[^2]: 云原生全景图：由 CNCF 从 2016 年 12 月开始维护，汇总了社区成熟和使用范围较广、具有最佳实践的产品和方案，并加以分类，为企业构建云原生体系提供参考，在云生态研发、运维领域具有广泛影响力。

[下载中心](https://docs.daocloud.io/download/){ .md-button }
[了解 Token 工厂效能平台](https://docs.daocloud.io/tf/){ .md-button }
[了解 d.run AI 操作系统](https://docs.daocloud.io/drun/){ .md-button }
