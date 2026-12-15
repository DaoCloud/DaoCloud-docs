---
MTPE: Jeanine-tw
Revised: Jeanine-tw
Pics: Jeanine-tw
Date: 2023-01-05
---

# Use IP Pool by Workload

This page describes how to configure multiple NICs for workload Pods in combination with Multus and Underlay CNI, and how to allocate and fix IPs of the Underlay network through Spiderpool. Mainly include:

- Multi-container NIC for Pods
- Workloads use IP pools
- Workloads use fixed IP pools
- Workloads use auto-created fixed IP pools
- Workloads use default IP pools

## Prerequisites

1. [Install SpiderPool](../../modules/spiderpool/install/install.md).
2. If you use manual selection of IP pool, [Create IP Subnet and IP Pool](../ippool/createpool.md) in advance. If you use automatic creation of a fixed IP pool, [Create IP Pool](../ippool/createpool.md) in advance.
3. If you use a default IP pool, [Create IP Subnet and IP Pool](../ippool/createpool.md) in advance, and configure the network interface card with the default IP pool in the Multus CNI configuration for the container network.
4. [Multus CR is Created](../multus-cr.md).

## Steps

1. Log in to the platform UI, click `Container Management`->`Clusters` in the left navigation bar, and find the corresponding cluster. Then, select `Deployments` in the left navigation bar and click `Create from an Image`.

    ![Create Image](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/network/images/useippool01.png)

2. On the `Deployments` page, complete `Basic Information`, `Container Settings`, and `Service Settings`. Then, go to `Advanced Settings` and click `Container Network Card` —> `Configuration`.

    ![Container Network Card](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/network/images/useippool02.png)

3. On `Container Network Card Configuration` page, enter following arguments:

    - `NIC info`: If the created application container needs to use multiple NICs, such as one for east-west traffic and another for north-south traffic.

        - eth0 (default NIC): Overlay CNI is the default, and you can choose Calico/Cilium/Macvlan CR. Before configuring, make sure that the [Multus CR has been created](../multus-cr.md). When eth0 (the default NIC) is set to an Underlay CNI such as Macvlan, newly added NICs such as net1 and net2 can only use Underlay CNIs.

        - net1: You can select an Underlay CNI configuration, such as Macvlan/SR-IOV. The example in this document is Macvlan.

    - `IPPool config`: Rules for Underlay CNI IP allocation.

        - `Create fixed IPPool`: When enabled, you only need to select the corresponding subnet for the new container NICs (net1, net2, net3), and the workload will automatically create a fixed IP pool when it is deployed. The container NICs can only use the addresses in this IP pool after deployment.
        - `Flexible IP`: When enabled, the number of IPs in the IP pool will change according to the number of elastic IPs set. The maximum number of available IPs is equal to the number of Pod copies + the number of resilient IPs. The IP pool will be expanded when the Pod is expanded.
        - `Custom route`: Custom routes can be added when applications are created with special routing needs.
        - `NIC IPPool`:  Select the subnet to be used by the corresponding NIC or the corresponding IP pool.

        - `Use default IPPool`: When enabled, the default IP pool is selected for all newly added container NICs (eth0, net1, net2).

    There are two ways to use an IP pool for a workload. For the differences in scenarios and procedures between the two ways, see [IPPool Usage Instructions](../../config/ippool/ippoolusage.md).

    **Manually select an existing IP pool**

    To manually select an IP pool, create it in advance. You can select an [IP pool associated with the selected Multus CNI configuration](../ippool/createpool.md), including a shared IP pool or one with affinity for the current application, namespace, or node.

    ![Manual Selection](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/network/images/useippool03.png)

    When cluster nodes have access to different subnets, the selected IP pool may only be usable on some nodes. When creating the workload, manually configure required [node affinity](../../../kpanda/user-guide/workloads/pod-config/scheduling-policy.md) under **Advanced Settings** -> **Scheduling Policy** so that Pods can only be scheduled on nodes that can use the selected IP pool. For example, if the IP pool's node selector is `zone: beijing`, the workload should match nodes with that label, rather than adding the label to the workload itself. Confirm the correspondence between node labels and subnets with your administrator.

    IP pool node affinity filters pools available on the node after the Pod is scheduled; it is not the workload's scheduling constraint. If the node does not match the selected IP pool, an IP cannot be allocated from that pool. If no node satisfies the workload's scheduling constraints, the Pod cannot be scheduled. For more scenarios, see [IP pool usage](../ippool/ippoolusage.md).

    ![zone-beijing](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/network/images/zone-beijing.png)

    **Automatically create fixed IP pool**

    Select the corresponding subnet to automatically create a fixed IP pool. If the subnet is only usable on some nodes, also configure workload node affinity as described above so that Pods are scheduled on nodes that can use the subnet.

    ![Automatically Create](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/network/images/useippool04.png)

    **Use the default IP pool**
    Create an IP pool in advance, and in the Multus CNI configuration, select the network card with the default IP pool to use the default IP pool function. For details, please refer to: [Creating a Multus CR](../multus-cr.md)
    ![Default IP Pool](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/network/images/useippool05.png)

4. After creating the workload, you can click the corresponding workload `workload01` to view the IP used by the workload Pod.

    ![Workload IP](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/network/images/useippool06.png)

    ![Workload IP](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/network/images/useippool07.png)

## YAML usage

1. Use the Pod annotation `ipam.spidernet.io/ippool` to allocate IP from the IP pool `testingippool` to create the following Deployment:

    ```yaml
    apiVersion: apps/v1
    kind: Deployment
    metadata:
      name: workload01
    spec:
      replicas: 3
      selector:
        matchLabels:
          app: workload01
      template:
        metadata:
          annotations:
            ipam.spidernet.io/ippool: |-
              {
                "ipv4": ["testingippool"]
              }
          labels:
            app: workload01
        spec:
          containers:
          - name: workload01
            image: busybox
            imagePullPolicy: IfNotPresent
            command: ["/bin/sh", "-c", "trap : TERM INT; sleep infinity & wait"]
    ```

2. The Pods controlled by the Deployment `workload01` are assigned IP addresses from the IP pool `testingippool` and run successfully.

    ```bash
    kubectl get se
    NAME                                      INTERFACE   IPV4POOL               IPV4              IPV6POOL   IPV6   NODE            CREATETION TIME
    workload01-6967dcd8df-8b6zp   eth0        standard-ipv4-ippool   172.18.41.47/24                     spider-worker   7s
    standard-ippool-deploy-6967dcd8df-cvq79   eth0        standard-ipv4-ippool   172.18.41.50/24                     spider-worker   7s
    standard-ippool-deploy-6967dcd8df-s58x9   eth0        standard-ipv4-ippool   172.18.41.41/24                     spider-worker   7s
    ```
