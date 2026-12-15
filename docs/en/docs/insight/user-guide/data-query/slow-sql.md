# Slow SQL Analysis (Beta)

Insight supports collecting and analyzing slow SQL queries in your cluster to help you quickly identify database performance bottlenecks. On the Slow SQL Analysis page, you can filter slow SQL records by cluster, namespace, service, database type, and more. You can view slow request trends and error rate changes, and inspect specific SQL statements, execution times, and call sources through the Slow SQL list to assist in optimizing database query performance.

!!! note

    Slow SQL Analysis is a Beta feature. You need to enable `server.featureGates.slowSql.enabled` in the Insight configuration before using it.

## Prerequisites

- insight-agent is installed in the cluster and is in the __Running__ state.
- Slow SQL Analysis is enabled in the Insight configuration.

## Procedure

1. Click __Observability__ in the top navigation bar.
2. In the left navigation pane, expand __Traces__ and select __Slow SQL Analysis__.

    - Queries slow SQL data from the last 15 minutes by default;
    - You can specify the cluster and namespace via URL parameters, for example `?cluster=<cluster-name>&namespace=<namespace>`;

    ![slow-sql](../../image/slow-sql00.png){ width="1000" }

3. Select a time range at the top of the page (e.g., last 15 minutes, last 1 hour). Click the refresh button in the upper-right corner to manually refresh data.
4. Click __Filter__ to expand the filter panel and set the following filter criteria:

    - **Cluster**: Select the target cluster. By default, it is automatically matched based on the login account's permissions;
    - **Namespace**: Select the target namespace;
    - **Service**: Select the source service that called the SQL;
    - **Database Type**: Select the database type (e.g., MySQL, PostgreSQL, etc.);
    - **Database Address**: Filter by database address;
    - **SQL Statement**: Search SQL statements by keyword.

5. The middle section of the page displays three trend charts reflecting the overall slow SQL trends within the selected time range:

    - **Slow Request Count**: The trend of total slow SQL requests over time;
    - **Average Latency**: The trend of average execution latency (milliseconds) of slow SQL requests over time;
    - **Slow Request Error Rate**: The trend of error rate (percentage) of slow SQL requests over time.

6. The __Slow SQL List__ at the bottom of the page displays slow SQL records in a table with the following columns:

    - **Database Address**: The database address where the SQL was executed;
    - **Database Type**: The database type;
    - **Calling Service**: The source service that initiated the SQL call;
    - **SQL Statement**: The specific SQL statement content;
    - **Slow Request Count**: The total number of slow requests for this SQL within the selected time range;
    - **Average Latency**: The average execution latency of this SQL;
    - **Error Rate**: The proportion of failed executions for this SQL.

    Use the __Show 20 Results__ dropdown in the upper-right corner of the list to adjust the number of displayed results.

7. Click a record in the list to open the __SQL Analysis__ detail panel on the right side, which includes:

    - **Basic Information**: Database address, database type, calling service, and SQL statement;
    - **Calling Container Groups**: A donut chart showing the proportion of calls from each container group;
    - **Slow Request Count**, **Average Latency**, **Slow Request Error Rate**: Trend charts for this SQL;
    - **Call Details**: A table showing each call's container group, status, latency, start time, along with corresponding TraceID and SpanID (which can be clicked to navigate to the trace details).

    ![slow-sql-detail](../../image/slow-sql01.png){ width="1000" }

!!! note

    If there is no slow SQL data within the current time range, the trend charts and list will display "No Data" or "No data available" prompts. Try expanding the time range or adjusting the filter criteria.