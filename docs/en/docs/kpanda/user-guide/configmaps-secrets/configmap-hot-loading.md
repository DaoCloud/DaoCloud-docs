# ConfigMap/Secret Hot Reloading

ConfigMap/Secret hot reloading means that when a ConfigMap/Secret is mounted as a data volume in a container, the container automatically reads the updated configuration of the ConfigMap/Secret when the configuration changes, without restarting the Pod.

## Procedure

1. Refer to Creating a Workload - [Container Settings](../workloads/create-deployment.md#container-settings) to configure container data storage, and select __ConfigMap__ , __ConfigMap Key__ , __Secret__ , or __Secret Key__ to mount as a data volume in the container.

    ![Data Storage settings with ConfigMaps selected](../../images/configmap-data-storage-en.png)

    !!! note

        Configuration files mounted using the subpath method do not support hot reloading.

2. Go to the __ConfigMaps and Secrets__ page, open the ConfigMap details page, find the corresponding __container__ resource in __Related Resources__, and click the __Hot Reload Configuration__ link.

    ![Hot Reload Configuration link in Related Resources](../../images/configmap-hot-loading-en.png)

    !!! note

        If your application supports automatically reading the updated configuration of the ConfigMap/Secret, you do not need to manually perform the hot reloading operation.

3. In the __Configure Hot Reload__ dialog, enter the command to run inside the container in the __Command__ field and click __OK__ to reload the configuration. For example, in an nginx container, run the __nginx -s reload__ command as the root user.

    ![Configure Hot Reload dialog](../../images/configmap-hot-reload-dialog-en.png)

4. Check the application reload status in the web terminal that pops up in the interface.

    ![Use a ConfigMap as a Data Volume](https://docs.daocloud.io/daocloud-docs-images/docs/zh/docs/kpanda/images/configmap-hot-loading.jpg)
