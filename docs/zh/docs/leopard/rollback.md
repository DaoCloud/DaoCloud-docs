# 回滚操作指南

本页说明如何在升级失败或需要降级时，将费用中心（Leopard）回退到指定的历史版本。回退期间计费服务会中断，请在维护窗口内操作，并在操作前完成数据库备份。

## 注意事项 {#before-you-start}

!!! danger "先备份数据库"

    回退数据库属于不可逆操作。操作前必须对 Leopard 数据库做一次完整备份，并确认备份可恢复。若没有升级前的备份，只能通过手动 SQL 回退，风险更高，请由熟悉数据库的人员评估后操作。

- **无需回退数据库：**
  若源版本与目标版本之间无数据库表结构变更（如同一小版本内的补丁更新，或 v0.19.x 与 v0.20.x 之间），可直接跳到[步骤 3](#step-3-helm-upgrade)执行 `helm upgrade`。
- **操作前准备：**
  请在维护窗口内操作，并提前对 Leopard 数据库做完整备份；确认私有仓库中保留目标版本的 Chart 与镜像。
- **消息队列说明：**
  缩容期间计量消息会暂存在 RabbitMQ 队列中，待回退完成后服务自动恢复消费；如回退前后消息格式不兼容，请先确认队列积压情况。
- **跨版本依赖：**
  若本次同时[回退全局管理（Ghippo）](../ghippo/install/rollback.md)，请先确认 Leopard 目标版本与 Ghippo 目标版本的兼容性。

设置环境变量：

```sh
export RELEASE_NAME=leopard
export NAMESPACE=leopard-system
export TARGET_VERSION=0.20.1  # 请替换为目标版本号，不带 v 前缀
```

## 回滚步骤 {#rollback-steps}

### 1. 缩容相关组件副本为 0 {#step-1-scale-down}

先将 `apiserver` 与 `bill-server` 缩容，避免回退数据库时仍有写入：

```sh
kubectl scale deploy -n "$NAMESPACE" \
  "${RELEASE_NAME}-apiserver" \
  "${RELEASE_NAME}-bill-server" \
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
    printf '%s\n' "$pods" | grep -Eq "apiserver|bill-server" || return 0
    sleep 5
  done
  echo "等待超时，相关 Pod 仍未退出，请排查后再继续" >&2
  return 1
}
wait_for_pods_exit || exit 1
```

### 2. 回退数据库 {#step-2-rollback-database}

- **优先：恢复升级前的数据库备份。**
  如果有升级前的 Leopard 数据库备份，直接恢复备份即可，这是最稳妥的方式。
- **无升级前备份时：手动执行回退 SQL（高风险）。**
  先备份当前数据库并确认可恢复，再连接 Leopard 数据库（连接信息可从部署凭据 Secret 中获取），按具体版本执行回退 SQL，并将迁移版本号改回目标版本。

```sql
-- 1. 查看当前迁移版本
SELECT version, dirty FROM schema_migrations;

-- 2. 执行当前版本到目标版本的回退 SQL（按具体版本确定）
-- <待按目标版本补充的回退 SQL>

-- 3. 将迁移版本号回退到目标版本（dirty 填 false）
UPDATE schema_migrations SET version = <目标迁移版本号>, dirty = false;

-- 4. 确认结果
SELECT version, dirty FROM schema_migrations;
```

!!! note "迁移版本号"

    `schema_migrations.version` 是数据库迁移版本号，不一定等于 Chart 版本 `TARGET_VERSION`。请从目标版本的迁移脚本中确认后再填写。

### 3. 执行 helm upgrade 切回目标版本 {#step-3-helm-upgrade}

!!! warning "检查 values"

    先导出用户自定义 values，删除其中新版本独有的参数和手动固定的高版本镜像 `tag`，再使用 `--reset-values -f values.yaml`，让目标 Chart 的默认值生效。`--reuse-values` 会沿用上次 release 的 coalesced values，可能残留旧 Chart 的默认值和高版本镜像，导致回退不彻底。

```sh
# 导出用户自定义 values（不加 --all，不含 Chart 默认值）
helm get values "$RELEASE_NAME" -n "$NAMESPACE" -o yaml > values.yaml
```

检查并清理 `values.yaml`，删除新版本独有的参数和高版本镜像 `tag` 后，执行回退：

```sh
helm upgrade "$RELEASE_NAME" <chart-repo>/leopard \
  --version "$TARGET_VERSION" \
  -n "$NAMESPACE" \
  --reset-values -f values.yaml \
  --wait --timeout 10m
```

使用 `helm upgrade` 会自动恢复 `apiserver` 与 `bill-server` 的副本数。

## 回滚后验证 {#verify-after-rollback}

1. 检查 Pod 状态

    确认所有 Pod 处于 `Running` 且 `Ready`：

    ```sh
    kubectl get pod -n "$NAMESPACE" -o wide
    ```

2. 检查镜像版本

    确认镜像已回退到目标版本：

    ```sh
    kubectl get deploy -n "$NAMESPACE" \
      -o custom-columns=NAME:.metadata.name,IMAGES:.spec.template.spec.containers[*].image
    ```

3. 检查控制台功能

    登录计费控制台，确认商品/SKU、订单、账单、钱包余额及周期计费状态均正常。
