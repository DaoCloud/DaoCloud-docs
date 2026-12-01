---
MTPE: windsonsea
date: 2024-05-11
---

# Overview

DCE has two versions: DCE Community and DCE Enterprise.

- DCE Community includes Container Management, Global Management, and Insight modules,
  which can be used for free permanently.

- DCE Enterprise can be purchased on demand with advanced modules such as Service Mesh,
  Microservice Engine, Multicloud Management, Data Middleware, Container Registry,
  Cloud Edge Collaboration, and Containerized VM on the basis of DCE Community.
  It has more comprehensive features and applicable to a variety of production environments.

<table>
  <thead>
    <tr>
      <th>Releases</th>
      <th>Modules</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>DCE Community</td>
      <td>
        <ul>
          <li><a href="../ghippo/intro/">Global Management</a></li>
          <li><a href="../kpanda/intro/">Container Management</a></li>
          <li><a href="../insight/intro/">Insight</a></li>
        </ul>
      </td>
      <td>
        <a href="../dce/license0/">Permanently free license</a>, the 3 modules will receive continuous updates, and you can <a href="https://docs.daocloud.io/en/download/#download-modules">download offline packages for sub-modules</a> anytime.
      </td>
    </tr>
    <tr>
      <td>DCE Enterprise</td>
      <td> <p>On top of DCE Community, more modules are added:</p>
        <ul>
          <li><a href="../amamba/intro/"><span style="white-space: nowrap;">Workbench</span></a></li>
          <li><a href="../kairship/intro/">Multicloud Management</a></li>
          <li><a href="../skoala/intro/"><span style="white-space: nowrap;">Microservice Engine</span></a></li>
          <li><a href="../mspider/intro/">Service Mesh</a></li>
          <li><a href="../middleware/"><span style="white-space: nowrap;">Middleware</span></a></li>
          <li><a href="../kangaroo/intro/">Container Registry</a></li>
          <li><a href="../kant/intro/">Cloud Edge Collaboration</a></li>
          <li><a href="../virtnest/intro/">Containerized VM</a></li>
          <li><a href="../topohub/intro/">Device Management</a></li>
          <li><a href="../network/intro/">Networking</a></li>
          <li><a href="../storage/hwameistor/intro/">HwameiStor</a></li>
        </ul>
      </td>
      <td>
        Contact us for licensing: email info@daocloud.io or call 400 002 6898. You can freely combine the modules as needed, and <a href="https://docs.daocloud.io/en/download/#download-modules">download offline packages for sub-modules</a> anytime.
      </td>
    </tr>
  </tbody>
</table>

## Install DCE Community

The installation process of DCE Community is as follows:

```mermaid
flowchart TB

subgraph second[Instructions]
    direction TB
    free[Apply for free trial] --- kpanda[Container Management]
    kpanda --- ghippo[Global Management]
    ghippo --- insight[Insight]
    insight -.- ask[ASK!!!]
end

subgraph first[Install DCE Community]
    direction TB
    plan[Resource Planning] --> k8s[Prepare K8s Cluster]
    k8s --> tools[Install Dependencies]
    tools -.-> kind[Online Install with kind]
    tools -.-> s1[Online Install with K8s]
    tools -.-> s2[Offline Install with K8s]
end

start([fa:fa-user DCE Community<br>Installation Process]) --> first
start --> second

click plan "community/resources/"
click k8s "community/kind/online/#install-kind-cluster"
click tools "install-tools/"
click kind "community/kind/online/"
click s1 "community/k8s/online/"
click s2 "community/k8s/offline/"
click kpanda "../kpanda/intro/"
click ghippo "../ghippo/intro/"
click insight "../insight/intro/"
click free "../dce/license0/"
click ask "#contact-us"
```

## Install DCE Enterprise

The installation process of DCE Enterprise is as follows:

```mermaid
flowchart TB

    start([fa:fa-user DCE Enterprise<br>Installation Process]) -.- arch[Learn Deployment Architecture]
    arch --> deploy[Check Deployment Requirements]
    deploy --> prepare[Prepare Environment]
    prepare --> download[Download Offline Package]
    download --> config[Edit<br>clusterConfig.yaml]
    
    config -.-> other-k8s[Install on<br>Different K8s]
    config -.-> install[Normal Installation]
    config -.-> other-os[Install on<br>Different Linux]

    other-k8s -.-> ocp[Install on<br>OpenShift OCP]
    other-k8s -.-> ali[Install on<br>Alibaba Cloud ECS]

    other-os -.-> uos[Install on UOS]
    other-os -.-> oracle[Install on<br>Oracle Linux]
    other-os -.-> tencent[Install on<br>TencentOS Server]
    other-os -.-> other[Install on<br>Other Linux]

click arch "commercial/deploy-arch/"
click deploy "commercial/deploy-requirements/"
click prepare "commercial/prepare/"
click download "commercial/start-install/#download-offline-package"
click config "commercial/start-install/#edit-clusterconfigyaml"
click install "commercial/start-install/#install"
click ocp "k8s-install/ocp-install-dce5.0/"
click ali "k8s-install/ecs-install-dce5.0/"
click uos "os-install/uos-v20-install-dce5.0/"
click oracle "os-install/oracleLinux-install-dce5.0/"
click tencent "os-install/TencentOS-install-dce5.0/"
click other "os-install/otherlinux/"
```

