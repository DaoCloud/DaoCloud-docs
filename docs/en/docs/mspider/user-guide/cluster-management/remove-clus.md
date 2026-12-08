---
hide:
  - toc
---

# Remove cluster

To remove a cluster from a hosted mesh, follow these steps.

1. Click __Cluster Management__ in the left navigation bar, and click the __Remove__ button on the right side of the cluster list. Or in the mesh list, click the __...__ button on the far right, and select __Remove__ in the pop-up menu.

    

2. In the pop-up window, verify the information, enter the cluster name as prompted, and click __Delete__ .

    

    Before removing a cluster, complete the required prerequisites, such as:

    - Uninstall injected sidecars.
    - Remove mesh gateways associated with the cluster.
    - Follow the on-screen prompts for other prerequisites.

!!! warning

    If you remove the cluster, you will not be able to centrally manage the cluster through the mesh. In addition, related information such as cluster logs may be lost. Please operate with caution.