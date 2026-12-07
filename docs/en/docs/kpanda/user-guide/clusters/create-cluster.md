---
date: 2023-08-08
hide:
  - toc
---

# Create Worker Clusters

In DCE Container Management, clusters can have four [roles](./cluster-role.md):
global service cluster, management cluster, worker cluster, and integrated cluster.
An integrated cluster can only be integrated from third-party vendors (see [Integrate Cluster](./integrate-cluster.md)).

This page explains how to create a Worker Cluster. By default, when creating a new Worker Cluster, the operating system type and CPU architecture of the worker nodes should be consistent with the Global Service Cluster. If you want to create a cluster with a different operating system or architecture than the Global Service Cluster, refer to [Creating an Ubuntu Worker Cluster on a CentOS Management Platform](../../best-practice/create-ubuntu-on-centos-platform.md) for instructions.

It is recommended to use the [supported operating systems in DCE](../../../install/commercial/deploy-requirements.md) to create the cluster. If your local nodes are not within the supported range, you can refer to [Creating a Cluster on Non-Mainstream Operating Systems](../../best-practice/use-otherlinux-create-custer.md) for instructions.

## Prerequisites

Certain prerequisites must be met before creating a cluster:

- Prepare enough nodes to be joined into the cluster. The nodes must use the same operating system type and CPU architecture.
- It is recommended to use Kubernetes v1.29.5. For the specific version range, refer to the
  [DCE Supported Clusters](./cluster-version.md). Currently, the supported version
  range for created worker clusters is `v1.28.0-v1.30.2`. If you need to create a cluster with a
  lower version, refer to the [Supported Cluster Versions](./cluster-version.md) and
  [Deploy and Upgrade from a Compatible Kubean Version](../../best-practice/kubean-low-version.md).
- The target host must allow IPv4 forwarding. If using IPv6 in Pods and Services,
  the target server needs to allow IPv6 forwarding.
- DCE does not provide firewall management. Define the target hosts' firewall rules in
  advance. To avoid errors during cluster creation, it is recommended to disable the
  firewall on the target hosts.
- See [Node Availability Check](../nodes/node-check.md).

## Steps

1. In the Container Management module, click __Create Cluster__ in the upper-right corner of the __Clusters__ page.

    ![click create button](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/kpanda/images/cluster-create01.png)

2. Fill in the basic information by referring to the following instructions.

    - Cluster Name: Use only lowercase letters, numbers, and hyphens ("-"). The name must start and end with a lowercase letter or number and be no longer than 63 characters.
    - Managed By: Choose a cluster to manage this new cluster through its lifecycle, such as creating, upgrading, node scaling, deleting the new cluster, etc.
    - Runtime: Select the runtime environment of the cluster. Currently supports containerd and Docker (see [How to Choose Container Runtime](runtime.md)).
    - Kubernetes Version: Supports Kubernetes versions within a three-version span, depending on the versions supported by the management cluster.

    ![basic info](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/kpanda/images/cluster-create02.png)

3. Fill in the node configuration information and click __Node Check__ .

    | Configuration | Description |
    | --- | --- |
    | High Availability | When enabled, at least 3 controller nodes are required. When disabled, only 1 controller node is needed. High Availability mode is recommended for production environments. |
    | Credential Type | Choose username/password or public/private key authentication. For key-based access, configure the nodes' SSH keys in advance. Refer to [Using SSH Key Authentication for Nodes](../nodes/node-authentication.md). |
    | Same Password | When enabled, all nodes in the cluster use the same access password; enter it in the field below. When disabled, you can set separate usernames and passwords for each node. |
    | Node Information | Enter node names, IP addresses, usernames, and passwords. |
    | Batch Upload | Download the provided CSV template (hostname, IP address, username, password, and node role), fill in the node information, and upload it. New controller-node entries replace controller entries with blank IP addresses, while new worker-node entries are appended to the list. |
    | Custom Parameters | Set variables to control Ansible's interaction with remote hosts. For configurable variables, refer to [Connecting to Hosts: Behavioral Inventory Parameters](https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html#connecting-to-hosts-behavioral-inventory-parameters). |
    | NTP Time Synchronization | When enabled, time is synchronized across all nodes. Provide the NTP server address. |

    ![node check](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/kpanda/images/cluster-create03.png)

4. If the node check passes, click __Next__ . If it fails, update __Node Information__ and run the check again.
5. Fill in the network configuration and click __Next__ .

    - CNI: Provides network services for Pods in the cluster and cannot be changed after cluster creation. Supported CNIs include Cilium and Calico. Selecting __none__ means that no CNI will be installed during cluster creation. You may install one later.

        > For CNI configuration details, see [Cilium Installation Parameters](../../../network/modules/cilium/install.md) or [Calico Installation Parameters](../../../network/modules/calico/install.md).

    - Container IP Range: Set an IP range for allocating IPs for containers in the cluster. IP range determines the max number of containers allowed in the cluster. Cannot be modified after creation.
    - Service IP Range: Set an IP range for allocating IPs for container Services in the cluster. This range determines the max number of container Services that can be created in the cluster. Cannot be modified after creation.

6. Fill in the plug-in configuration and click __Next__ .

7. Fill in advanced settings and click __OK__ .

    | Parameter | Description |
    | --- | --- |
    | `kubelet_max_pods` | Sets the maximum number of Pods per node. The default is 110. |
    | `override_system_hostname` | Resets the hostname to the system-generated name. It is recommended to keep the default value. |
    | `kubernetes_audit` | Kubernetes audit log, enabled by default. |
    | `auto_renew_certificate` | Automatically renews the control-plane certificate on the first Monday of each month. Enabled by default. |
    | `disable_firewalld&ufw` | Disables the firewall to prevent the node from becoming inaccessible during installation. |
    | `Insecure_registries` | Configure a private container registry. Enter its address here to bypass certificate authentication by the container engine and pull images. |
    | `yum_repos` | Enter the Yum repository address. In offline environments, the default options are for reference only; use the address appropriate for your environment. |

!!! tip

    By default, the cluster certificates are valid for one year and are automatically renewed every month. This renewal process may cause restarts.
    To disable automatic certificate renewal or configure the certificate validity period, you can modify the advanced parameters:

    ```yaml
    auto_renew_certificates: false  # Disable automatic certificate renewal
    kube_cert_validity_period: 87600h  # Set the validity period for regular (non-CA) certificates to 10 years
    kube_ca_cert_validity_period: 175200h  # Set the validity period for CA certificates
    ```

!!! success

    - After correctly filling in the above information, the page will prompt that the cluster is being created.
    - Creating a cluster takes a long time, so you need to wait patiently. You can click the __Back to Clusters__ button to let it continue running in the background.
    - To view the current status, click __Real-time Log__ .

!!! note

    - When the cluster is in an unknown state, it means that it has been disconnected.
    - The data displayed by the system is cached data from before the disconnection and does not represent the current state.
    - Operations performed while disconnected will not take effect. Check the cluster's network connectivity or host status.

## References  

- [Create an Ubuntu Work Cluster on a CentOS Management Platform](../../best-practice/create-ubuntu-on-centos-platform.md)  
- [Create a RedHat 9.2 Work Cluster on a CentOS Management Platform](../../best-practice/create-redhat9.2-on-centos-platform.md)  
- [Create a Cluster on Non-Mainstream Operating Systems](../../best-practice/use-otherlinux-create-custer.md)

