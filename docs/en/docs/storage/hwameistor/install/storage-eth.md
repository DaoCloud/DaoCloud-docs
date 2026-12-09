# Storage NIC Configuration

HwameiStor supports using a separate network card for data volume synchronization to avoid congestion on the communication network card.

!!! note

    | Configuration scenario | Description |
    | --- | --- |
    | Advance configuration | Configure the storage network card **before installing** HwameiStor. |
    | Configuration during operation | Changes made after deploying HwameiStor **do not affect previously created data volumes**, which continue to use the previous network card for synchronization. |
    | Multiple nodes | Configure storage network cards one node at a time. Batch configuration is not currently supported. |

## Prerequisites

Plan the storage NICs in advance. See [Network Card Planning](../../../network/plans/ethplan.md).

## Steps

You can use two methods to configure it:

1. Configuration via LocalStorage CR
2. Mark by node annotation

### Modify LocalStorage CR configuration

1. In the left navigation bar, select `Container Management` —> `Cluster List`, find the cluster whose NIC configuration needs to be modified, and open its details.

2. Select `Custom Resources` in the left navigation bar, find `localstoragenodes.hwameistor.io`, and open its details.

3. Find the node to be modified and click `Edit YAML`. Set `spec.storageIP` to the planned network card IP,
   for example `172.30.40.12`. See [Network Card Planning](../../../network/plans/ethplan.md).

4. Click `Save` when finished, and select the next node to modify.

### Mark by Node Annotation

!!! note

    The current upstream HwameiStor implementation reads the node annotation only when creating a LocalStorageNode
    or when its `spec.storageIP` is empty. If the field already has a value, adding the annotation and restarting
    will not update it; use the CR configuration method above instead.

1. Check the value of the local-storage environment variable **NODE_ANNOTATION_KEY_STORAGE_IPV4**.
   The default is `localstorage.hwameistor.io/storage-ipv4`.

2. Annotate the node with its **storage network card address**:

    ```sh
    kubectl annotate node <your_storage_node> localstorage.hwameistor.io/storage-ipv4=172.30.46.12
    ```

3. **Restart** the local-storage service on the node.

4. **Verify** whether the configuration took effect:

    ```sh
    kubectl get lsn <your_storage_node> -o yaml | grep -i storageIP
    ```

5. After the modification is successful, proceed to the next node modification.