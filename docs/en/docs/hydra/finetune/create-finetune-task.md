# Fine-tune Task

A fine-tune task runs training based on a saved fine-tune configuration. When creating the task, you can check the model, dataset, and output location, and adjust the configuration according to the resource requirements of this run.

## Create a Fine-tune Task

### Prerequisites

A [fine-tune configuration](./create-finetune-config.md) has been created, and the model weights, training dataset version, and output storage are available.

### Steps

1. In the left navigation, expand **Model Fine-tuning**, choose **Fine-tune Configuration**, and click the target configuration name. On the configuration details page, click **Create Fine-tune Task**.

    <!-- ![Create a task from the fine-tune configuration details page](../images/task-01.png) -->

2. On the **Basic Information** page, check the configuration name, cluster, model, weights, training dataset, and version. Select the namespace for the task, confirm the output location. If needed, click **Add** to configure environment variables, then click **Next**.

    <!-- ![Basic information of the fine-tune task](../images/task-02.png) -->

    | Parameter | Description |
    | --- | --- |
    | Configuration Name, Cluster | Brought in from the selected fine-tune configuration, used to confirm the task source and target cluster. |
    | Namespace | Select the namespace for this task. Required. |
    | Model Name, Model Weight File | Show the model and weights used for this training. Check the storage type, directory, and mount path. |
    | Training Dataset, Dataset Version | Show the data used for this training. |
    | Output Location | Specify the file storage directory or PVC where training results are written. |
    | Fine-tuning Method, Training Stage | Show the training method selected in the configuration. |
    | Environment Variables | Add key-value pairs as required by the runtime environment. |

3. On the **Fine-tune Configuration** page, check CPU, memory, GPU, and training parameters. The hyperparameters, LoRA parameters, and advanced parameters on the page correspond to the fields used when [creating the fine-tune configuration](./create-finetune-config.md#training-parameters). After confirming that the resources are sufficient and the parameters suit this training, click **OK**.

    <!-- ![Resource and parameter configuration of the fine-tune task](../images/task-03.png) -->

4. View the new task and its status on the configuration details page or in the **Fine-tune Task** list. A task that has not started may show **Pending**; run evaluation or export only after the task succeeds.

    <!-- ![Task list and action menu in the configuration details](../images/task-04.png) -->

    <!-- ![Fine-tune task list](../images/task-05.png) -->

## View the Run

Click the task name to enter the details page, where you can check the training process through **View Logs**, **Metrics**, and **Run Configuration**. The **Metrics** page shows the training loss curve; the **Run Configuration** page shows the model, dataset version, and resource parameters actually used by this task.

<!-- ![Training loss metrics](../images/task-06.png) -->

<!-- ![Run configuration of the fine-tune task](../images/task-07.png) -->

## Next Steps

After the task succeeds, you can [create an evaluation task](./create-evaluation-task.md), or [create an export task](./create-export-task.md) as needed.
