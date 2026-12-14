# Rollback Guide

This page describes how to roll Billing Center (Leopard) back to a specific historical version after a failed upgrade or when a downgrade is required. Billing services will be interrupted during the rollback. Perform the operation in a maintenance window and back up the database beforehand.

## Before You Start {#before-you-start}

!!! danger "Back up the database first"

    Rolling back a database is irreversible. Back up the Leopard database completely before you start and verify that the backup can be restored. If no pre-upgrade backup is available, manual SQL rollback is the only option and carries higher risk. Have someone familiar with the database evaluate it before proceeding.

- **Database rollback not required:**
  If the source and target versions have no database schema changes, such as patch updates within the same minor version or a rollback between v0.19.x and v0.20.x, skip to [Step 3](#step-3-helm-upgrade) to run `helm upgrade`.
- **Pre-operation checks:**
  Perform the operation in a maintenance window, back up the Leopard database completely, and confirm that the target version's Chart and images are retained in the private registry.
- **Message queue:**
  During scale-down, metering messages are temporarily stored in the RabbitMQ queue and will be consumed automatically after the rollback. If the message format is incompatible between the source and target versions, check the queue backlog first.
- **Cross-version dependencies:**
  If Global Management (Ghippo) is also being rolled back, verify compatibility between the target Leopard version and the target Ghippo version.

Set environment variables:

```sh
export RELEASE_NAME=leopard
export NAMESPACE=leopard-system
export TARGET_VERSION=0.20.1  # Replace with the target version, without the v prefix
```

## Rollback Procedure {#rollback-steps}

### 1. Scale down the relevant components to 0 {#step-1-scale-down}

Scale down `apiserver` and `bill-server` first to prevent further writes while the database is rolled back:

```sh
kubectl scale deploy -n "$NAMESPACE" \
  "${RELEASE_NAME}-apiserver" \
  "${RELEASE_NAME}-bill-server" \
  --replicas=0
```

Wait until all related Pods have exited (checked every 5 seconds, for up to about 2 minutes). The command stops on query errors or timeout; investigate before continuing:

```sh
wait_for_pods_exit() {
  for i in $(seq 1 30); do
    pods=$(kubectl get pod -n "$NAMESPACE" -o name) || {
      echo "Failed to query Pods. Check cluster connectivity and permissions." >&2
      return 1
    }
    printf '%s\n' "$pods" | grep -Eq "apiserver|bill-server" || return 0
    sleep 5
  done
  echo "Timed out waiting for Pods to exit. Investigate before continuing." >&2
  return 1
}
wait_for_pods_exit || exit 1
```

### 2. Roll back the database {#step-2-rollback-database}

- **Preferred: restore the pre-upgrade database backup.**
  If a pre-upgrade backup of the Leopard database is available, restore it directly. This is the safest option.
- **Without a pre-upgrade backup: run the rollback SQL manually (high risk).**
  Back up the current database and verify that the backup can be restored first. Then connect to the Leopard database (connection details can be obtained from the deployment credentials Secret), run the version-specific rollback SQL, and change the migration version back to the target version.

```sql
-- 1. Check the current migration version
SELECT version, dirty FROM schema_migrations;

-- 2. Run the rollback SQL from the current version to the target version (version-specific)
-- <Add the rollback SQL for the target version>

-- 3. Change the migration version back to the target version (set dirty to false)
UPDATE schema_migrations SET version = <target-migration-version>, dirty = false;

-- 4. Verify the result
SELECT version, dirty FROM schema_migrations;
```

!!! note "Migration version"

    `schema_migrations.version` is the database migration version and may differ from the Chart version `TARGET_VERSION`. Confirm the value in the target version's migration scripts before updating it.

### 3. Run helm upgrade to switch to the target version {#step-3-helm-upgrade}

!!! warning "Check values"

    Export the user-supplied values first, remove parameters specific to the newer version and any manually pinned higher-version image `tag`, and then use `--reset-values -f values.yaml` so the target Chart's defaults take effect. `--reuse-values` retains the coalesced values from the last release, which can preserve older Chart defaults and high-version images and leave the rollback incomplete.

```sh
# Export user-supplied values (without --all, so Chart defaults are excluded)
helm get values "$RELEASE_NAME" -n "$NAMESPACE" -o yaml > values.yaml
```

Review and clean up `values.yaml` by removing newer-version-only parameters and high-version image tags, then run the rollback:

```sh
helm upgrade "$RELEASE_NAME" <chart-repo>/leopard \
  --version "$TARGET_VERSION" \
  -n "$NAMESPACE" \
  --reset-values -f values.yaml \
  --wait --timeout 10m
```

Running `helm upgrade` automatically restores the replica counts of `apiserver` and `bill-server`.

## Verify After Rollback {#verify-after-rollback}

1. Check Pod status

    Confirm that all Pods are `Running` and `Ready`:

    ```sh
    kubectl get pod -n "$NAMESPACE" -o wide
    ```

2. Check image versions

    Confirm that the images have been rolled back to the target version:

    ```sh
    kubectl get deploy -n "$NAMESPACE" \
      -o custom-columns=NAME:.metadata.name,IMAGES:.spec.template.spec.containers[*].image
    ```

3. Check the console

    Sign in to the Billing Center console and confirm that products/SKUs, orders, bills, wallet balance, and billing cycle status are normal.
