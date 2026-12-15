# RabbitMQ data migration

Data for RabbitMQ includes metadata (RabbitMQ users, vhosts, queues, exchanges, and bindings) and message data, where message data is stored in a separate message store.

Due to business needs, it is required to migrate the data on the __rabbitmq-cluster-a__ cluster to the __rabbitmq-cluster-b__ cluster.

## Data Migration Steps

!!! info

    Starting with V3.7.0, RabbitMQ stores all message data in the __msg_stores/vhosts__ directory, with subdirectories for each vhost.
    Each vhost directory is hash-named and contains a __.vhost__ file with the vhost name, so that a particular vhost's message set can be backed up individually.
    Learn about [more information](https://www.rabbitmq.com/backup.html).

RabbitMQ data migration can adopt the following two solutions:

- Option 1: Do not migrate data, switch the production end first, and then switch the consumer end.
- Option 2: Migrate the data first, and then switch the production end and the consumer end at the same time.

### Option One

Without migrating data, switch the production end first, and then switch the consumer end.

#### Operating procedures

1. Switch the message producer to the cluster __rabbitmq-cluster-b__ , and stop producing messages to the __rabbitmq-cluster-a__ cluster.
2. The consumer consumes messages from both __rabbitmq-cluster-a__ and __rabbitmq-cluster-b__ at the same time. When all messages in __rabbitmq-cluster-a__ have been consumed, switch the consumer to __rabbitmq-cluster-b__ to complete the migration.

#### Verification

- Check the RabbitMQ Management Web UI.

    <!--screenshot-->

- Call the API to view

    ```shell
    curl -s -u username:password -XGET http://ip:port/api/overview
    ```

    Parameter Description:

    - username: the account of the RabbitMQ Management WebUI using the __rabbitmq-cluster-a__ cluster
    - password: the password for the RabbitMQ Management WebUI using the __rabbitmq-cluster-a__ cluster
    - ip: the IP address of the RabbitMQ Management WebUI using the __rabbitmq-cluster-a__ cluster
    - port: the port number of the RabbitMQ Management WebUI using the __rabbitmq-cluster-a__ cluster

- In the source cluster's top-level __Overview__ view, confirm that both ready messages (Ready) and unacknowledged messages (Unacked) are 0.
  Alternatively, check that `queue_totals.messages_ready` and `queue_totals.messages_unacknowledged` in the API response above are both 0.
  Make sure the account can view statistics for all vhosts in the source cluster; otherwise, the totals may be incomplete. Missing statistics must not be treated as 0.

    A single queue's __Overview__ on the __Queues__ page only verifies that queue, not the entire cluster.

    <!--screenshot-->

### Option II

Migrate the data first, and then switch the production end and the consumer end at the same time. Data migration is done with the help of the shovel plugin.

> The principle of shovel data migration is to consume the messages in the __rabbitmq-cluster-a__ cluster and produce the messages to the __rabbitmq-cluster-b__ cluster. After the migration, the messages in the __rabbitmq-cluster-a__ cluster are cleared. It is recommended to migrate offline, and the business will be interrupted.

Both __rabbitmq-cluster-a__ and __rabbitmq-cluster-b__ need to enable the shovel plugin.

<!--screenshot-->

Parameter Description:

- Name: Configure the name of the shovel.
- Source: Specify the protocol type, the source cluster address of the connection, and the type of the source.
- Prefech count: Indicates the number of messages in the shovel's internal cache (the cache part from the source cluster to the destination cluster).
- Auto-delete: The default is Never, which means that the cluster message will not be deleted. If it is set to __After initial length transferred__ , it will be deleted after the message transfer is completed.
- Destination: Specify the protocol type, the connection target cluster address, and the type of the target end.
- Add forwarding headers: If set to __true__ , the x-shoveled header attribute will be added to the forwarded message.
- Reconnect delay: Specify the time to wait before re-establishing the connection when the Shovel link fails, in seconds. If set to 0, there will be no reconnection action, that is, Shovel will stop working when the first connection fails. The default is 5 seconds.
- Acknowledgment mode: Refer to Federation configuration.

    - __no ack__ means that no message acknowledgment is required;
    - __on publish__ means that Shovel will send each message to the destination and then send a message confirmation to the source;
    - __on confirm__ indicates that Shovel will use the publisher confirm mechanism to send a message confirmation to the source after receiving the message confirmation from the destination.

#### Number of messages before migration

<!--screenshot-->

#### Configure shovel information

<!--screenshot-->

#### shovel running status

<!--screenshot-->

Migration starts when the shovel status is "running". After the data migration is complete, switch the production end and consumer end to the __rabbitmq-cluster-b__ cluster to complete the migration process.

#### Number of messages after migration

- rabbitmq-cluster-a cluster message situation

    <!--screenshot-->

- rabbitmq-cluster-b cluster message status

    <!--screenshot-->