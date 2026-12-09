# 离线部署驾驶舱

本文介绍如何使用驾驶舱（Crane）离线包安装或升级 Helm Chart。请使用与目标环境架构和目标版本匹配的离线包、Chart 和镜像。

!!! note

    此流程适用于单独管理的 Crane Helm release。平台安装器管理的部署请遵循 [Token 工厂升级文档](https://docs.daocloud.io/tf/install/upgrade/)或 [d.run 升级文档](https://docs.daocloud.io/drun/install/upgrade/)，不要擅自创建第二个 release。

## 准备工作

- 准备能够访问目标 Kubernetes 集群的 Helm 3 和 kubectl，以及能够读取离线包的节点。集群、数据库及 Crane 依赖的服务应已就绪。
- 准备对应架构的离线包和校验文件。发布脚本生成的包名格式为 `crane_<版本>_<架构>.tar`，其中包含 `crane_<版本>.bundle.tar`；以实际交付的文件名为准。
- 确认安装或升级使用的 release 名称、命名空间和配置。示例使用 `crane` 和 `crane-system`；升级时必须使用已有的名称和命名空间，可通过 `helm list -A` 确认。
- 准备数据库连接、镜像拉取凭据及其他环境特定配置。建议在 release 命名空间预先创建数据库 DSN Secret，通过 `global.existingSecret` 引用，避免将凭据写入 values 文件或命令行。按实际启用的功能准备 Secret 中的 `hydra.dsn`、`keycloak.dsn`、`ghippo.dsn`、`crane.dsn`，以及启用 Leopard 时所需的 `leopard.dsn` 和 `admin-leopard.dsn`。数据库 DSN 和其他依赖配置应以交付版本的 Chart 为准。

1. 在离线包所在目录校验文件，并解压外层包。将文件名替换为实际名称。

    ```shell
    shasum -a 512 -c crane_<版本>_<架构>_checksum.sha512sum
    tar -xf crane_<版本>_<架构>.tar
    ```

    校验文件中的文件名应与实际离线包一致；校验失败时不要继续。

2. 记录解压后的 bundle 所在目录。后文以 `./crane_<版本>_<架构>` 为例。

## 加载镜像和 Chart

任选以下一种方式。存在可访问的镜像仓库时，推荐使用 charts-syncer。

### 使用 charts-syncer 同步

在能访问目标镜像仓库的节点上创建 `load-image.yaml`。将占位符替换为实际值；相对路径相对于执行命令的目录。凭据文件应限制读取权限，使用后安全处理。

=== "Helm 仓库"

    ```yaml title="load-image.yaml"
    source:
      intermediateBundlesPath: ./crane_<版本>_<架构>
    target:
      containerRegistry: <镜像仓库地址>
      containerRepository: <镜像仓库项目及路径>
      repo:
        kind: HARBOR
        url: <Helm仓库地址>
        auth:
          username: <Helm仓库用户名>
          password: <Helm仓库密码>
      containers:
        auth:
          username: <镜像仓库用户名>
          password: <镜像仓库密码>
    ```

=== "本地 Chart 包"

    ```yaml title="load-image.yaml"
    source:
      intermediateBundlesPath: ./crane_<版本>_<架构>
    target:
      containerRegistry: <镜像仓库地址>
      containerRepository: <镜像仓库项目及路径>
      repo:
        kind: LOCAL
        path: ./local-repo
      containers:
        auth:
          username: <镜像仓库用户名>
          password: <镜像仓库密码>
    ```

执行同步，并确认输出中的 Chart 和镜像均已成功上传或导出：

```shell
charts-syncer sync --config load-image.yaml
```

使用 Helm 仓库时，添加目标仓库并选择同步的 Chart 版本：

```shell
helm repo add crane-offline <Helm仓库地址>
helm repo update crane-offline
helm search repo crane-offline/crane --versions
```

仓库需要认证时，请按环境的安全要求配置 Helm 仓库认证。也可以使用 `./local-repo` 中同步生成的 Chart 包。

### 使用 Docker 或 containerd 导入

在单独的目录中解压 bundle，避免覆盖已有文件：

```shell
mkdir crane-bundle
tar -xf ./crane_<版本>_<架构>/crane_<版本>.bundle.tar -C crane-bundle
```

确认解压结果中的 `images.tar` 和 `original-chart`，再在每个可能运行 Crane 工作负载或 Helm hook 的节点上导入镜像：

=== "Docker"

    ```shell
    docker load -i crane-bundle/images.tar
    ```

=== "containerd"

    ```shell
    ctr -n k8s.io images import crane-bundle/images.tar
    ```

`original-chart` 为原始 Chart，可在后续 Helm 命令中使用。确保节点上的镜像名称、标签和 Chart 渲染结果一致；如需重打标签，请按实际容器运行时操作。还应确认镜像拉取策略允许使用本地镜像。

## 配置 Chart

选择上一步得到的 Chart：使用同步后的本地 Chart 包、`crane-offline/crane`，或 bundle 中的 `original-chart`。以下命令使用环境变量指定目标；替换为实际值，若使用 Helm 仓库还应固定目标 Chart 版本。

```shell
export RELEASE=crane
export NAMESPACE=crane-system
export CHART=<Chart包路径或crane-offline/crane>
```

根据目标版本的 Chart 准备 `values.yaml`，填写数据库、依赖服务、镜像仓库和镜像拉取配置。使用已创建的 DSN Secret 时，在 values 中设置：

```yaml
global:
  existingSecret: crane-db-dsns
```

Secret 必须与 release 位于同一命名空间。若该命名空间尚不存在，须先创建，再创建 Secret。

!!! important

    `global.imageRegistry` 覆盖 Dashboard、Admin、collector、migrations 和 Cube 的镜像仓库，但 Cube Store 的 `cubeStore.image.registry` 和安装 hook 的 `installHook.image.registry` 独立配置。同步镜像后，应根据实际目标路径逐项核对仓库、repository 和 tag；不要假定只修改 `global.imageRegistry` 就能覆盖所有镜像。不同版本的镜像清单和配置以对应 Chart 为准。

部署前检查最终渲染的镜像，确认每个镜像在目标仓库或各节点上可用，且与 Chart 版本及节点架构匹配：

```shell
helm template "$RELEASE" "$CHART" -n "$NAMESPACE" -f values.yaml | grep 'image:'
```

使用 Helm 仓库时，将目标版本的 `--version <Chart版本>` 加到上述命令和后续 Helm 命令中。请勿将包含凭据的 values 或渲染结果提交到版本库。

## 安装或升级

=== "首次安装"

    确认命名空间中不存在同名或冲突的资源，并已准备好配置和 Secret，然后执行：

    ```shell
    helm install "$RELEASE" "$CHART" -n "$NAMESPACE" -f values.yaml --wait
    ```

    安装 hook 失败后，先检查 Job 日志和已创建的资源；处理原因后清理失败的 release，再重新执行 `helm install`。不要直接用 `helm upgrade --install` 重试首次安装。

=== "升级"

    1. 备份数据库、当前 Chart 和用户配置，妥善保管可能包含敏感信息的备份：

        ```shell
        helm get values "$RELEASE" -n "$NAMESPACE" -o yaml > crane-values-backup.yaml
        helm history "$RELEASE" -n "$NAMESPACE"
        ```

    2. 将必要的原有配置合并到新版本的 `values.yaml`，核对资源名称及外部 Service 引用。如果 `<name>-resource-cost` ConfigMap 的名称发生变化，先备份并将原有配置迁移到新名称，核对内容和资源所有权后再升级。若旧版 Dashboard 承担内置聚合，先在维护窗口停止旧 Dashboard，等待回补和定时任务退出，再启动新 collector；保留历史数据和 checkpoint。若仍使用旧 `aggregate_checkpoint` 表，须先评估并手工迁移至 `tf_checkpoint_record`，新表不会自动继承旧进度。其他不兼容的迁移也应先停止旧写入者。

    3. 执行升级：

        ```shell
        helm upgrade "$RELEASE" "$CHART" -n "$NAMESPACE" -f values.yaml --wait
        ```

当前 Crane Chart 使用 Helm hook 执行初始化和数据库迁移；不要用 `helm template` 后直接 `kubectl apply` 代替 Helm 安装或升级。迁移与服务必须连接同一 MySQL 主实例，数据库账号须具备迁移所需权限。升级前请核对目标版本的迁移说明和与旧版本的兼容性。

!!! warning

    MySQL DDL 可能部分提交。迁移失败时，检查 Job 日志和数据库状态，必要时从备份恢复或人工修复后再重试；Helm 回滚不能自动撤销数据库变更。回滚前应先停止 collector 并等待在途聚合退出，确认旧版与当前数据库兼容，或先人工恢复数据库。

## 验证

```shell
helm status "$RELEASE" -n "$NAMESPACE"
kubectl get deployments,pods,jobs,services -n "$NAMESPACE"
```

确认相关工作负载就绪，失败的 hook Job 和 Pod 无镜像拉取或数据库连接错误。检查 collector 日志及 checkpoint 是否持续推进，并通过平台入口访问驾驶舱。若安装失败，使用 `kubectl describe` 和 `kubectl logs` 检查对应 Pod 或 Job。
