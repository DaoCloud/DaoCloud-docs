# Install Business Cockpit Offline

This page describes how to install or upgrade the Business Cockpit (`crane`) Helm Chart from an offline package. Use an offline package, Chart, and images matching the target architecture and version.

!!! note

    This procedure is for an independently managed Crane Helm release. For deployments managed by the platform installer, follow the [Token Factory upgrade guide](https://docs.daocloud.io/tf/install/upgrade/) or [d.run upgrade guide](https://docs.daocloud.io/drun/install/upgrade/); do not create a second release without authorization.

## Prerequisites

- Prepare Helm 3 and kubectl with access to the target Kubernetes cluster, and a node that can read the offline package. The cluster, database, and services required by Crane must already be available.
- Obtain the offline package and checksum for the target architecture. The release script produces `crane_<version>_<architecture>.tar`, containing `crane_<version>.bundle.tar`; use the actual delivered filenames.
- Confirm the release name, namespace, and configuration. The examples use `crane` and `crane-system`; for an upgrade, use the existing name and namespace, which you can find with `helm list -A`.
- Prepare database connections, image pull credentials, and other environment-specific settings. Create a database DSN Secret in the release namespace and reference it with `global.existingSecret` to avoid putting credentials in values files or command lines. Depending on the enabled features, prepare `hydra.dsn`, `keycloak.dsn`, `ghippo.dsn`, `crane.dsn`, and, when Leopard is enabled, `leopard.dsn` and `admin-leopard.dsn`. Use the delivered Chart version as the authority for DSNs and dependencies.

1. Verify and extract the outer package from its directory. Replace the filenames with the delivered names.

    ```shell
    shasum -a 512 -c crane_<version>_<architecture>_checksum.sha512sum
    tar -xf crane_<version>_<architecture>.tar
    ```

    The filename in the checksum file must match the offline package. Do not proceed if verification fails.

2. Note the directory containing the extracted bundle. The examples below use `./crane_<version>_<architecture>`.

## Load the Images and Chart

Choose one of the following methods. If an image registry is available, charts-syncer is recommended.

### Sync with charts-syncer

On a node that can access the target image registry, create `load-image.yaml`. Replace the placeholders with actual values; relative paths are resolved from the directory where you run the command. Restrict access to the credentials file and dispose of it securely after use.

=== "Helm repository"

    ```yaml title="load-image.yaml"
    source:
      intermediateBundlesPath: ./crane_<version>_<architecture>
    target:
      containerRegistry: <image-registry-address>
      containerRepository: <image-registry-project-and-path>
      repo:
        kind: HARBOR
        url: <helm-repository-url>
        auth:
          username: <helm-repository-username>
          password: <helm-repository-password>
      containers:
        auth:
          username: <image-registry-username>
          password: <image-registry-password>
    ```

=== "Local Chart package"

    ```yaml title="load-image.yaml"
    source:
      intermediateBundlesPath: ./crane_<version>_<architecture>
    target:
      containerRegistry: <image-registry-address>
      containerRepository: <image-registry-project-and-path>
      repo:
        kind: LOCAL
        path: ./local-repo
      containers:
        auth:
          username: <image-registry-username>
          password: <image-registry-password>
    ```

Run the sync and confirm that all Charts and images were uploaded or exported successfully:

```shell
charts-syncer sync --config load-image.yaml
```

For a Helm repository, add the target repository and select the synced Chart version:

```shell
helm repo add crane-offline <helm-repository-url>
helm repo update crane-offline
helm search repo crane-offline/crane --versions
```

If authentication is required, configure Helm repository authentication according to your security requirements. Alternatively, use the Chart package generated in `./local-repo`.

### Import with Docker or containerd

Extract the bundle into a separate directory to avoid overwriting existing files:

```shell
mkdir crane-bundle
tar -xf ./crane_<version>_<architecture>/crane_<version>.bundle.tar -C crane-bundle
```

Confirm that the extracted files include `images.tar` and `original-chart`, then import the images on every node that may run Crane workloads or Helm hooks:

=== "Docker"

    ```shell
    docker load -i crane-bundle/images.tar
    ```

=== "containerd"

    ```shell
    ctr -n k8s.io images import crane-bundle/images.tar
    ```

Use `original-chart` as the original Chart in the following Helm commands. Ensure image names and tags on the nodes match the rendered Chart; retag them with the container runtime if necessary. Also confirm that the image pull policies permit locally loaded images.

## Configure the Chart

Select the Chart from the previous step: the synced local Chart package, `crane-offline/crane`, or `original-chart` from the bundle. The following commands use environment variables; replace the values with your own. When using a Helm repository, also pin the target Chart version.

```shell
export RELEASE=crane
export NAMESPACE=crane-system
export CHART=<Chart-package-path-or-crane-offline/crane>
```

Prepare `values.yaml` for the target Chart version, including database, service dependency, registry, and image pull settings. To use the DSN Secret created earlier, set:

```yaml
global:
  existingSecret: crane-db-dsns
```

The Secret must be in the release namespace. If the namespace does not exist, create it before creating the Secret.

!!! important

    `global.imageRegistry` overrides the registry for Dashboard, Admin, collector, migrations, and Cube, but Cube Store uses `cubeStore.image.registry` and the install hook uses `installHook.image.registry` independently. After syncing, check each registry, repository, and tag against the actual destination; do not assume that changing only `global.imageRegistry` covers every image. Image lists and settings depend on the Chart version.

Before deploying, inspect the rendered images and ensure that each image is available in the target registry or on every applicable node, and matches the Chart version and node architecture:

```shell
helm template "$RELEASE" "$CHART" -n "$NAMESPACE" -f values.yaml | grep 'image:'
```

When using a Helm repository, add `--version <Chart-version>` to this command and the subsequent Helm commands. Do not commit values or rendered output containing credentials.

## Install or Upgrade

=== "First installation"

    Confirm there are no conflicting resources or release in the namespace and that configuration and Secrets are ready, then run:

    ```shell
    helm install "$RELEASE" "$CHART" -n "$NAMESPACE" -f values.yaml --wait
    ```

    If an install hook fails, inspect the Job logs and resources created so far. After resolving the cause, remove the failed release and run a fresh `helm install`. Do not retry the initial installation with `helm upgrade --install`.

=== "Upgrade"

    1. Back up the database, current Chart, and user values. Protect the backups because they may contain sensitive information:

        ```shell
        helm get values "$RELEASE" -n "$NAMESPACE" -o yaml > crane-values-backup.yaml
        helm history "$RELEASE" -n "$NAMESPACE"
        ```

    2. Merge the required existing settings into the new version's `values.yaml`; check resource names and external Service references. If the `<name>-resource-cost` ConfigMap name changes, back up and migrate the existing configuration to the new name, then verify its content and ownership before upgrading. If the old Dashboard performs built-in aggregation, stop it during a maintenance window and wait for backfill and scheduled jobs to finish before starting the new collector. Preserve historical data and checkpoints. If the old `aggregate_checkpoint` table is still in use, assess and manually migrate it to `tf_checkpoint_record`; progress is not inherited automatically. Stop old writers before other incompatible migrations as well.

    3. Upgrade the release:

        ```shell
        helm upgrade "$RELEASE" "$CHART" -n "$NAMESPACE" -f values.yaml --wait
        ```

The current Crane Chart uses Helm hooks for initialization and database migration. Do not replace Helm installation or upgrade with `helm template` followed by `kubectl apply`. Migrations and services must connect to the same MySQL primary instance, and the database account must have the required migration privileges. Before upgrading, check the target version's migration guidance and compatibility with the previous version.

!!! warning

    MySQL DDL can be partially committed. If migration fails, inspect the Job logs and database state; restore from backup or repair manually as needed before retrying. Helm rollback cannot automatically undo database changes. Before rolling back, stop the collector and wait for in-flight aggregation to finish; verify that the old version is compatible with the current database, or restore the database manually first.

## Verify

```shell
helm status "$RELEASE" -n "$NAMESPACE"
kubectl get deployments,pods,jobs,services -n "$NAMESPACE"
```

Confirm that the relevant workloads are ready and failed hook Jobs or Pods have no image pull or database connection errors. Check the collector logs and checkpoint progress, then access Business Cockpit through the platform. For failures, inspect the relevant Pod or Job with `kubectl describe` and `kubectl logs`.
