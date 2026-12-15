# Fine-tune Configuration

A fine-tune configuration saves model weights, training datasets, output location, resources, and training parameters as a reusable configuration, which is then used to create fine-tune tasks. Multiple rounds of fine-tune tasks can be launched from the same configuration; by evaluating the fine-tuning results and continuously adjusting the configuration parameters, you can gradually find the optimal fine-tuning solution.

## Prerequisites

- A model and an accessible weight file have been prepared. See [Model Management](./create-model.md).
- A [dataset](./create-dataset.md) has been created, with the training dataset version ready.
- A file storage directory or PVC for saving training outputs has been prepared.

## Steps

1. In the left navigation, expand **Model Fine-tuning**, choose **Fine-tune Configuration**, and click **Create Fine-tune Configuration**.

    <!-- ![Create entry in the fine-tune configuration list](../images/config-01.png) -->

2. On the **Basic Information** page, enter the configuration name, cluster, and namespace, select the model source, model, and model weight file, then select the training dataset and version.

3. Set the **Output Location**, select the **Fine-tuning Method** and **Training Stage**, and click **Next**. The screenshot uses file storage, LoRA, and SFT as an example; the actual selection should match the model, data, and output storage.

    <!-- ![Basic information of the fine-tune configuration](../images/config-02.png) -->

    | Parameter | Description |
    | --- | --- |
    | Configuration Name | Required. The page notes up to 64 characters, only lowercase letters, numbers, and `-`, starting with a lowercase letter and ending with a lowercase letter or number. |
    | Cluster, Namespace | Select where the fine-tune task will run. Required. |
    | Model Source | Select **Model Plaza** or **Custom Model**; the subsequent model list depends on the source. |
    | Model Name, Model Weight File | Select the model to fine-tune and the weight version. Required. The weight information area shows the storage type, directory, and mount path. |
    | Training Dataset, Dataset Version | Select a created dataset and version. Required. |
    | Output Location | Select the file storage or PVC for saving fine-tuning results, and specify the corresponding directory. |
    | Fine-tuning Method, Training Stage | The screenshot uses **LoRA** and **SFT**. |

4. On the **Fine-tune Configuration** page, set resources, training hyperparameters, LoRA parameters, and advanced parameters, then click **OK**.

    <!-- ![Resource, hyperparameter, LoRA, and advanced configuration](../images/config-03.png) -->

    ### Training Parameters

    The following fields are grouped as they appear on the creation page. The values in the screenshots are examples only and should be adjusted based on model size, data volume, and cluster resources.

    | Group | Parameter | Purpose |
    | --- | --- | --- |
    | Resource Configuration | CPU, Memory, GPU | Specify the computing resources used by the task. After enabling GPU, select GPU resources as required by the page. |
    | Hyperparameter Configuration | Learning Rate, Epochs | Control the magnitude of parameter updates and the number of training passes over the dataset. |
    | Hyperparameter Configuration | Max Gradient Norm | Used for gradient clipping. |
    | Hyperparameter Configuration | Max Samples, Cutoff Length | Limit the number of samples participating in training and the input sequence length. |
    | Hyperparameter Configuration | Compute Type | Select the training computation precision. |
    | Hyperparameter Configuration | Batch Size, Gradient Accumulation Steps | Control the training batch size and the accumulation steps before each parameter update. |
    | Hyperparameter Configuration | Val Size, Learning Rate Scheduler | Set the validation data ratio and how the learning rate changes. |
    | LoRA Parameter Configuration | LoRA Rank, LoRA Alpha, LoRA Dropout | Control the size, scaling, and dropout of the LoRA adapter. |
    | LoRA Parameter Configuration | LoRA+ Learning Rate Ratio, LoRA Target Modules | Specify the LoRA+ ratio and the modules to apply, according to the model architecture. |
    | Advanced Configuration | Quantization Bit, Quantization Method, RoPE Scaling, Acceleration Type, RSLoRA | Select additional training options based on the model and runtime environment. |
    | Advanced Configuration | Logging Steps, Save Steps, Warmup Ratio | Set the logging, saving, and warmup frequencies. |
    | Advanced Configuration | NEFTune Noise Alpha, Optimizer, Gradient Checkpointing | Adjust the training strategy and memory usage. |

5. Return to the configuration list and confirm the new configuration appears. Click the configuration name to view details and update the configuration, and create a fine-tune task from the details page.

    <!-- ![Fine-tune configuration list after creation](../images/config-04.png) -->

    <!-- ![Fine-tune configuration details page](../images/config-05.png) -->

## Next Steps

After the configuration is confirmed, [create a fine-tune task](./create-finetune-task.md).
