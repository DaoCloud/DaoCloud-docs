---
MTPE: windsonsea
Date: 2024-07-19
hide:
  - toc
---

# Integrate Clusters

With the features of integrating clusters, DCE allows you to manage on-premise and cloud clusters of various providers in a unified manner. This is quite important in avoiding the risk of being locked in by a certain providers, helping enterprises safely migrate their business to the cloud.

In DCE Container Management, you can integrate standard Kubernetes clusters and clusters from providers including DaoCloud KubeSpray, DaoCloud ClusterAPI, DaoCloud Enterprise 4.0, Red Hat OpenShift, SUSE Rancher, VMware Tanzu, Amazon EKS, Aliyun ACK, Huawei CCE, and Tencent TKE.

## Prerequisites

- Prepare a cluster running Kubernetes v1.22 or later, and ensure network connectivity between it and the Container Management cluster.
- The operator should have the [Kpanda Owner](../permissions/permission-brief.md) or higher permissions.

## Steps

1. Enter Container Management module, and click __Integrate Cluster__ in the upper right corner.

    ![screen](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/kpanda/images/cluster-integrate01.png)

2. Fill in the basic information by referring to the following instructions.

    - Cluster Name: It should be unique and cannot be changed after the integration. Maximum 63 characters, can only contain lowercase letters, numbers, and a separator ("-"), and must start and end with a lowercase letter or number.
    - Cluster Alias: Enter any characters, no more than 60 characters.
    - Release Distribution: the cluster provider, support mainstream vendors listed at the beginning.

3. Fill in the KubeConfig of the target cluster and click __Verify Config__ . The cluster can be successfully connected only after the verification is passed.

    > Click __How do I get the KubeConfig?__ to see the specific steps for getting this file.

    ![screen](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/kpanda/images/cluster-integrate03.png)

4. Confirm that all parameters are filled in correctly and click __OK__ in the lower right corner of the page.

!!! note

    - The status of the newly integrated cluster is __Integrating__ , which will become __Running__ after the integration succeeds.
    - If the cluster remains in __Integrating__ , check whether the integration script ran successfully on the target cluster. For details, see [Cluster Status](cluster-status.md).

## References

- [How to Add Heterogeneous Nodes to a Worker Cluster](../../best-practice/multi-arch.md)
- [Limited Scenario Migration from DCE 4.0 to DCE](../../best-practice/dce4-5-migration.md)
