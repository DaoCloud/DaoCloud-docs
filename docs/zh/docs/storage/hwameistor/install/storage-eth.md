# 存储网卡配置

HwameiStor 支持使用单独的网卡进行数据卷同步，可以避免使用通信网卡带来流量阻塞问题。

!!! note

    | 配置场景 | 说明 |
    | --- | --- |
    | 提前配置 | 存储网卡的配置属于存储系统的前置性配置，建议在 HwameiStor 系统安装前 **提前配置**。 |
    | 运行中配置 | 如果 HwameiStor 已经部署，后续配置修改**对之前已经创建出来的数据卷不会生效**，这些数据卷仍使用之前的网卡进行同步。 |
    | 多节点配置 | 如需修改多个节点的存储网卡，请逐个配置，目前无法批量配置。 |

## 前提条件

已经提前完成存储网卡规划，请参考[网卡规划](../../../network/plans/ethplan.md)。

## 配置步骤

配置方式分为 2 种：

1. 通过 LocalStorage CR 配置
2. 通过节点注释标记

### 修改 LocalStorage CR 配置

1. 在左侧导航栏点击 `容器管理` —> `集群列表`，找到`待修改网卡配置的集群`，进入集群详情 。

2. 在左侧导航栏中选择 `自定义资源`，找到 `localstoragenodes.hwameistor.io`，点击进入详情。

    ![Ethedit01](https://docs.daocloud.io/daocloud-docs-images/docs/zh/docs/storage/images/ethEdit01.jpg)

3. 找到`待修改节点`并点击`编辑 YAML`，将 `spec.storageIP` 设置为已规划的网卡 IP，
   例如 `172.30.40.12`，请参阅[网卡规划](../../../network/plans/ethplan.md)。
   
    ![ethedit02](https://docs.daocloud.io/daocloud-docs-images/docs/zh/docs/storage/images/ethedit02.jpg)
   
    ![ethedit03](https://docs.daocloud.io/daocloud-docs-images/docs/storage/images/editeth03.jpg)

4. 完成后点击`保存`，并选择下一个节点进行修改。

### 通过节点注释标记

!!! note

    HwameiStor 上游当前实现仅在创建 LocalStorageNode 或其 `spec.storageIP` 为空时读取节点注释。
    如果该字段已有值，添加注释并重启不会更新该值，请使用上述 CR 配置方式。

1. 查看 local-storage 的 ENV: **NODE_ANNOTATION_KEY_STORAGE_IPV4** 的值，默认是
    `localstorage.hwameistor.io/storage-ipv4`。

2. 将节点上的 **存储网卡地址通过注释的方式标记**

    ```sh
    kubectl annotate node <your_storage_node> localstorage.hwameistor.io/storage-ipv4=172.30.46.12
    ```

3. **重启** 节点上的 local-storage 服务

4. **验证** 配置是否生效

    ```sh
    kubectl get lsn <your_storage_node> -o yaml | grep -i storageIP
    ```

5. 修改成功后，进行下一个节点修改。
