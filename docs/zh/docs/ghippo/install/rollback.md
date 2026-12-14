# 全局管理回滚操作指南

本页说明如何在升级失败或需要降级时，将全局管理（Ghippo）回退到指定的历史版本。回退会中断服务，请在维护窗口内操作，并先完成数据库备份。

## 操作前检查 {#before-you-start}

!!! danger "先备份数据库"

    回退数据库属于不可逆操作。请在操作前对 Ghippo 主库、审计库（如启用）以及 Keycloak 数据库做完整备份，并确认备份可恢复。若没有升级前的全库备份，只能通过手动 SQL 回退，风险更高，请由熟悉数据库的人员评估后操作。

- **适用范围：**
  本流程仅适用于 Keycloak 未跨大版本、且目标版本支持当前数据库类型的场景。例如 v1.52.0 启用达梦 DM8 后，不可回退至 v0.51.x；跨 Keycloak 大版本时，需要停掉全部组件，并通过升级前的全库备份恢复。
- **无需回退数据库：**
  若源版本与目标版本之间没有数据库表结构变更（如同一小版本内的补丁更新，或 v0.45.x 至 v0.51.x 区间内互回），可直接跳到[步骤 3](#step-3-helm-upgrade)。
- **版本与镜像：**
  确认私有镜像仓库中保留目标版本的 Chart 与镜像。执行 `helm upgrade` 时，`--version` 使用不带 `v` 前缀的 Chart 版本号，例如 `0.51.1`。

设置环境变量：

```sh
export RELEASE_NAME=ghippo
export NAMESPACE=ghippo-system
export TARGET_VERSION=0.51.1  # 请替换为目标版本，不带 v 前缀
```

## 回滚步骤 {#rollback-steps}

### 1. 缩容相关组件 {#step-1-scale-down}

将以下三个组件的副本数缩为 0，避免回退数据库时仍有写入：

```sh
kubectl scale deploy -n "$NAMESPACE" \
  "${RELEASE_NAME}-apiserver" \
  "${RELEASE_NAME}-controller-manager" \
  "${RELEASE_NAME}-auditserver" \
  --replicas=0
```

等待相关 Pod 全部退出（每 5 秒检查一次，最多约 2 分钟）。查询失败或超时会中止，请排查后再继续：

```sh
wait_for_pods_exit() {
  for i in $(seq 1 30); do
    pods=$(kubectl get pod -n "$NAMESPACE" -o name) || {
      echo "查询 Pod 失败，请先排查集群连接与权限" >&2
      return 1
    }
    printf '%s\n' "$pods" | grep -Eq "apiserver|controller-manager|auditserver" || return 0
    sleep 5
  done
  echo "等待超时，相关 Pod 仍未退出，请排查后再继续" >&2
  return 1
}
wait_for_pods_exit || exit 1
```

### 2. 回退数据库 {#step-2-rollback-database}

- **优先：恢复升级前备份。**
  如果有升级前的数据库备份，直接恢复备份即可，这是最稳妥的方式。
- **无升级前备份时：手动执行回退 SQL（高风险）。**
  先备份当前数据库并确认可恢复，再连接对应数据库（连接信息通常保存在部署凭据 `Secret` 中），按目标版本执行相应的回退 SQL，并将迁移版本号改回目标版本。

```sql
-- 1. 查看当前迁移版本
SELECT version, dirty FROM schema_migrations;

-- 2. 执行当前版本到目标版本的回退 SQL
--    按具体版本确定，以下以 v1.52.0 -> v0.51.1 为例，仅操作 ghippo 主库
-- DROP TABLE IF EXISTS folder_users;

-- 3. 将迁移版本号回退到目标版本（MySQL 和 PostgreSQL 通用，dirty 填 false）
UPDATE schema_migrations SET version = <目标迁移版本号>, dirty = false;

-- 4. 确认结果
SELECT version, dirty FROM schema_migrations;
```

!!! note "迁移版本号"

    `schema_migrations.version` 是数据库迁移版本号，不一定等于 Chart 版本 `TARGET_VERSION`。请从目标版本的迁移脚本中确认后再填写。

!!! note "其他数据库"

    如果启用了多租户或 CSP 且涉及相关迁移，需同步处理 `schema_migrations_csp` 表；如果审计库发生变更，还需在审计库中执行对应的回退 SQL 并更新迁移版本号。

### 3. 执行 helm upgrade 切回目标版本 {#step-3-helm-upgrade}

!!! warning "检查 values"

    先导出用户自定义 values，删除其中新版本独有的参数和手动固定的高版本镜像 `tag`，再使用 `--reset-values -f values.yaml`，让目标 Chart 的默认值生效。`--reuse-values` 会沿用上次 release 的 coalesced values，可能残留旧 Chart 的默认值和高版本镜像，导致回退不彻底。

```sh
# 导出用户自定义 values（不加 --all，不含 Chart 默认值）
helm get values "$RELEASE_NAME" -n "$NAMESPACE" -o yaml > values.yaml
```

检查并清理 `values.yaml`，删除新版本独有的参数和高版本镜像 `tag` 后，执行回退：

```sh
helm upgrade "$RELEASE_NAME" <chart-repo>/ghippo \
  --version "$TARGET_VERSION" \
  -n "$NAMESPACE" \
  --reset-values -f values.yaml \
  --wait --timeout 10m
```

`helm upgrade` 会把[步骤 1](#step-1-scale-down) 中缩容的组件恢复为目标版本的副本数，并同步更新由 Chart 管理的 CRD 定义。

## 回滚后验证 {#verify-after-rollback}

1. 检查 Pod 状态

    确认所有 Pod 处于 `Running` 且 `Ready`：

    ```sh
    kubectl get pod -n "$NAMESPACE" -o wide
    ```

2. 检查镜像版本

    确认镜像已回退到目标版本：

    ```sh
    kubectl get deploy,sts -n "$NAMESPACE" \
      -o custom-columns=KIND:.kind,NAME:.metadata.name,IMAGES:.spec.template.spec.containers[*].image
    ```

3. 检查控制台功能

    登录全局管理控制台，确认登录/登出、用户与权限、工作空间、审计日志和许可证页面均正常。
