# Probe

Probe refers to the use of black-box monitoring to regularly test the connectivity of targets through HTTP, TCP, and other methods, enabling quick detection of ongoing faults.

Insight uses the [Prometheus Blackbox Exporter](https://github.com/prometheus/blackbox_exporter) tool to probe the network using protocols such as HTTP, HTTPS, DNS, TCP, and ICMP, and returns the probe results to understand the network status.

## Prerequisites

The __insight-agent__ has been successfully deployed in the target cluster and is in the __Running__ state.

## View Probes

1. Go to the __Insight__ product module.
2. Select __Infrastructure__ -> __Probes__ in the left navigation bar.

    - Click the cluster or namespace dropdown in the table to switch between clusters and namespaces.
    - You can click the ⚙️ icon on the right to modify the displayed columns. By default, they are probe name, probe method, probe target, connectivity status, and creation time.
    - The connectivity status has 3 types:
        - Normal: The probe successfully connects to the target, and the target returns the expected response.
        - Abnormal: The probe fails to connect to the target, or the target does not return the expected response.
        - Pending: The probe is attempting to connect to the target.
    - You can type a name in the 🔍 search box to perform a fuzzy search for certain probe tasks.

    ![probe](https://docs.daocloud.io/daocloud-docs-images/docs/zh/docs/insight/images/probe00.png){ width=1000px}

## Create a Probe

1. Click __Create Probe__ .
2. Fill in the basic information and click __Next__ .

    - Cluster: Select the cluster for the probe task.
    - Namespace: The namespace where the probe task is located.

    ![probe](https://docs.daocloud.io/daocloud-docs-images/docs/zh/docs/insight/images/probe01.png){ width=1000px}

3. Configure the probe parameters.

    - Blackbox Instance: Select the blackbox instance responsible for the probe.
    - Probe Method:
        - HTTP: Sends HTTP or HTTPS requests to the target URL to check its connectivity and response time. This can be used to monitor the availability and performance of websites or web applications.
        - TCP: Establishes a TCP connection to the target host and port to check its connectivity and response time. This can be used to monitor TCP-based services such as web servers and database servers.
        - Other: Supports custom probe methods by configuring ConfigMap. For more information, refer to: [Custom Probe Methods](../collection-manag/probe-module.md)
    - Probe Target: The target address of the probe, supports domain names or IP addresses.
    - Labels: Custom labels that will be automatically added to Prometheus' labels.
    - Probe Interval: The interval between probes.
    - Probe Timeout: The maximum waiting time when probing the target.

    ![probe](https://docs.daocloud.io/daocloud-docs-images/docs/zh/docs/insight/images/probe02.png){ width=1000px}

4. After configuring, click **OK** to complete the creation.

!!! warning

    After the probe task is created, it takes about 3 minutes to synchronize the configuration. During this period, no probes will be performed, and probe results cannot be viewed.

## Edit a Probe

Click __┇__ -> __Edit__ on the right side of the list, and click __OK__ after completing the edit.

![probe](https://docs.daocloud.io/daocloud-docs-images/docs/zh/docs/insight/images/probe04.png){ width=1000px}

## View Monitoring Dashboards

Click the probe name to view the monitoring status of each target in the probe task, which displays the probe results for the network conditions in the form of charts.

![probe](https://docs.daocloud.io/insight/images/probe03.png){ width=1000px}

| Metric Name | Description |
| -- | -- |
| Current Status Response | Shows the probe target's current status (for example, UP), not its HTTP status code. See the HTTP Status Code panel for the HTTP response code. |
| Ping Status | Indicates whether the probe request was successful. 1 indicates a successful probe request, and 0 indicates a failed probe request. |
| IP Protocol | Indicates the IP protocol version used in the probe request. |
| SSL Expiry | Represents the earliest expiration time of the SSL/TLS certificate. |
| DNS Response (Latency) | Represents the duration of the entire probe process in seconds. |
| HTTP Duration | Represents the duration of the entire process from sending the request to receiving the complete response. |

## Custom Metrics Alert

After creating a blackbox probing task, besides checking the health status of the probe target via the monitoring 
dashboard, you can also create corresponding alert rules based on the metrics related to the probing. Specifically, 
Prometheus Blackbox Exporter generates a series of metrics from the probing results, with the most commonly used ones 
listed as follows:


| Metric | Description |
| ------ | ------ |
| probe_success | Ping status |
| probe_http_ssl | SSL verification result |
| probe_ssl_earliest_cert_expiry | Earliest SSL certificate expiration date|
| probe_ip_protocol | IP protocol being used |
| probe_http_status_code | HTTP status code returned |
| probe_http_duration_seconds | HTTP request duration |
| probe_http_version | HTTP version|

Commonly used alert rules are configured as below:

```yaml
apiVersion: operator.victoriametrics.com/v1beta1
kind: VMRule
metadata:
  labels:
    operator.insight.io/managed-by: insight
  name: probe-alert-rule
  namespace: test1
spec:
  groups:
    - name: probe
      rules:
        - alert: ProbeFailed
          annotations:
            description: Probe job {{ .labels.job }} access {{ .labels.instance }} in namespace {{ .labels.namespace }} target down for 15s
            value: '{{$value}}'
          expr: probe_success == 0
          for: 15s
          labels:
            severity: critical
        - alert: SlowProbe
          annotations:
            description: Probe job {{ .labels.job }} access {{ .labels.instance }} in namespace {{ .labels.namespace }} took more than 1s to complete
            value: '{{$value}}'
          expr: avg_over_time(probe_duration_seconds[1m]) > 1
          for: 1m
          labels:
            severity: warning
```

## Delete a Probe

Click __┇__ -> __Delete__ on the right side of the list, and click __OK__ after confirming.

![probe](https://docs.daocloud.io/daocloud-docs-images/docs/zh/docs/insight/images/probe05.png){ width=1000px}

!!! caution

    Delete operations cannot be recovered, so proceed with caution.
