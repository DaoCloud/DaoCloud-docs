# 告警通知流程说明

在创建告警策略时，可观测性 Insight 支持为同策略下不同级别触发的告警配置不同的通知发送间隔，但由于在 Alertmanager 原生配置中存在 __group_interval__ 和 __repeat_interval__ 两个参数，会导致告警通知的实际发送间隔存在偏差。

## 参数配置

以下配置示例仅用于说明时间参数。接收器尚未配置通知集成，因此此配置本身不会发送通知；使用前请为接收器添加通知集成。

```yaml
route:  
  receiver: default
  group_by: ["alertname"]
  group_wait: 30s
  group_interval: 5m
  repeat_interval: 1h

receivers:
- name: default
```

**参数说明：**

- __group_wait__ ：用于设置首次发送一组告警通知前的等待时间。在等待期间，同一组中的新告警会合并到首次通知中；如果告警在等待时间结束前恢复，则不会发送通知。

- __group_interval__ ：用于设置同一组告警后续通知之间的间隔。周期计时器在 __group_wait__ 结束后开始运行。每次间隔结束时，Alertmanager 都会检查自上次检查以来是否有新告警触发或告警恢复；如果有，则发送通知。

- __repeat_interval__ ：用于设置重复发送上一次通知前的等待时间。如果此期间没有新告警触发或告警恢复，Alertmanager 会在重复间隔到期后再次发送通知。Alertmanager 只会在每次 __group_interval__ 检查时判断重复间隔是否到期，因此实际重复通知时间可能晚于 __repeat_interval__ 。建议将 __repeat_interval__ 设置为 __group_interval__ 的整数倍；否则，Alertmanager 会将其向上取整到下一个 __group_interval__ 。

当同时设置了 __group_wait__ 、 __group_interval__ 和 __repeat_interval__ 参数时，Alertmanager 按以下方式处理同一告警组：

1. 收到告警后，Alertmanager 等待 __group_wait__ 指定的时间，再发送首次通知。等待期间到达的同组告警会包含在首次通知中；如果告警在等待结束前恢复，则不会发送通知。

2. 首次通知之后，Alertmanager 按 __group_interval__ 定期检查告警组。若自上次检查以来有新告警触发或告警恢复，则发送更新后的通知。

3. 如果没有告警变化，Alertmanager 会在每次 __group_interval__ 检查时判断 __repeat_interval__ 是否已到期；到期后发送重复通知。由于检查按 __group_interval__ 进行，实际发送时间可能晚于配置的重复间隔。

## 举例说明

以下示例使用内存告警规则 __memHigh__ ，与下方时间线中的告警一致：

```yaml
groups:
  - name: critical_alerts
    rules:
      - alert: memHigh
        expr: xx_mem > 70
        for: 5m
        labels:
          severity: critical
        annotations:
          summary: "High memory usage detected on instance {{ $labels.instance }}"
```

结合前述 Alertmanager 配置（__group_wait__ 为 30 秒、__group_interval__ 为 5 分钟、__repeat_interval__ 为 1 小时），通知流程如下：

- 首个告警触发后，Alertmanager 等待 30 秒发送首次通知。
- 时间线中的另一个同组告警在首次通知后、下一次分组检查前到达；Alertmanager 在 5 分 30 秒时发送更新通知。若发送耗时 30 秒，日志记录时间为 6 分钟。
- 重复间隔从上次通知成功并记录日志时开始计算，因此到 1 小时 5 分 30 秒时，1 小时的重复间隔尚未到期，不会发送通知。到下一次分组检查（1 小时 10 分 30 秒）时，重复间隔已到期，Alertmanager 才会发送重复通知。

     ![memHigh 告警通知时间线](https://docs.daocloud.io/daocloud-docs-images/docs/zh/docs/insight/images/alertnotifacation.png)
