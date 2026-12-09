---
date: 2022-11-17
hide:
  - toc
---

# 创建工作集群

在 DCE 容器管理模块中，[集群角色](cluster-role.md)分四类：全局服务集群、管理集群、工作集群、接入集群。
其中，接入集群只能从第三方厂商接入，参见[接入集群](./integrate-cluster.md)。

本页介绍如何创建工作集群，默认情况下，新建工作集群的工作节点 OS 类型和 CPU 架构需要与全局服务集群保持一致。
如需使用区别于全局服务集群 OS 或架构的节点创建集群，参阅[在 CentOS 管理平台上创建 Ubuntu 工作集群](../../best-practice/create-ubuntu-on-centos-platform.md)进行创建。

推荐使用 [DCE 支持的操作系统](../../../install/commercial/deploy-requirements.md)来创建集群。
如您本地节点不在上述支持范围，可参考[在非主流操作系统上创建集群](../../best-practice/use-otherlinux-create-custer.md)进行创建。

## 前提条件

创建集群之前需要满足一定的前提条件：

- 根据业务需求准备一定数量的节点，且节点 OS 类型和 CPU 架构一致。
- 推荐 Kubernetes 版本 1.29.5，具体版本范围，参阅 [DCE 集群版本支持体系](./cluster-version.md)，
  目前最新版 DCE 支持自建工作集群版本范围在 `v1.28.0-v1.30.2`。如需创建低版本的集群，请参考[集群版本支持范围](./cluster-version.md)、[部署与升级 Kubean 向下兼容版本](../../best-practice/kubean-low-version.md)。
- 目标主机需要允许 IPv4 转发。如果 Pod 和 Service 使用的是 IPv6，则目标服务器需要允许 IPv6 转发。
- DCE 暂不提供对防火墙的管理功能，您需要预先自行定义目标主机防火墙规则。为了避免创建集群的过程中出现问题，建议禁用目标主机的防火墙。
- 参阅[节点可用性检查](../nodes/node-check.md)。

## 操作步骤

