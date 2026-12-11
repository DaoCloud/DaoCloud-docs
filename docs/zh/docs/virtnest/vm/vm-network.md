# 虚拟机网络

本文将介绍如何在创建虚拟机时，配置网络信息。

在虚拟机中，网络管理是一个关键的部分，它使得我们能够在 Kubernetes 环境中管理和配置虚拟机的网络连接，可以根据不同的需求和场景来进行配置，实现更灵活和多样化的网络架构。

1. 单网卡场景：对于一些简单的只需要基本网络连接的应用，或者存在资源限制的时候，使用单网卡可以节约网络资源，并避免资源的浪费。
2. 多网卡场景：当需要实现不同网络环境之间的安全隔离时，可以使用多网卡来划分不同的网络区域。同时也可以对控制和流量进行管理。

## 网络配置前提

在使用虚拟机网络功能之前，需要根据网络模式的不同配置不同的信息：

- 选择 Bridge 网络模式时需要提前配置一些信息：

    - 在主机节点上安装并运行 Open vSwitch, 可参考[这里](https://spidernet-io.github.io/spiderpool/v0.9/usage/install/underlay/get-started-ovs-zh_CN/#_1)
    - 在主机节点上配置 Open vSwitch 网桥, 可参考[这里](https://spidernet-io.github.io/spiderpool/v0.9/usage/install/underlay/get-started-ovs-zh_CN/#open-vswitch)
    - 安装 Spiderpool，可参考[安装 Spiderpool](../../network/modules/spiderpool/install/install.md#_2), Spiderpool 默认会把 Multus CNI 和 Ovs CNI 都装上
    - 创建 ovs 类型的 Multus CR，可参考[界面创建 Multus CR](../../network/config/multus-cr.md#multus-cr_1) 或 [YAML 创建 Multus CR](https://spidernet-io.github.io/spiderpool/v0.9/usage/install/underlay/get-started-ovs-zh_CN/#spiderpool)
    - 创建子网及 IP 池，参考[创建子网和 IP 池](../../network/config/ippool/createpool.md)

## 网络配置

1. 配置虚拟机的网络配置，可以根据表格信息按需组合。
   
    | 网络模式          | CNI     | 是否安装 Spiderpool | 网卡模式    | 固定 IP         | 实时迁移     |
    | ----------------- | ------- | ------------------- | ------------ | --------------- | ------------ |
    | Masquerade（NAT） | Calico  | ❌                 | 单网卡       | ❌               | ✅            |
    |                   | Cilium  | ❌                 | 单网卡       | ❌               | ✅            |
    |                   | Flannel | ❌                 | 单网卡       | ❌               | ✅            |
    | Bridge（桥接）    | OVS     | ✅                 | 多网卡       | ✅               | ✅           |
    
    ![网络配置](../images/createvm-net02.png)
    
2. 网络模式：分为 Masquerade（NAT）、Bridge（桥接）两种，Bridge（桥接）模式需要安装了 spiderpool 组件后方可使用。
   
    1. 默认选择 Masquerade（NAT）的网络模式，使用 eth0 默认网卡。
      
    2. 若集群内安装了 spiderpool 组件，则支持选择 Bridge（桥接）模式，支持多网卡形式。

        ![网络模式](../images/createvm-net01.png)

        - 选择 Bridge 模式时，需要有一些[前提条件](https://docs.daocloud.io/virtnest/vm/vm-network/#_2)

3. 添加网卡
   
    1. Bridge（桥接）模式下支持手动添加网卡。点击 __添加网卡__ ，进行网卡 IP 池的配置。选择和网络模式匹配的 Multus CR，若没有则需要自行创建。
    
    2. 在 __网卡 IP 池配置__ 弹窗中选择 Multus CR，并为网卡选择 IPv4 池。点击 __添加__ 可增加 IP 池，并可通过上下箭头调整 IP 池的顺序。
       
        ![添加网卡](../images/createvm-net03.png)

    3. 完成配置后，可在网络列表中查看各网卡使用的 Multus CR 和 IP 池。

        !!! warning

            为避免网络通信异常，不同网卡使用的 IP 池必须属于不同网段。请勿为不同网卡重复选择相同的 Multus CR 和 IP 池组合。

        ![网卡网络配置](../images/createvm-net04.png)

## 通过 NodePort 实现虚拟机的多终端 SSH 访问

本文将介绍如何通过 NodePort 从多个终端以 SSH 访问虚拟机。

### 现有访问方式的缺陷

1. 虚拟机支持通过 VNC 或者 console 访问，但这两种访问方式都有一个弊端，无法多终端同时在线。
2. 通过 NodePort 形式的 Service，可以帮助解决这个问题。

### 创建 Service 的方式

1. 通过容器管理页面

    - 选择目标访问的虚拟机所在集群页面创建服务（Service）
    - 选择访问类型为节点访问（NodePort）
    - 选择命名空间（虚拟机所在的 namespace）
    - 标签选择器填写 `vm.kubevirt.io/name: you-vm-name`
    - 端口配置：协议选择 TCP，端口名称自定义，服务端口、容器端口填写 22

2. 创建成功后，就可以通过 `ssh username@nodeip -p port` 来访问虚拟机

### 通过 kubectl 创建 svc

1. 编写 YAML 文件，示例如下：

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
        # 22 端口，不要更改
        port: 22 
        targetPort: 22
      selector:
        # 虚拟机的 name
        vm.kubevirt.io/name: test-image-s3
      type: NodePort
    ```

2. 执行以下命令：

    ```sh
    kubectl apply -f you-svc.yaml
    ```

3. 创建成功后，就可以通过 `ssh username@nodeip -p 32090` 来访问虚拟机