## Offline Upgrade for Sub-modules

Each sub-module provides a standalone offline package, which you can download and upgrade as needed.

<div class="grid cards" markdown>

- :material-microsoft-azure-devops: [Download Workbench](../download/modules/amamba.md) · [Offline Upgrade](../amamba/offline-upgrade.md)
- :octicons-container-16: [Download Container Management](../download/modules/kpanda.md) · [Offline Upgrade](../kpanda/intro/offline-upgrade.md)
- :material-cloud-check: [Download MultiCloud Management](../download/modules/kairship.md) · [Offline Upgrade](../kairship/intro/offline-upgrade.md)
- :material-warehouse: [Download Container Registry](../download/modules/kangaroo.md) · [Offline Upgrade](../kangaroo/intro/upgrade.md)
- :material-dot-net: [Download Network](../download/modules/spidernet.md) · [Offline Upgrade](../network/intro/offline.md)
- :material-database: [Download HwameiStor](https://github.com/hwameistor/hwameistor/releases) · [Install HwameiStor](https://hwameistor.io/docs/category/installation)
- :fontawesome-solid-computer: [Download Virtual Machine](../download/modules/virtnest.md) · [Offline Upgrade](../virtnest/install/offline-install.md)
- :material-engine: [Download Microservice Engine](../download/modules/skoala.md) · [Offline Upgrade](../skoala/quickstart/skoala-init.md)
- :material-table-refresh: [Download Service Mesh](../download/modules/mspider.md) · [Offline Upgrade](../mspider/install/offline-upgrade.md)
- :material-text-search: [Download Elasticsearch](../download/modules/middleware/elasticsearch.md) · [Offline Upgrade](../middleware/elasticsearch/intro/offline-install.md)
- :material-message-fast: [Download Kafka](../download/modules/middleware/kafka.md) · [Offline Upgrade](../middleware/kafka/intro/offline-install.md)
- :material-server: [Download MinIO](../download/modules/middleware/minio.md) · [Offline Upgrade](../middleware/minio/intro/offline-install.md)
- :material-leaf: [Download MongoDB](../download/modules/middleware/mongodb.md) · [Offline Upgrade](../middleware/mongodb/intro/offline-install.md)
- :material-database: [Download MySQL](../download/modules/middleware/mysql.md) · [Offline Upgrade](../middleware/mysql/intro/offline-install.md)
- :material-elephant: [Download PostgreSQL](../download/modules/middleware/postgresql.md) · [Offline Upgrade](../middleware/postgresql/intro/offline-install.md)
- :material-rabbit: [Download RabbitMQ](../download/modules/middleware/rabbitmq.md) · [Offline Upgrade](../middleware/rabbitmq/intro/offline-install.md)
- :material-lightning-bolt: [Download Redis](../download/modules/middleware/redis.md) · [Offline Upgrade](../middleware/redis/intro/offline-install.md)
- :material-rocket-launch: [Download RocketMQ](../download/modules/middleware/rocketmq.md) · [Offline Upgrade](../middleware/rocketmq/intro/offline-install.md)
- :fontawesome-brands-edge-legacy: [Download Cloud Edge Collaboration](../download/modules/kant.md) · [Offline Upgrade](../kant/intro/offline-upgrade.md)
- :material-devices: [Download Device Management](../download/modules/topohub.md) · [Offline Upgrade](../topohub/intro/install.md)
- :material-monitor-dashboard: [Download Insight](../download/modules/insight.md) · [Offline Upgrade](../insight/quickstart/install/offline-install.md)
- :fontawesome-solid-user-group: [Download Global Management](../download/modules/ghippo.md) · [Offline Upgrade](../ghippo/install/offline-install.md)

</div>

After upgrading a sub-module, you may need to [re-import the license and activate it](../dce/license0.md).

## Contact us

The installation guide may change. Please bookmark this page and follow the update information.

- If you have any installation or usage problems, please
  [give us a feedback](https://github.com/DaoCloud/DaoCloud-docs/issues).

- Scan the QR code and communicate with developers freely:

    ![DCE Community Exchange Group](https://docs.daocloud.io/daocloud-docs-images/docs/images/assist.png)

[Download Center](https://docs.daocloud.io/en/download/){ .md-button }
[Learn about d.run Token Factory](https://docs.daocloud.io/en/tf/){ .md-button }
[Learn about d.run AI OS](https://docs.daocloud.io/en/drun/){ .md-button }