1. 在 __集群列表__ 页面中，点击 __创建集群__ 按钮。

    ![创建集群按钮](https://docs.daocloud.io/daocloud-docs-images/docs/kpanda/images/create001.png)

1. 参考下列要求填写集群基本信息，并点击 __下一步__ 。

    - 集群名称：名称只包含小写字母、数字和连字符（"-"），必须以小写字母或者数字开头和结尾，最长 63 个字符。
    - 被纳管：选择由哪个集群来管理此集群，例如在集群生命周期中创建、升级、节点扩缩容、删除集群等。
    - 运行时：选择集群的运行时环境，目前支持 containerd 和 Docker，[如何选择容器运行时](runtime.md)。
    - Kubernetes 版本：支持 3 个版本跨度，具体取决于被纳管集群所支持的版本。

    ![填写基本信息](../images/createcluster214.png)

1. 填写节点配置信息，并点击 __节点检查__ 。如果检查通过则继续下一步操作；如果检查未通过，则更新 __节点信息__ 并再次执行检查。

    | 配置项 | 说明 |
    | --- | --- |
    | 控制节点规格 | 配置集群控制节点数量。推荐使用 3 个及以上节点作为控制节点，以保证集群的高可用。 |
    | 认证方式 | 选择通过用户名/密码还是公私钥访问节点。使用公私钥方式时，需预先配置节点的 SSH 密钥，参阅[使用 SSH 密钥认证节点](../nodes/node-authentication.md)。 |
    | 使用统一的密码 | 开启后，集群中所有节点使用相同的访问密码，需在下方输入该密码；关闭后，可为每个节点设置单独的用户名和密码。 |
    | 节点信息 | 填写节点名称、IP 地址、用户名和密码。 |
    | 批量上传 | 下载 CSV 模板（包含主机名、IP 地址、用户名、密码和节点角色），填写节点信息后上传。上传后，新控制节点信息会自动覆盖 IP 地址为空的控制节点信息，新工作节点信息会自动添加到列表末尾。 |
    | 自定义参数 | 设置用于控制 Ansible 与远程主机交互的变量。可设置变量参阅[连接到主机：行为清单参数](https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html#connecting-to-hosts-behavioral-inventory-parameters)。 |
    | NTP 时间同步 | 开启后自动同步各节点的时间，需提供 NTP 服务器地址。 |

    ![节点配置](../images/createnew01.png)

1. 填写网络配置信息，并点击 __下一步__ 。

    - 网络插件：负责为集群内的 Pod 提供网络服务，**创建集群后不可更改网络插件**。支持 [cilium](../../../network/modules/cilium/index.md) 和 [calico](../../../network/modules/calico/index.md)。选择 __none__ 表示暂不安装网络插件。

        > 有关网络插件的参数配置，可参考 [cilium 安装参数配置](../../../network/modules/cilium/install.md)或 [calico 安装参数配置](../../../network/modules/calico/install.md)。

    - 容器网段：集群下容器使用的网段，决定集群下容器的数量上限。创建后不可修改。
    - 服务网段：同一集群下容器互相访问时使用的 Service 资源的网段，决定 Service 资源的上限。创建后不可修改。

    ![网络配置](../images/createnew02.png)

1. 填写插件配置信息，并点击 __下一步__ 。

    ![插件配置](../images/createnew03.png)

1. 填写高级配置信息，并点击 __确定__ 。

    | 参数 | 说明 |
    | --- | --- |
    | `kubelet_max_pods` | 设置每个节点的最大 Pod 数量，默认为 110 个。 |
    | `override_system_hostname` | 重置主机名，建议使用默认值，采用系统默认生成的名称作为主机名称。 |
    | `kubernetes_audit` | Kubernetes 的审计日志，默认开启。 |
    | `auto_renew_certificate` | 在每月第一个星期一自动更新 Kubernetes 控制平面证书，默认开启。 |
    | `disable_firewalld&ufw` | 禁用防火墙，避免节点在安装过程中无法被访问。 |
    | `Insecure_registries` | 私有镜像仓库配置。使用私有镜像仓库创建集群时，为避免证书问题导致容器引擎拒绝访问，需填写私有镜像仓库地址，以绕过容器引擎的证书认证并获取镜像。 |
    | `yum_repos` | 填写 Yum 源仓库地址。离线环境下，默认给出的地址选项仅供参考，请根据实际情况填写。 |

    ![高级配置](https://docs.daocloud.io/daocloud-docs-images/docs/kpanda/images/creatnew06.png)

!!! tip
    
    默认情况下集群证书有效期为一年，每个月会自动更新证书，更新过程中会造成重启。
    如需停止自动更新集群证书以及如需配置证书签发有效期，可以在高级参数中进行配置(容器管理 kpanda v0.41 及以上版本支持配置证书的签发有效期)：
    
    ```yaml
    auto_renew_certificates: false # 关闭自动更新证书
    kube_cert_validity_period: 87600h  #配置普通非 CA 证书有效期为 10 年
    kube_ca_cert_validity_period: 175200h # 配置 CA 证书的有效期
    ```
    
    ![clustercert](../images/clustercert.png)

!!! success

    - 填写正确信息并完成上述步骤后，页面会提示集群正在创建中。
    - 创建集群耗时较长，需要耐心等待。其间，可以点击 __返回集群列表__ 按钮让安装过程后台运行。
    - 如需查看当前状态，可点击 __实时日志__ 。

    ![查看实时日志](https://docs.daocloud.io/daocloud-docs-images/docs/kpanda/images/create009.png)

!!! note

    - 当集群出现未知状态时，表示当前集群已失联。
    - 系统展示数据为失联前缓存数据，不代表真实数据。
    - 同时失联状态下执行的任何操作都将不生效，请检查集群网络连通性或主机状态。

    ![未知状态](https://docs.daocloud.io/daocloud-docs-images/docs/kpanda/images/createnew07.png)

## 参考文档

- [在 CentOS 管理平台上创建 Ubuntu 工作集群](../../best-practice/create-ubuntu-on-centos-platform.md)
- [在 CentOS 管理平台上创建 RedHat 9.2 工作集群](../../best-practice/create-redhat9.2-on-centos-platform.md)
- [在非主流操作系统上创建集群](../../best-practice/use-otherlinux-create-custer.md)
