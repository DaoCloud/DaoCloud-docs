# Dataset Management

A dataset stores the data required for fine-tuning training. The same dataset can have multiple versions, and each version is associated with file storage or PVC storage in the cluster, along with the data format and field mapping.

## Prerequisites

- You have entered the target workspace and prepared the data files for training.
- A file storage directory or PVC has been prepared in the target cluster. When selecting the storage type, make sure the data files are located in the selected directory or PVC.

## Create a Dataset

1. In the left navigation, expand **Model Fine-tuning**, choose **Dataset**, and click **Create Dataset**.

    <!-- ![Create entry in the dataset list](../images/dataset-01.png) -->

2. Enter the dataset name and description, then click **OK**. The name is required; the page notes that the name can be up to 63 characters, supports lowercase letters, numbers, `-`, and `.`, and must start and end with a letter or number. The description is optional, up to 800 characters.

    <!-- ![Enter the dataset name and description](../images/dataset-02.png) -->

3. Return to the list, confirm that the new dataset has been created, and click its name to go to the details page.

    <!-- ![Dataset created successfully](../images/dataset-03.png) -->

## Add a Dataset Version

1. On the dataset details page, in the **Data Versions** area, click **Add Version**.

    <!-- ![Add Version entry on the dataset details page](../images/dataset-04.png) -->

2. Enter the version identifier and select the cluster, then choose the **Storage Location**. Depending on where the data resides, complete one of the following configurations:

    - **File Storage**: enter or select a file directory. If no directory has been prepared, click **Go Create**.
    - **PVC Storage**: select the namespace and PVC. If the data is in a directory under the PVC, enter the subpath.

    <!-- ![File storage version configuration](../images/dataset-05.png) -->

    <!-- ![PVC storage version configuration](../images/dataset-06.png) -->

3. Select the **Dataset Type** and fill in the **Field Mapping** according to the actual data fields. The page provides two types, **Alpaca** and **ShareGPT**, as well as a **Load Template** entry. In the screenshot, the task type shows **SFT**. The field mapping should be consistent with the actual data structure in the storage directory.

4. Click **OK**, then check the version identifier, cluster, storage location, storage directory, mount path, and task type in the version list.

    <!-- ![Dataset version list](../images/dataset-08.png) -->

    | Parameter | Description |
    | --- | --- |
    | Version Identifier | Distinguishes versions of the same dataset. Required. |
    | Cluster | The target cluster where the data resides. Required. |
    | Storage Location | Select file storage or PVC storage. Required. Subsequent fields change with the selection. |
    | Directory / Namespace, PVC, Subpath | Point to the actual location of the data files. File storage requires a directory; PVC storage requires a namespace and PVC, with an optional subpath. |
    | Dataset Type | Select Alpaca or ShareGPT according to the data content. |
    | Task Type | In the screenshot, the fine-tuning task type is SFT. |
    | Field Mapping | Establish the mapping between data fields and the training format. You can start from a template. |
    | Mount Path | The path used by tasks to access the dataset, shown in the version list. |

### Update an Existing Version

In the version list, click **┇** to the right of the target version, choose **Update**, modify the version configuration as needed, and click **OK**. After the update, re-check the storage directory and mount path in the version list.

<!-- ![Update a dataset version](../images/dataset-07.png) -->

## Next Steps

After the dataset and versions are ready, [create a fine-tune configuration](./create-finetune-config.md).
