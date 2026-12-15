# Offline Upgrade of Cluster Inspection Module

This page explains how to install or upgrade the cluster inspection module after [downloading it from the Download Center](https://docs.daocloud.io/en/download/modules/kcollie/).

!!! info

    The term __kcollie__ mentioned in the following commands or scripts is the internal development codename for the cluster inspection module.

## Loading Images from the Downloaded Package

You can load the images in one of the following two ways. If there is an image repository in your environment, it is recommended to choose chart-syncer to synchronize the images to the image repository as it is more efficient and convenient.

#### Option 1: Synchronize Images with chart-syncer

Using chart-syncer, you can upload the charts from the downloaded package along with their dependent image packages to the image repository and Helm repository used by the installer.

First, locate a node (such as a spark node) that can connect to both the image repository and the Helm repository. On this node, create a __load-image.yaml__ configuration file and fill in the necessary information about the image repository and the Helm repository.

1. Create __load-image.yaml__ file.

    !!! note

        All parameters in this YAML file are mandatory.

    === "Helm repo already added"

        If a chart repo is already installed in the current environment, chart-syncer also supports exporting the chart as a tgz file.

        ```yaml title="load-image.yaml"
        source:
          intermediateBundlesPath: kcollie # Path where the __load-image.yaml__ file is executed on the node.
        target:
          containerRegistry: 10.16.10.111 # Image repository address
          containerRepository: release.daocloud.io/kcollie # Image repository path
          repo:
            kind: HARBOR # Helm Chart repository type
            url: http://10.16.10.111/chartrepo/release.daocloud.io # Helm repository address
            auth:
              username: "admin" # Image repository username
              password: "Harbor12345" # Image repository password
          containers:
            auth:
              username: "admin" # Helm repository username
              password: "Harbor12345" # Helm repository password
        ```

    === "Helm repo not added"

        If there is no helm repo added on the current node, chart-syncer also supports exporting the chart as a tgz file and storing it in the specified path.

        ```yaml title="load-image.yaml"
        source:
          intermediateBundlesPath: kcollie # Path where the __load-image.yaml__ file is executed on the node.
        target:
          containerRegistry: 10.16.10.111 # Image repository URL
          containerRepository: release.daocloud.io/kcollie # Image repository path
          repo:
            kind: LOCAL
            path: ./local-repo # Local path to the chart
          containers:
            auth:
              username: "admin" # Image repository username
              password: "Harbor12345" # Image repository password
        ```

2. Run the command to synchronize the images.

    ```shell
    charts-syncer sync --config load-image.yaml
    ```

#### Option 2: Load Images using Docker or containerd

Unzip and load the image files.

1. Extract the outer archive.

    ```shell
    tar xvf kcollie.amd64.tar
    ```

    This produces `kcollie.bundle.tar`.

2. Extract the bundle.

    ```shell
    tar xvf kcollie.bundle.tar
    ```

    After successful extraction, you will have three files:

    - hints.yaml
    - images.tar
    - original-chart

3. Load the images from the tar file into Docker or containerd.

    === "Docker"

        ```shell
        docker load -i images.tar
        ```

    === "containerd"

        ```shell
        ctr -n k8s.io image import images.tar
        ```

!!! note

    Each node needs to perform Docker or containerd image loading operation.
    After the loading is complete, tag the images to match the registry and repository used during installation.

## Upgrade

There are two upgrade methods. You can choose the corresponding upgrade approach based on the prerequisite operations:

=== "Upgrade via helm repo"

    1. Check if the cluster inspection Helm repository exists.

        ```shell
        helm repo list | grep kcollie
        ```

        If the result is empty or shows the following prompt, proceed to the next step; otherwise, skip the next step.

        ```none
        Error: no repositories to show
        ```

    2. Add the cluster inspection Helm repository.

        ```shell
        helm repo add kcollie http://{harbor url}/chartrepo/{project}
        ```

    3. Update the cluster inspection Helm repository.

        ```shell
        helm repo update kcollie
        ```

    4. Select the version of cluster inspection module you want to install (it is recommended to install the latest version).

        ```shell
        helm search repo kcollie/kcollie --versions
        ```

        ```none
        [root@master ~]# helm search repo kcollie/kcollie --versions
        NAME                   CHART VERSION  APP VERSION  DESCRIPTION
        kcollie/kcollie  0.20.0          v0.20.0       A Helm chart for kcollie
        ...
        ```

    5. Backup `--set` parameters.

        Before upgrading the cluster inspection module, it is recommended to run the following command to back up the `--set` parameters of the previous version.

        ```shell
        helm get values kcollie -n kcollie-system -o yaml > bak.yaml
        ```

    6. Update kcollie CRDs. The command extracts the chart into `kcollie/`; keep the current working directory unchanged so this relative path resolves correctly.

        ```shell
        helm pull kcollie/kcollie --version 0.6.0 && tar -zxf kcollie-0.6.0.tgz
        kubectl apply -f kcollie/crds
        ```

    7. Run `helm upgrade` .

        Before the upgrade, it is recommended to modify the __global.imageRegistry__ field in the __bak.yaml__ file to the current image repository address being used.

        ```shell
        export imageRegistry={your image repository}
        ```

        ```shell
        helm upgrade kcollie kcollie/kcollie \
          -n kcollie-system \
          -f ./bak.yaml \
          --set global.imageRegistry=$imageRegistry \
          --version 0.6.0
        ```

=== "Upgrade via chart package"

    1. Extract the chart package and enter the `original-chart` directory. Run the remaining commands from this directory.

        ```shell
        cd original-chart
        ```

    2. Backup `--set` parameters.

        Before upgrading the cluster inspection module, it is recommended to run the following command to back up the `--set` parameters of the previous version.

        ```shell
        helm get values kcollie -n kcollie-system -o yaml > bak.yaml
        ```

    3. Update kcollie CRDs.

        ```shell
        kubectl apply -f ./crds
        ```

    4. Run `helm upgrade`.

        Before the upgrade, it is recommended to modify the __global.imageRegistry__ field in the __bak.yaml__ file to the current image repository address being used.

        ```shell
        export imageRegistry={your image repository}
        ```

        ```shell
        helm upgrade kcollie . \
          -n kcollie-system \
          -f ./bak.yaml \
          --set global.imageRegistry=$imageRegistry
        ```
