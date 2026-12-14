# Global Management Rollback Guide

This page explains how to roll back Global Management (Ghippo) to a previous version after a failed upgrade or when a downgrade is required. A rollback interrupts services. Perform the operation during a maintenance window and back up the database first.

## Before You Start {#before-you-start}

!!! danger "Back up the database first"

    Rolling back a database is irreversible. Before you start, create full backups of the primary Ghippo database, the audit database (if enabled), and the Keycloak database, and verify that the backups can be restored. If no pre-upgrade full backup is available, manual SQL rollback is the only option and carries higher risk. Have someone familiar with the database evaluate it before proceeding.

- **Applicable scenarios:**
  This procedure applies only when Keycloak has not crossed a major version and the target version supports the current database type. For example, after Dameng DM8 support is enabled in v1.52.0, you cannot roll back to v0.51.x. If a Keycloak major-version change is involved, stop all components and restore from the full backup taken before the upgrade.
- **No database rollback needed:**
  If there are no database schema changes between the source and target versions (for example, patch updates within the same minor version, or rolling back between v0.45.x and v0.51.x), you can skip to [Step 3](#step-3-helm-upgrade).
- **Versions and images:**
  Make sure the target version's Chart and images are available in the private image registry. When running `helm upgrade`, use a Chart version without the `v` prefix for `--version`, for example `0.51.1`.

Set environment variables:

```sh
export RELEASE_NAME=ghippo
export NAMESPACE=ghippo-system
export TARGET_VERSION=0.51.1  # Replace with the target version, without the v prefix
```

## Rollback Procedure {#rollback-steps}

### 1. Scale Down the Components {#step-1-scale-down}

Scale the following three components to 0 replicas to prevent writes during the database rollback:

```sh
kubectl scale deploy -n "$NAMESPACE" \
  "${RELEASE_NAME}-apiserver" \
  "${RELEASE_NAME}-controller-manager" \
  "${RELEASE_NAME}-auditserver" \
  --replicas=0
```

Wait until all related pods have exited (checked every 5 seconds, for up to about 2 minutes). The command stops on query errors or timeout; investigate before continuing:

```sh
wait_for_pods_exit() {
  for i in $(seq 1 30); do
    pods=$(kubectl get pod -n "$NAMESPACE" -o name) || {
      echo "Failed to query pods. Check cluster connectivity and permissions." >&2
      return 1
    }
    printf '%s\n' "$pods" | grep -Eq "apiserver|controller-manager|auditserver" || return 0
    sleep 5
  done
  echo "Timed out waiting for pods to exit. Investigate before continuing." >&2
  return 1
}
wait_for_pods_exit || exit 1
```

### 2. Roll Back the Database {#step-2-rollback-database}

- **Preferred: restore the pre-upgrade backup.**
  If you have a database backup from before the upgrade, restore it directly. This is the safest option.
- **Without a pre-upgrade backup: run the rollback SQL manually (high risk).**
  Back up the current database and verify that the backup can be restored first. Then connect to the corresponding database (connection details are usually stored in the deployment credentials `Secret`), run the version-specific rollback SQL, and set the schema migration version back to the target version.

```sql
-- 1. Check the current migration version
SELECT version, dirty FROM schema_migrations;

-- 2. Run the rollback SQL from the current version to the target version
--    The exact SQL depends on the versions; the following example rolls back from v1.52.0 to v0.51.1 and only affects the primary Ghippo database
-- DROP TABLE IF EXISTS folder_users;

-- 3. Set the migration version back to the target version (works for both MySQL and PostgreSQL; set dirty to false)
UPDATE schema_migrations SET version = <target-migration-version>, dirty = false;

-- 4. Verify the result
SELECT version, dirty FROM schema_migrations;
```

!!! note "Migration version"

    `schema_migrations.version` is the database migration version and may differ from the Chart version `TARGET_VERSION`. Confirm the value in the target version's migration scripts before filling it in.

!!! note "Other databases"

    If multi-tenancy or CSP is enabled and related migrations are involved, update the `schema_migrations_csp` table as well. If the audit database was changed, run the corresponding rollback SQL there and update its migration version too.

### 3. Run helm upgrade to Switch to the Target Version {#step-3-helm-upgrade}

!!! warning "Check values"

    Export the user-supplied values first, remove parameters specific to the newer version and any manually pinned higher-version image `tag`, and then use `--reset-values -f values.yaml` so the target Chart's defaults take effect. `--reuse-values` retains the coalesced values from the last release, which can preserve older Chart defaults and high-version images and leave the rollback incomplete.

```sh
# Export user-supplied values (without --all, so Chart defaults are excluded)
helm get values "$RELEASE_NAME" -n "$NAMESPACE" -o yaml > values.yaml
```

Review and clean up `values.yaml` by removing newer-version-only parameters and high-version image tags, then run the rollback:

```sh
helm upgrade "$RELEASE_NAME" <chart-repo>/ghippo \
  --version "$TARGET_VERSION" \
  -n "$NAMESPACE" \
  --reset-values -f values.yaml \
  --wait --timeout 10m
```

`helm upgrade` restores the components scaled down in [Step 1](#step-1-scale-down) to the target version's replica counts and updates the CRD definitions managed by the Chart.

## Post-Rollback Verification {#verify-after-rollback}

1. Check pod status

    Verify that all pods are `Running` and `Ready`:

    ```sh
    kubectl get pod -n "$NAMESPACE" -o wide
    ```

2. Check image versions

    Verify that the images have been rolled back to the target version:

    ```sh
    kubectl get deploy,sts -n "$NAMESPACE" \
      -o custom-columns=KIND:.kind,NAME:.metadata.name,IMAGES:.spec.template.spec.containers[*].image
    ```

3. Check console functions

    Log in to the Global Management console and verify that login/logout, users and permissions, workspaces, audit logs, and the license page work as expected.
