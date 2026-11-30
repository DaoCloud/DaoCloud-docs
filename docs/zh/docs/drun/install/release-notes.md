# d.run AI 安装器 Release Notes

本页列出 d.run AI 安装器的 Release Notes，便于您了解各版本的演进路径和特性变化。

## 2026-10-31

### v0.46.0

- **新增** 支持 SUSE SLES 15 SP7 系统部署 
- **新增** 支持 openEuler 24.03 LTS 系统部署 
- **新增** 支持同一个 managed-clusters Git 仓库管理多个子集群
- **新增** 支持 GitOps 模式使用外接 GitLab 
- **新增** 支持 Baize Agent、Skoala Agent、Insight Agent GitOps 模式
- **修复** Kpanda MySQL 的 pvcSizeClusterPedia 配置不生效的问题
- **修复** 前置工具使用硬链接导致跨文件系统安装失败的问题
- **修复** GitOps 首次安装 Ghippo 时管理员默认值与 Helm 不一致的问题
- **修复** 火种升级时 Kubean 组件未生效的问题，并在 Token Factory manifest 中默认启用 Kubean

## 2026-09-30

### v0.45.0

- **新增** 支持 Zestu GitOps 安装模式
- **新增** 支持 Skoala GitOps 安装模式
- **新增** 支持 Agent 组件 GitOps 安装模式
- **新增** 支持 Copilot 安装、GitOps 安装模式和 ExistingSecret
- **新增** 支持 Insight 使用 ExistingSecret
- **新增** 支持 Ghippo 凭证使用 Existing Secret
- **修复** 离线镜像导入使用不兼容的 --local 参数导致安装失败问题
- **修复** Kind 使用 Podman 时 Service Unit 启动失败问题
- **修复** 升级 Redis Cluster Operator 时 kubectl 镜像仓库配置未同步问题

## 2026-08-31

### v0.44.0

- **新增** 支持 gitops 模式部署的基础框架功能
- **新增** 支持 gitops 模式组件最小化部署
- **修复** 修复火种镜像串行检测问题 #3447
- **修复** 修复 helm rollback 进程卡死问题 #3461

## 2026-07-31

### v0.43.0

- **新增** 支持离线镜像的 clean 能力
- **新增** agentclaw 组件进入安装器
- **优化** metallb 负载均衡模式下，ES、Kafka 复用 insightVip 对外暴露，不再降级使用节点 IP
- **修复** 通过脚本导入镜像时 OCI 索引解析失败、镜像漏采集问题

## 2026-06-30

### v0.42.0

- **新增** 支持生成 token 工厂模式的 manifest 配置
- **新增** 支持从 deployment 中解析 mgr 镜像标签
- **优化** kube_version 更新到 v1.35.5
- **优化** 支持 RHEL10 离线 os pkg 依赖
- **修复** argocd 镜像离线化问题
