# Alert Notification Process Description

When configuring an alert policy in Insight, you have the ability to set different notification sending intervals
for alerts triggered at different levels within the same policy. However, due to the presence of two parameters,
 __group_interval__ and __repeat_interval__ , in the native Alertmanager configuration, the actual intervals for sending
alert notifications may deviate.

## Parameter Configuration

The following is a timing-only configuration example. The receiver has no notification integration, so this configuration
does not send notifications as written. Add an integration to the receiver before using it.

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

**Parameter descriptions:**

- __group_wait__ : Sets how long Alertmanager waits before sending the first notification for an alert group. New alerts in
  the same group that arrive during this wait are included in the first notification. If an alert resolves before the wait ends,
  no notification is sent for it.

- __group_interval__ : Sets the interval between subsequent notifications for the same alert group. At the end of each interval,
  Alertmanager checks whether any new alerts have fired or any alerts have resolved since the previous check. The recurring
  timer starts as soon as __group_wait__ has elapsed. If there are changes, Alertmanager sends a notification.

- __repeat_interval__ : Sets how long to wait before repeating the last notification. If no new alerts have fired or alerts have
  resolved during this time, Alertmanager sends another notification once the repeat interval has elapsed. Alertmanager checks
  whether the repeat interval has elapsed only at each __group_interval__ check, so the actual repeat notification may be later
  than __repeat_interval__ . Set __repeat_interval__ to a multiple of __group_interval__ when possible; otherwise, Alertmanager
  rounds it up to the next __group_interval__ .

When __group_wait__ , __group_interval__ , and __repeat_interval__ are all set, Alertmanager handles notifications for an
alert group as follows:

1. After receiving an alert, Alertmanager waits for the duration specified by __group_wait__ before sending the first
   notification. Alerts in the same group that arrive during the wait are included in that notification. If an alert resolves
   before the wait ends, no notification is sent for it.

2. After the first notification, Alertmanager checks the group periodically at each __group_interval__ . If new alerts have
   fired or alerts have resolved since the previous check, it sends an updated notification.

3. If there are no alert changes, Alertmanager checks whether __repeat_interval__ has elapsed at each
   __group_interval__ check. It sends a repeat notification after that interval has elapsed. Because checks follow
   __group_interval__ , the actual send time may be later than the configured repeat interval. If
   __repeat_interval__ is not a multiple of __group_interval__ , Alertmanager rounds it up to the next
   __group_interval__ .

## Example

The following example defines a memory alert rule named __memHigh__ .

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

With the Alertmanager settings above (__group_wait__ of 30 seconds, __group_interval__ of 5 minutes, and
__repeat_interval__ of 1 hour), the notification timeline is as follows:

- After the first alert fires, Alertmanager waits 30 seconds before sending the first notification.

- If another alert in the same group arrives after the first notification but before the next group check, Alertmanager
  sends an updated notification at 5 minutes 30 seconds. If delivery takes 30 seconds, the log entry is recorded at
  6 minutes.

- The repeat interval starts from the last successfully sent notification recorded in the log. At 1 hour 5 minutes
  30 seconds, the 1-hour interval has not yet elapsed, so no notification is sent. At the next group check
  (1 hour 10 minutes 30 seconds), the repeat interval has elapsed and Alertmanager sends the repeat notification.
