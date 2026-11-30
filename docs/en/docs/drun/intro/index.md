---
hide:
  - toc
---

# d.run AI OS

**d.run AI OS** is an enterprise-oriented AI infrastructure and service platform that connects compute, models, and applications. Built on Kubernetes, the platform uniformly manages heterogeneous compute and GPU resources, and provides capabilities such as AI development and training, model deployment and inference, Token governance, and agent runtime. With operations and O&M assurance running through the entire lifecycle, it helps enterprises turn raw compute into usable, manageable, and operable AI services.

<!-- ![d.run AI OS architecture](images/drun-architecture.svg) English diagram pending -->

Through heterogeneous pooling and optimized scheduling, the platform improves compute utilization; through inference engine optimization, PD disaggregation, KV Cache management, and other techniques, it improves inference efficiency. Combined with usage statistics, smart routing, traffic control, and content safety, the platform delivers Token governance. It also provides model services such as the model plaza, API compatibility, and smart routing to support upper-layer applications such as agents and knowledge bases, helping enterprises carry diverse AI business scenarios on a unified platform.

## Use Cases

=== "Unified AI Compute and Development Platform"

    Integrate clusters and create resource pools and queues to allocate development, training, and inference resources for multiple teams, centrally manage AI infrastructure, and reduce the management burden caused by scattered construction and idle resources.

    <!-- ![Unified AI compute and development platform scenario](images/scenario-compute-v3.svg) English diagram pending -->

=== "Enterprise-scale Model Services"

    Select and deploy models through the model plaza and provide a unified model invocation entry for business systems, managing service access with API keys, quotas and rate limits, and usage statistics.

    <!-- ![Enterprise-scale model services scenario](images/scenario-model-service-v5.svg) English diagram pending -->

=== "High-performance Inference and Business Applications"

    Combine multi-node, multi-GPU deployment with inference acceleration to support high-concurrency, long-context, or larger models, serving knowledge bases, agents, and other business applications.

    <!-- ![High-performance inference and business application scenario](images/scenario-inference-v5.svg) English diagram pending -->

=== "Enterprise Agents and Knowledge Services"

    Run agents with model services and ClawOS, manage instances, Skills, and network access policies, and deliver knowledge Q&A, document processing, and other capabilities through collaboration tools.

    <!-- ![Enterprise agent and knowledge service scenario](images/scenario-agent-v4.svg) English diagram pending -->

=== "AI Usage and Operations Management"

    With usage statistics, the cockpit, and observability, view resource usage, model invocations, and Token consumption to support resource planning, usage management, and troubleshooting.

    <!-- ![AI usage and operations management scenario](images/scenario-operations-v3.svg) English diagram pending -->

## Product Advantages

| Advantage | Description |
| :--- | :--- |
| Unified heterogeneous compute for multi-team sharing | Centrally manage different clusters and heterogeneous GPU resources, and allocate resources for development, training, and inference tasks through resource pools and queues, reducing the management burden caused by scattered construction and idle resources |
| Optimized inference pipeline for greater service capacity | Combine inference engine, distributed inference, and cache optimizations to evaluate and tune different models and workloads, balancing throughput, latency, and resource usage |
| Unified model services to lower integration barriers | Through the model plaza, deployment configuration, and compatible APIs, help enterprises turn open-source and in-house models into invocable services, providing a unified entry for multiple business teams |
| Governed invocations and usage for security and control | Through access permissions, quotas and rate limits, content safety, usage statistics, and auditing, help enterprises manage the invocation and usage of model services |
| Integrated operations and O&M for continuous optimization | Combine the cockpit, observability, and Copilot to help administrators understand how compute and model services are running, supporting resource planning, anomaly troubleshooting, and daily operations |
