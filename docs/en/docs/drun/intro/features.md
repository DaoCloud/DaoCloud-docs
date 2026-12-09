---
hide:
  - toc
---

# Features

| Feature Area | Feature | Description | Related Documents |
| --- | --- | --- | --- |
| **Heterogeneous Compute Management and Resource Scheduling** | Cluster and device management | Integrate and manage clusters and workloads, and view and manage servers, switches, and other infrastructure through device management, helping O&M staff understand resource distribution. | [Container Management](../kpanda/intro/index.md), [AI Lab](../baize/intro/index.md), [Device Management](../topohub/intro/index.md) |
| | Resource pools and scheduling | Create resource pools through AI Lab to organize CPU, memory, and heterogeneous GPU resources in clusters; associate queues with workspaces to allocate resources for development, training, and inference tasks. | |
| | Networking and storage | Connect containerized workloads through cloud-native networking and connect different storage resources through container storage, providing data access for datasets, model files, and applications. | |
| **AI Development and Model Training** | Data preparation | Manage training code, training data, and output datasets, with support for multiple data sources and data warm-up, preparing data for development and training tasks. | [AI Lab](../baize/intro/index.md), [Developer Console Quick Start](../baize/developer/quick-start.md) |
| | Model development | Write and debug code in Notebook environments such as JupyterLab or CodeServer, mount resources and datasets on demand, and use custom environment images. | |
| | Training jobs | Submit single-node or distributed training jobs, supporting frameworks such as PyTorch, TensorFlow, PaddlePaddle, and MPI; allocate resources through resource pools and queues, and analyze jobs with TensorBoard. | |
| | Model services | Deploy models as inference services through Triton or vLLM, connecting model development, training, and service deployment. | |
| **Model Deployment and Inference Optimization** | Model selection and deployment | Browse and experience models through the model plaza, and select a model with deployment configurations to create an inference service; administrators can centrally manage model listing and deployment configurations. | [LLM Studio](../hydra/intro/index.md), [Turbo Inference](../inferx/index.md) |
| | Distributed inference | Support multi-node, multi-GPU deployment and multiple heterogeneous GPUs, providing an inference environment for models with high resource requirements. | |
| | Inference optimization and monitoring | Support inference backends such as vLLM and SGLang; Turbo Inference provides PD disaggregation, KV Cache offload, and other optimizations, along with pre-launch performance evaluation and post-launch monitoring. | |
| **Model Services and Token Governance** | Model integration and invocation | Provide model integration and a unified invocation entry, so applications can use model services through OpenAI-compatible APIs and easily integrate model capabilities into business systems. | [LLM Studio](../hydra/intro/index.md), [API Key Management](../hydra/apikey.md), [MaaS Model Management](../hydra/oam/maas.md), [Smart Routing](../hydra/oam/auto-route.md), [Usage Statistics](../hydra/usage.md) |
| | Access control | Verify the identity of model service invocations with API keys, and configure IP address or CIDR allowlists and accessible model ranges for each API key, limiting invocation sources and model access. | |
| | Quotas and rate limiting | Set Token quotas for API keys and workspaces to manage invocation usage; configure request limits within a time window per API key or workspace, and Token-based rate limiting, to control traffic and keep services stable. | |
| | Smart routing | After an application sends a request with `model=auto`, the platform can select the target model based on time, request length, or other rules; when no rule matches, a fallback model is used, helping different requests match suitable model services. | |
| | Content safety and auditing | Detect sensitive words or risk patterns in model requests and responses through gateway security policies, and block, log, or mask content according to configuration; you can also configure model allowlists or blocklists, and trace policy triggers through security audit logs. | |
| | Usage statistics | View invocation volume and input/output Token usage by API key, model, time, and other dimensions, providing a basis for service usage analysis and resource planning. | |
| **Agent Runtime and Governance** | Instance management | Create and manage supported OpenClaw instances in workspaces, and view run records, invocation volume, Token usage, error rates, and other information. | [ClawOS](../clawos/intro/index.md) |
| | Skill and network management | Organize agent skills through the Skill marketplace and management capabilities, and configure network policies to manage the network access scope of instances. | |
| | Collaboration tool integration | Support integration with Feishu (Lark) and Microsoft Teams, so business users can use agents through collaboration tools for knowledge Q&A, document processing, and development assistance. | |
| **Operations, O&M, and Security Management** | Operational insights | Aggregate compute capacity, Token output, and production health data in the cockpit; view organization usage and department quotas in enterprise mode to support resource planning. | [Business Cockpit](../crane/intro/index.md), [Insight](../insight/intro/index.md), [Global Management](../ghippo/intro/index.md), [Copilot](../copilot/index.md) |
| | Observability | Observe the platform and workloads through metrics, logs, tracing, and alerts, helping detect anomalies, analyze running status, and locate problems. | |
| | Permissions and auditing | Manage users, workspaces, and access permissions, and review key operations through audit records, supporting team collaboration and operation tracing. | |
| | Intelligent interaction | Query resource and service status and analyze running conditions through the Copilot natural language interface, and perform tasks on your behalf within the permission scope. | |
