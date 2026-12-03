---
hide:
  - toc
---

# Dashboard

The dashboard is the overview home page of the platform, bringing together cluster running status, resource usage, health status, and alert information to help you quickly grasp global data.

![Dashboard](../images/ipavo01.png)

## UI Overview

The dashboard consists of several information cards, described below:

| Area | Description |
|---|---|
| Container Statistics | A hexagon chart shows the health distribution of clusters (shaded by ranges such as 90-100%, 80-90%, 60-80%, 40-60%, and 0-40%), along with a summary of running containers and containers in other states. |
| CPU and Memory Usage | Line charts show recent CPU and memory usage trends for the selected cluster, making it easy to observe load changes. |
| Health Status | Shows the healthy counts of clusters, nodes, and pods (for example, 4/4 clusters, 9/9 nodes, and 523/553 pods), giving an intuitive view of whether resources at each level are healthy. |
| Alerts | Summarizes alert counts by three severity levels — Critical, Warning, and Info — and lists the most recent alert events for timely detection and handling of anomalies. |
| Cluster Statistics | Lists the clusters managed by the platform along with the total number of clusters and nodes, so you can quickly locate a specific cluster. |
| Resource Usage | Donut charts show the used and total proportions of CPU, memory, pods, and disk, making it easy to assess resource levels. |
| Feature Overview | Provides shortcuts to modules such as Container Management, Observability, Microservice Engine, Multi-cloud Orchestration, Service Mesh, Image Registry, and Application Workbench. |
