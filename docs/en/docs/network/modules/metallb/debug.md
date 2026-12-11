# Metallb Upgrade and Debug

- [Metallb Upgrade Issues](#metallb-upgrade-issues)
- [Metallb Debug](#metallb-debug)

## Metallb Upgrade Issues

If you did not enable Metallb ARP Mode when installing Metallb, be sure **not to upgrade Metallb by
clicking the upgrade button on the page**; otherwise Metallb will not work properly.

You need to manually enable Metallb ARP Mode through the following steps:

- Go to the custom resource module and create an L2Advertisement resource:

![metallb_l2advertisement](../../images/metallb_l2avertisement.png)

Click `Create via YAML`:

```yaml
apiVersion: metallb.io/v1beta1
kind: L2Advertisement
metadata:
  name: default
  namespace: metallb-system
```

The YAML above indicates that all Metallb IP pools are advertised through this L2Advertisement resource.
If your cluster runs both BGP and ARP modes, you can specify a specific pool for ARP advertisement
in the following way:

```yaml
apiVersion: metallb.io/v1beta1
kind: L2Advertisement
metadata:
  name: default
  namespace: metallb-system
spec:
  ipAddressPools:
  - default-pool
```

The configuration above indicates that only the IP pool `default-pool` is advertised through ARP by
this L2Advertisement resource.

- Go to the custom resource module and create an IPAddressPool resource:

![metallb_ipaddresspool](../../images/metallb-ipaddresspool.png)

Click `Create via YAML` and create the following content:

```yaml
apiVersion: metallb.io/v1beta1
kind: IPAddressPool
metadata:
  name: default
  namespace: metallb-system
spec:
  addresses:
  - 192.168.10.0/24
```

The YAML above creates an IP pool named `default` with the address range `192.168.10.0/24`.

## Metallb Debug

If you encounter network connectivity issues when using Metallb, follow these steps to troubleshoot:

- Check whether the L2Advertisement resource exists. If the L2Advertisement resource has a NodeSelector
  configured, confirm whether any node in the cluster has that label configured.

    ```bash
    kubectl get l2advertisement -n metallb-system
    ```

- Confirm whether the LoadBalancer has a properly running Endpoint.

- Check whether the annotations of the LoadBalancer Service are correct.

- Check whether the IP pool used by the LoadBalancer Service has sufficient IP addresses.

- Get the events of your LoadBalancer Service to obtain key error information:

    ```bash
    kubectl describe svc -n <lb_service_ns> <lb_service_name>
    ```

    > If no event is obtained, recreate the service and then get the events again.

- Confirm whether you have a single-node cluster or all nodes are control plane nodes. If so,
  remove the label `node.kubernetes.io/exclude-from-external-load-balancers` from the control plane nodes:

    ```bash
    kubectl label nodes <Your_Control_Plane_Node> node.kubernetes.io/exclude-from-external-load-balancers-
    ```

- Filter the Metallb component logs by service name to check for related errors. If the logs do not
  reveal an obvious error, edit the metallb-speaker DaemonSet and set its log level to Debug.

    ```bash
    kubectl logs -n metallb-system controller-xxxx | grep <lb_service_name>

    kubectl logs -n metallb-system speaker-xxxx | grep <lb_service_name>
    ```

### Ready wait was not enabled during installation

When initializing ARP mode with the DaoCloud-packaged MetalLB Helm chart, enable **Ready Wait**
(Helm `--wait`) on the installation screen. For example, the
[0.13.12 chart template](https://github.com/DaoCloud/dce-charts-repackage/blob/99b1c42da930884a1ce28ed0b6521633e98e334e/charts/metallb/metallb/templates/arp.yaml)
creates an L2Advertisement through a `post-install` hook when `instances.enabled` is enabled.
Without waiting, the hook may run before the components are ready. Missing resources can have other
causes, so the absence of the wait option alone does not establish the cause.

If the VIP is unreachable and Ready Wait was not enabled, check the Helm installation status, values
and hooks, as well as the resources in the cluster:

```bash
helm status <release_name> -n metallb-system
helm get values <release_name> -n metallb-system --all
helm get hooks <release_name> -n metallb-system
kubectl get l2advertisements,ipaddresspools -n metallb-system
```

Replace `<release_name>` with the actual Helm release name. If resources are missing, investigate the
installation errors and original configuration. When restoring them, preserve the original address
pool, node selectors, interfaces and other settings instead of overwriting them with example settings.
If the resources exist, continue checking their address pools, node selectors and other settings.
