---
MTPE: ModetaNiu
DATE: 2024-07-11
---

# Virtual Machine Networking

This article will introduce how to configure network information when creating virtual machines.

In virtual machines, network management is a crucial part that allows us to manage and configure network connections 
for virtual machines in a Kubernetes environment. It can be configured according to different needs and scenarios, 
achieving a more flexible and diverse network architecture.

1. Single NIC Scenario: For simple applications that only require basic network connectivity or when there are 
   resource constraints, using a single NIC can save network resources and prevent waste of resources.
2. Multiple NIC Scenario: When security isolation between different network environments needs to be achieved, 
   multiple NICs can be used to divide different network areas. It also allows for control and management of traffic.

## Prerequisites

1. When selecting the Bridge network mode, some information needs to be configured in advance:

    - Install and run Open vSwitch on the host nodes. See  [Ovs-cni Quick Start](https://spidernet-io.github.io/spiderpool/v0.9/usage/install/underlay/get-started-ovs/#_1).
    - Configure Open vSwitch bridge on the host nodes. See [vswitch](https://spidernet-io.github.io/spiderpool/v0.9/usage/install/underlay/get-started-ovs/#configure-open-vswitch-bridge-on-the-node) for instructions.
    - Install Spiderpool. See [installing spiderpool](../../network/modules/spiderpool/install/install.md#how-to-install-spiderpool) for instructions. By default, Spiderpool will install both Multus CNI and Ovs CNI.
    - Create a Multus CR of type `ovs`. You can [create a custom Multus CR](../../network/config/multus-cr.md#create-a-custom-multus-cr) or [use YAML for creation](https://spidernet-io.github.io/spiderpool/v0.9/usage/install/underlay/get-started-ovs-zh_CN/#spiderpool)
    - Create a subnet and IP pool. See [creating subnets and IP pools](../../network/config/ippool/createpool.md)
.
## Network Configuration

1. Network configuration can be combined according to the table information.

    | Network Mode       | CNI     | Spiderpool Installed | NIC Mode    | Fixed IP         | Live Migration |
    | ------------------ | ------- | -------------------- | ----------- | ----------------- | -------------- |
    | Masquerade (NAT)   | Calico  | ❌                   | Single NIC  | ❌               | ✅            |
    |                    | Cilium  | ❌                   | Single NIC  | ❌               | ✅            |
    |                    | Flannel | ❌                   | Single NIC  | ❌               | ✅            |
    | Bridge             | OVS     | ✅                   | Multiple NIC| ✅               | ✅           |
    
    ![Network Config](../images/createvm-net01.png)

2. Network Mode: There are two modes - Masquerade (NAT) and Bridge. Bridge mode requires the installation of 
   the spiderpool component.

    1. The default selection is Masquerade (NAT) network mode using the eth0 default NIC.
      
    2. If the cluster has the spiderpool component installed, then Bridge mode can be selected. The Bridge mode 
       supports multiple NICs.

        ![Network Mode](../images/createvm-net02.png)
        
        - Ensure all [prerequisites](#prerequisites) are met before selecting the Bridge mode.

3. Adding NICs
   
    1. Bridge modes support manually adding NICs. Click __Add NIC__ to configure the NIC IP pool. Choose a Multus CR 
       that matches the network mode, if not available, it needs to be created manually.
    
    2. In the __NIC IP Pool Configuration__ dialog, select a Multus CR and an IPv4 pool. Click __Add__ to add more
       IP pools, and use the up and down arrows to adjust their order.
       
        ![Add NIC](../images/createvm-net03.png)

    3. After the configuration is complete, the network list displays the Multus CR and IP pool used by each NIC.

        !!! warning

            To avoid network communication issues, the IP pools used by different NICs must belong to different
            subnets. Do not select the same Multus CR and IP pool combination for different NICs.

        ![NIC network configuration](../images/createvm-net04.png)

## Accessing Virtual Machine via NodePort

This page explains how to access a virtual machine using NodePort.

### Limitations of Existing Access Methods

1. Virtual machines support access via VNC or console, but both methods have a limitation:
   they do not allow multiple terminals to be simultaneously online.

2. Using a NodePort-formatted Service can help solve this problem.

### Create a Service

1. Using the Container Management Page

    - Select the cluster page where the target virtual machine is located and create a Service.
    - Select the access type as NodePort.
    - Choose the namespace (the namespace where the virtual machine resides).
    - Fill in the label selector as `vm.kubevirt.io/name: your-vm-name`.
    - Port Configuration: Choose TCP for the protocol, provide a custom port name, and set the service port and container port to 22.

2. After successful creation, you can access the virtual machine by using `ssh username@nodeip -p port`.

### Create the Service via kubectl

1. Write the YAML file as follows:

    ```yaml
    apiVersion: v1
    kind: Service
    metadata:
      name: test-ssh
    spec:
      ports:
      - name: tcp-ssh
        nodePort: 32090
        protocol: TCP
        port: 22
        targetPort: 22
      selector:
        vm.kubevirt.io/name: test-image-s3
      type: NodePort
    ```

2. Run the following command:

    ```sh
    kubectl apply -f your-svc.yaml
    ```

3. After successful creation, you can access the virtual machine by using `ssh username@nodeip -p 32090`.
