---
hide:
   - toc
---

# System Configuration

 __System Configuration__ displays the default storage time of metrics, logs, traces and the default Apdex threshold.

1. Click the left navigation bar and select __System Configuration__.

    ![System Configuration](https://docs.daocloud.io/daocloud-docs-images/docs/zh/docs/insight/images/systemconfig00.png)

2. To change the storage duration for historical alerts, click __Edit__ and enter the desired duration.

    When the storage duration is set to "0", the historical alerts will not be cleared.

    ![System Configuration](https://docs.daocloud.io/daocloud-docs-images/docs/zh/docs/insight/images/sysconfig02.png)

3. To modify the default topology-rendering configuration, click __Edit__ and set the topology thresholds as needed.

    Each threshold must be greater than 0. Enter the thresholds in ascending order, and keep them within the minimum and maximum values.

    ![Topology Configuration](https://docs.daocloud.io/daocloud-docs-images/docs/zh/docs/insight/images/map-setting.png)

!!! note

    To modify other configurations, please click to view [How to modify the system configuration?](modify-config.md)
