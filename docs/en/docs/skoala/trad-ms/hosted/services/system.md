---
hide:
  - toc
---

# Create System Rules

System rules control the application's incoming traffic from a holistic perspective. By combining monitoring metrics such as application load, overall average response time (RT), incoming QPS (Queries Per Second), and thread count, system rules aim to balance the incoming traffic and system load, allowing the system to run as close to maximum throughput as possible while ensuring overall stability.

System rules are applied to the entire application, not individual resources, and only affect incoming traffic.

Follow the steps below to create a system rule:

1. Click the name of the target managed registry, then click __Service List__ in the left sidebar. Click the more options button on the right and select __Governed__.

    > The microservice you want to govern must have its __Governable__ status set to `True` to proceed.

    ![Service list](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/skoala/images/gov00.png)

2. Select __System Rules__, then click __Create System Rules__ on the right side.

    ![System rules](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/skoala/images/gov14.png)

3. Select a threshold type and enter its corresponding threshold, then click __OK__ in the bottom right corner. The threshold types are described below:

    - Load: Trigger system protection when the system load (average load in 1 minute) exceeds the threshold and the current concurrent thread count exceeds the system capacity. The system capacity is calculated by `maxQps * minRt`. The recommended value is usually CPU cores * 2.5.
    - RT: Trigger a system flow control rule when the average response time of all incoming traffic on a single machine reaches the threshold (in milliseconds).
    - Thread Count: Trigger a system flow control rule when the concurrent thread count of all incoming traffic on a single machine reaches the threshold.
    - Entrance QPS: Trigger a system flow control rule when the QPS of all incoming traffic on a single machine reaches the threshold.
    - CPU utilization: Trigger a system flow control rule when the system's CPU usage exceeds the threshold (range 0.0-1.0).

    ![Create a system rule](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/skoala/images/gov15.png)

4. After creating the rule, you can view it in the list of system rules. Click the more options button on the right side to update or delete the rule.

    ![System rule list](https://docs.daocloud.io/daocloud-docs-images/docs/en/docs/skoala/images/gov16.png)

Refer to the video tutorial: [Sentinel System Rules](../../../../videos/skoala.md#sentinel-system-rules)
