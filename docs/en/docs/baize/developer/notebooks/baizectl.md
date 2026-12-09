---
MTPE: windsonsea
Date: 2024-08-05
---

# baizectl CLI Usage Guide

`baizectl` is a command line tool provided by AI Lab for model developers and data scientists. Use it in Notebooks to manage training jobs, datasets, and runtime environments, and to connect to Kubernetes clusters and workspaces.

This guide follows the typical workflow: connect first, submit and monitor jobs next, and then manage datasets and runtime environments.

<div class="grid cards" markdown>

- :one: [Installation and Connection](#install)
- :two: [Command Basics](#basics)
- :three: [Job Management](#jobs)
- :four: [Datasets and Runtime Environments](#data)
- :five: [Advanced Usage](#advanced)
- :six: [FAQ](#faq)

</div>

## Installation and Connection { #install }

`baizectl` is integrated into AI Lab. After you create and start a Notebook, you can use `baizectl` directly in the Notebook terminal without installing it separately.

!!! tip "Use baizectl directly in a Notebook"

    In most cases, you do not need to configure connection parameters manually. Keep the default `--mode auto`, and `baizectl` will select the appropriate connection method based on the current environment.

When using `baizectl` for the first time, check the version and available commands:

```bash
# Show the version
baizectl version

# Show available commands
baizectl --help
```

??? info "Full baizectl help and version output"

    ```bash
    jovyan@19d0197587cc:/$ baizectl
    AI platform management tool

    Usage:
      baizectl [command]

    Available Commands:
      completion  Generate the autocompletion script for the specified shell
      data        Management datasets
      help        Help about any command
      job         Manage jobs
      login       Login to the platform
      version     Show cli version

    Flags:
          --cluster string     Cluster name to operate
      -h, --help               help for baizectl
          --mode string        Connection mode: auto, api, notebook (default "auto")
      -n, --namespace string   Namespace to use for the operation. If not set, the default Namespace will be used.
      -s, --server string      access base URL
          --skip-tls-verify    Skip TLS certificate verification
          --token string       access token
      -w, --workspace int32    Workspace ID to use for the operation

    Use "baizectl [command] --help" for more information about a command.
    ```

    ```bash
    (base) jovyan@den-0:~$ baizectl version
    baizectl version: v0.5.0, commit sha: ac0837c4
    ```

To connect to another cluster, namespace, or workspace, use the [global options](#global-options) described below.

## Command Basics { #basics }

### Command Format

The basic command format is:

```bash
baizectl [command] [subcommand] [flags]
```

- `command`: command group, such as `job` or `data`.
- `subcommand`: specific operation, such as `job submit` or `data ls`.
- `flags`: optional parameters used to specify the image, resources, output format, and other settings.

View help for any command:

```bash
# Show help for a command group
baizectl job --help

# Show help for a specific command
baizectl job submit --help
```

### Command Quick Reference

| Operation | Command |
| --- | --- |
| Submit a job | `baizectl job submit [flags] -- command ...` |
| List jobs | `baizectl job ls` |
| View job logs | `baizectl job logs <job-name> -f` |
| Restart a job | `baizectl job restart <job-name>` |
| Delete a job | `baizectl job delete <job-name>` |
| List datasets | `baizectl data ls` |
| List runtime environments | `baizectl data ls --runtime-env` |

### Global Options { #global-options }

The following options apply to most `baizectl` commands:

| Option | Description |
| --- | --- |
| `--cluster string` | Cluster to operate on. |
| `-n, --namespace string` | Namespace to use. If omitted, the default namespace is used. |
| `-w, --workspace int32` | Workspace ID. |
| `-s, --server string` | Base URL of the platform. |
| `--token string` | Access token. |
| `--mode string` | Connection mode. Supported values: `auto`, `api`, and `notebook`. Default: `auto`. |
| `--skip-tls-verify` | Skip TLS certificate verification. Use only when debugging self-signed certificates. |
| `-h, --help` | Show help information. |

## Job Management { #jobs }

Use `baizectl job` to manage distributed training jobs throughout their lifecycle, including submission, listing, logs, restart, and deletion.

```bash
baizectl job --help
```

??? info "Full help output for the job command"

    ```bash
    jovyan@19d0197587cc:/$ baizectl job
    Manage jobs

    Usage:
      baizectl job [command]

    Available Commands:
      delete      Delete a job
      logs        Show logs of a job
      ls          List jobs
      restart     restart a job
      submit      Submit a job

    Flags:
      -h, --help            help for job
      -o, --output string   Output format. One of: table, json, yaml (default "table")
          --page int        Page number (default 1)
          --page-size int   Page size (default -1)
          --search string   Search query
          --sort string     Sort order
          --truncate int    Truncate output to the given length, 0 means no truncation (default 50)

    Use "baizectl job [command] --help" for more information about a command.
    ```

### Submit a Training Job { #submit-job }

Use `baizectl job submit` to submit a job. The minimum command format is:

```bash
baizectl job submit --image <image> -- <command>
```

In this command:

- `--image` specifies the container image.
- Parameters after `--` are executed as the command inside the container.
- If `--name` is omitted, the system generates a job name automatically.

#### Common Parameters

| Parameter | Description |
| --- | --- |
| `--name string` | Job name. If omitted, a name is generated automatically. |
| `-t, --job-type string` | Job type: `PYTORCH`, `TENSORFLOW`, or `PADDLE`. Default: `PYTORCH`. |
| `--image string` | Container image. Required when `--from-notebook false` is used. |
| `--workers int` | Number of workers. Default: `1`. Values greater than `1` create a distributed job. |
| `--queue string` | Job queue. The queue must already exist. |
| `--priority string` | Job priority: `baize-high-priority`, `baize-medium-priority`, or `baize-low-priority`. |
| `--requests-resources stringArray` | Requested resources, for example `cpu=1,memory=1Gi,nvidia.com/gpu=1`. |
| `--resources stringArray` | Resource limits. Uses the same format as `--requests-resources`. |
| `-d, --datasets stringArray` | Datasets to mount, in the format `datasetName:mountPath`. |
| `-e, --envs stringArray` | Environment variables, in the format `key=value`. |
| `--pvcs stringArray` | PVCs to mount, in the format `pvcName:mountPath`. |
| `--working-dir string` | Working directory. In Notebook mode, the current file directory is used by default. |
| `--shm-size int32` | Shared memory size in MiB. Usually required for distributed training. |
| `--runtime-env string` | Runtime environment. Query available environments with `baizectl data ls --runtime-env`. |
| `--tensorboard-log-dir string` | TensorBoard log directory. |
| `--max-retries int32` | Maximum number of retries after a job failure. |
| `--max-run-duration int` | Maximum runtime in seconds. |
| `--restart-policy string` | Restart policy: `on-failure`, `never`, or `always`. Default: `on-failure`. |
| `-x, --from-notebook string` | Whether to reuse the current Notebook configuration. Supported values: `auto`, `true`, and `false`. Default: `auto`. |

??? info "Full help output for the submit command"

    ```bash
    (base) jovyan@den-0:~$ baizectl job submit --help
    Submit a job

    Usage:
      baizectl job submit [flags] -- command ...

    Aliases:
      submit, create

    Examples:
    # Submit a job to run the command "torchrun python train.py"
    baizectl job submit -- torchrun python train.py
    # Submit a job with 2 workers(each pod use 4 gpus) to run the command "torchrun python train.py" and use the image "pytorch/pytorch:1.8.1-cuda11.1-cudnn8-runtime"
    baizectl job submit --image pytorch/pytorch:1.8.1-cuda11.1-cudnn8-runtime --workers 2 --resources nvidia.com/gpu=4 -- torchrun python train.py
    # Submit a tensorflow job to run the command "python train.py"
    baizectl job submit --tensorflow -- python train.py


    Flags:
          --annotations stringArray                       The annotations of the job, the format is key=value
          --auto-load-env                                 It only takes effect when executed in Notebook, the environment variables of the current environment will be automatically read and set to the environment variables of the Job, the specific environment variables to be read can be specified using the BAIZE_MAPPING_ENVS environment variable, the default is PATH,CONDA_*,*PYTHON*,NCCL_*, if set to false, the environment variables of the current environment will not be read. (default true)
          --commands stringArray                          The default command of the job
      -d, --datasets stringArray                          The dataset bind to the job, the format is datasetName:mountPath, e.g. mnist:/data/mnist
      -e, --envs stringArray                              The environment variables of the job, the format is key=value
      -x, --from-notebook string                          Define whether to read the configuration of the current Notebook and directly create tasks, including images, resources, and dataset.
                                                          auto: Automatically determine the mode according to the current environment. If the current environment is a Notebook, it will be set to notebook mode.
                                                          false: Do not read the configuration of the current Notebook.
                                                          true: Read the configuration of the current Notebook. (default "auto")
      -h, --help                                          help for submit
          --image string                                  The image of the job, it must be specified if fromNotebook is false.
      -t, --job-type string                               Job type: PYTORCH, TENSORFLOW, PADDLE (default "PYTORCH")
          --labels stringArray                            The labels of the job, the format is key=value
          --max-retries int32                             number of retries before marking this job failed
          --max-run-duration int                          Specifies the duration in seconds relative to the startTime that the job may be active before the system tries to terminate it
          --name string                                   The name of the job, if empty, the name will be generated automatically.
          --paddle                                        PaddlePaddle Job, has higher priority than --job-type
          --priority string                               The priority of the job, current support baize-medium-priority, baize-low-priority, baize-high-priority
          --pvcs stringArray                              The pvcs bind to the job, the format is pvcName:mountPath, e.g. mnist:/data/mnist
          --pytorch                                       Pytorch Job, has higher priority than --job-type
          --queue string                                  The queue to used
          --requests-resources stringArray                Similar to resources, but sets the resources of requests
          --resources stringArray                         The resources of the job, it is a string in the format of cpu=1,memory=1Gi,nvidia.com/gpu=1, it will be set to the limits and requests of the container.
          --restart-policy string                         The job restart policy (default "on-failure")
          --runtime-envs baizectl data ls --runtime-env   The runtime environment to use for the job, you can use baizectl data ls --runtime-env to get the runtime environment
          --shm-size int32                                The shared memory size of the job, default is 0, which means no shared memory, if set to more than 0, the job will use the shared memory, the unit is MiB
          --tensorboard-log-dir string                    The tensorboard log directory, if set, the job will automatically start tensorboard, else not. The format is /path/to/log, you can use relative path in notebook.
          --tensorflow                                    Tensorflow Job, has higher priority than --job-type
          --workers int                                   The workers of the job, default is 1, which means single worker, if set to more than 1, the job will be distributed. (default 1)
          --working-dir string                            The working directory of job container, if in notebook mode, the default is the directory of the current file
    ```

#### Submission Examples

The following examples use the same image and dataset. Adjust the image version, resources, and job names for your environment.

=== "Single-Worker PyTorch"

    ```bash
    baizectl job submit --name pytorch-single -t PYTORCH \
        --image release.daocloud.io/baize/baize-notebook:v0.5.0 \
        --priority baize-high-priority \
        --requests-resources cpu=1,memory=1Gi \
        --workers 1 \
        --queue default \
        --working-dir /data \
        --datasets fashion-mnist:/data/mnist \
        --labels job_type=pytorch \
        --max-retries 3 \
        --max-run-duration 3600 \
        --restart-policy on-failure \
        -- sleep 1000
    ```

=== "Distributed PyTorch"

    Setting `--workers 2` creates a distributed job with two workers automatically.

    ```bash
    baizectl job submit --name pytorch-distributed -t PYTORCH \
        --image release.daocloud.io/baize/baize-notebook:v0.5.0 \
        --priority baize-high-priority \
        --requests-resources cpu=1,memory=1Gi \
        --workers 2 \
        --shm-size 1024 \
        --queue default \
        --working-dir /data \
        --datasets fashion-mnist:/data/mnist \
        --labels job_type=pytorch \
        --max-retries 3 \
        --max-run-duration 3600 \
        --restart-policy on-failure \
        -- sleep 1000
    ```

=== "TensorFlow"

    ```bash
    baizectl job submit --name tensorflow-single -t TENSORFLOW \
        --image release.daocloud.io/baize/baize-notebook:v0.5.0 \
        --from-notebook auto \
        --workers 1 \
        --queue default \
        --working-dir /data \
        --datasets fashion-mnist:/data/mnist \
        --labels job_type=tensorflow \
        --max-retries 3 \
        --max-run-duration 3600 \
        --restart-policy on-failure \
        -- sleep 1000
    ```

=== "PaddlePaddle"

    ```bash
    baizectl job submit --name paddle-single -t PADDLE \
        --image release.daocloud.io/baize/baize-notebook:v0.5.0 \
        --queue default \
        --working-dir /data \
        --datasets fashion-mnist:/data/mnist \
        --labels job_type=paddle \
        --max-retries 3 \
        --max-run-duration 3600 \
        --restart-policy on-failure \
        -- sleep 1000
    ```

!!! tip "Reuse Notebook configuration"

    If the job uses approximately the same image, resources, and datasets as the current Notebook, use `--from-notebook auto` to reuse the Notebook configuration and reduce repeated parameters.

### List Jobs { #list-jobs }

Use `baizectl job ls` to list jobs. By default, only PyTorch jobs are shown. Use `-t` to list jobs of another type.

```bash
# List PyTorch jobs by default
baizectl job ls

# Show a specific job
baizectl job ls demo-sleep

# List TensorFlow jobs
baizectl job ls -t TENSORFLOW
```

The default output format is `table`. Use `-o` to switch to `json` or `yaml`:

```bash
baizectl job ls -t TENSORFLOW -o yaml
```

Common query parameters:

| Parameter | Description |
| --- | --- |
| `-t, --job-type string` | Job type. Default: `PYTORCH`. |
| `-o, --output string` | Output format: `table`, `json`, or `yaml`. |
| `--page int` | Page number. Default: `1`. |
| `--page-size int` | Number of jobs per page. Default: `-1`, which means unlimited. |
| `--search string` | Search keyword. |
| `--sort string` | Sort order. |
| `--truncate int` | Maximum output length. `0` means no truncation. |

??? info "Job list output examples (table / yaml)"

    ```bash
    (base) jovyan@den-0:~$ baizectl job ls  # View pytorch jobs by default
     NAME        TYPE     PHASE      DURATION  COMMAND
     demong      PYTORCH  SUCCEEDED  1m2s      sleep 60
     demo-sleep  PYTORCH  RUNNING    1h25m28s  sleep 7200
    (base) jovyan@den-0:~$ baizectl job ls demo-sleep  # View a specific job
     NAME        TYPE     PHASE      DURATION  COMMAND
     demo-sleep  PYTORCH  RUNNING    1h25m28s  sleep 7200
    (base) jovyan@den-0:~$ baizectl job ls -t TENSORFLOW   # View tensorflow jobs
     NAME       TYPE        PHASE    DURATION  COMMAND
     demotfjob  TENSORFLOW  CREATED  0s        sleep 1000
    ```

    ```bash
    (base) jovyan@den-0:~$ baizectl job ls -t TENSORFLOW -o yaml
    - baseConfig:
        args:
        - sleep
        - "1000"
        image: release.daocloud.io/baize/baize-notebook:v0.5.0
        labels:
          app: den
        podConfig:
          affinity: {}
          kubeEnvs:
          - name: CONDA_EXE
            value: /opt/conda/bin/conda
          - name: CONDA_PREFIX
            value: /opt/conda
          - name: CONDA_PROMPT_MODIFIER
            value: '(base) '
          - name: CONDA_SHLVL
            value: "1"
          - name: CONDA_DIR
            value: /opt/conda
          - name: CONDA_PYTHON_EXE
            value: /opt/conda/bin/python
          - name: CONDA_PYTHON_EXE
            value: /opt/conda/bin/python
          - name: CONDA_DEFAULT_ENV
            value: base
          - name: PATH
            value: /opt/conda/bin:/opt/conda/condabin:/command:/opt/conda/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
          priorityClass: baize-high-priority
          queue: default
      creationTimestamp: "2024-06-16T07:47:27Z"
      jobSpec:
        runPolicy:
          suspend: true
        tfReplicaSpecs:
          Worker:
            replicas: 1
            restartPolicy: OnFailure
            template:
              metadata:
                creationTimestamp: null
              spec:
                affinity: {}
                containers:
                - args:
                  - sleep
                  - "1000"
                  env:
                  - name: CONDA_EXE
                    value: /opt/conda/bin/conda
                  - name: CONDA_PREFIX
                    value: /opt/conda
                  - name: CONDA_PROMPT_MODIFIER
                    value: '(base) '
                  - name: CONDA_SHLVL
                    value: "1"
                  - name: CONDA_DIR
                    value: /opt/conda
                  - name: CONDA_PYTHON_EXE
                    value: /opt/conda/bin/python
                  - name: CONDA_PYTHON_EXE
                    value: /opt/conda/bin/python
                  - name: CONDA_DEFAULT_ENV
                    value: base
                  - name: PATH
                    value: /opt/conda/bin:/opt/conda/condabin:/command:/opt/conda/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
                  image: release.daocloud.io/baize/baize-notebook:v0.5.0
                  name: tensorflow
                  resources:
                    limits:
                      memory: 1Gi
                    requests:
                      cpu: "1"
                      memory: 2Gi
                  workingDir: /home/jovyan
                priorityClassName: baize-high-priority
      name: demotfjob
      namespace: ns-chuanjia-ndx
      phase: CREATED
      roleConfig:
        TF_WORKER:
          replicas: 1
          resources:
            limits:
              memory: 1Gi
            requests:
              cpu: "1"
              memory: 2Gi
      totalResources:
        limits:
          memory: "1073741824"
        requests:
          cpu: "1"
          memory: "2147483648"
      trainingConfig:
        restartPolicy: RESTART_POLICY_ON_FAILURE
      trainingMode: SINGLE
      type: TENSORFLOW
    ```

### View Job Logs { #job-logs }

Use `baizectl job logs` to view job logs. Add `-f` to follow the log output in real time.

```bash
# View recent logs
baizectl job logs <job-name>

# Follow logs in real time
baizectl job logs <job-name> -f

# View TensorFlow job logs
baizectl job logs -t TENSORFLOW tf-sample-job-v2 -f
```

| Parameter | Description |
| --- | --- |
| `-f, --follow` | Continuously stream logs. |
| `--tail int` | Show only the most recent lines. |
| `--timestamps` | Show timestamps. |
| `-t, --job-type string` | Job type. |

??? info "Full logs help and sample log output"

    ```bash
    (base) jovyan@den-0:~$ baizectl job logs --help
    Show logs of a job

    Usage:
      baizectl job logs <job-name> [pod-name] [flags]

    Aliases:
      logs, log

    Flags:
      -f, --follow            Specify if the logs should be streamed.
      -h, --help              help for logs
      -t, --job-type string   Job type: PYTORCH, TENSORFLOW, PADDLE (default "PYTORCH")
          --paddle            PaddlePaddle Job, has higher priority than --job-type
          --pytorch           Pytorch Job, has higher priority than --job-type
          --tail int          Lines of recent log file to display.
          --tensorflow        Tensorflow Job, has higher priority than --job-type
          --timestamps        Show timestamps
    ```

    ```bash
    (base) jovyan@den-0:~$ baizectl job log -t TENSORFLOW tf-sample-job-v2-202406161632-evgrbrhn -f
    2024-06-16 08:33:06.083766: I tensorflow/core/util/port.cc:110] oneDNN custom operations are on. You may see slightly different numerical results due to floating-point round-off errors from different computation orders. To turn them off, set the environment variable `TF_ENABLE_ONEDNN_OPTS=0`.
    2024-06-16 08:33:06.086189: I tensorflow/tsl/cuda/cudart_stub.cc:28] Could not find cuda drivers on your machine, GPU will not be used.
    2024-06-16 08:33:06.132416: I tensorflow/tsl/cuda/cudart_stub.cc:28] Could not find cuda drivers on your machine, GPU will not be used.
    2024-06-16 08:33:06.132903: I tensorflow/core/platform/cpu_feature_guard.cc:182] This TensorFlow binary is optimized to use available CPU instructions in performance-critical operations.
    To enable the following instructions: AVX2 AVX512F AVX512_VNNI FMA, in other operations, rebuild TensorFlow with the appropriate compiler flags.
    2024-06-16 08:33:07.223046: W tensorflow/compiler/tf2tensorrt/utils/py_utils.cc:38] TF-TRT Warning: Could not find TensorRT
    Model: "sequential"
    _________________________________________________________________
     Layer (type)                Output Shape              Param #
    =================================================================
     Conv1 (Conv2D)              (None, 13, 13, 8)         80

     flatten (Flatten)           (None, 1352)              0

     Softmax (Dense)             (None, 10)                13530

    =================================================================
    Total params: 13610 (53.16 KB)
    Trainable params: 13610 (53.16 KB)
    Non-trainable params: 0 (0.00 Byte)
    ...
    ```

### Restart a Job { #restart-job }

Use `baizectl job restart` to rerun a job:

```bash
baizectl job restart <job-name>
```

For job types other than PyTorch, also specify `-t`:

```bash
baizectl job restart -t TENSORFLOW <job-name>
```

??? info "Full help output for the restart command"

    ```bash
    (base) jovyan@den-0:~$ baizectl job restart --help
    restart a job

    Usage:
      baizectl job restart [flags] job

    Aliases:
      restart, rerun

    Flags:
      -h, --help              help for restart
      -t, --job-type string   Job type: PYTORCH, TENSORFLOW, PADDLE (default "PYTORCH")
          --paddle            PaddlePaddle Job, has higher priority than --job-type
          --pytorch           Pytorch Job, has higher priority than --job-type
          --tensorflow        Tensorflow Job, has higher priority than --job-type
    ```

### Delete a Job { #delete-job }

Use `baizectl job delete` to delete one or more jobs.

!!! warning "Deletion cannot be undone"

    Deleting a job removes the job and its runtime state. Verify the job name before running the command.

```bash
# Delete one job
baizectl job delete <job-name>

# Delete multiple jobs
baizectl job delete <job-name-1> <job-name-2>

# Delete a TensorFlow job
baizectl job delete -t TENSORFLOW <job-name>
```

??? info "Full delete help and sample output"

    ```bash
    (base) jovyan@den-0:~$ baizectl job delete --help
    Delete a job

    Usage:
      baizectl job delete [flags]

    Aliases:
      delete, del, remove, rm

    Flags:
      -h, --help              help for delete
      -t, --job-type string   Job type: PYTORCH, TENSORFLOW, PADDLE (default "PYTORCH")
          --paddle            PaddlePaddle Job, has higher priority than --job-type
          --pytorch           Pytorch Job, has higher priority than --job-type
          --tensorflow        Tensorflow Job, has higher priority than --job-type
    ```

    ```bash
    (base) jovyan@den-0:~$ baizectl job ls
     NAME        TYPE     PHASE      DURATION  COMMAND
     demong      PYTORCH  SUCCEEDED  1m2s      sleep 60
     demo-sleep  PYTORCH  RUNNING    1h20m51s  sleep 7200
     demojob     PYTORCH  FAILED     16m46s    sleep 1000
     demojob-v2  PYTORCH  RUNNING    3m13s     sleep 1000
     demojob-v3  PYTORCH  CREATED    0s        sleep 1000
    (base) jovyan@den-0:~$ baizectl job delete demojob      # delete a job
    Delete job demojob in ns-chuanjia-ndx successfully
    (base) jovyan@den-0:~$ baizectl job delete demojob-v2 demojob-v3     # delete several jobs
    Delete job demojob-v2 in ns-chuanjia-ndx successfully
    Delete job demojob-v3 in ns-chuanjia-ndx successfully
    ```

## Datasets and Runtime Environments { #data }

Use `baizectl data` to view datasets and runtime environments so that you can bind dependencies when submitting jobs.

??? info "Full data help and dataset list example"

    ```bash
    (base) jovyan@den-0:~$ baizectl data
    Management datasets

    Usage:
      baizectl data [flags]
      baizectl data [command]

    Aliases:
      data, dataset, datasets, envs, runtime-envs

    Available Commands:
      ls          List datasets

    Flags:
      -h, --help            help for data
      -o, --output string   Output format. One of: table, json, yaml (default "table")
          --page int        Page number (default 1)
          --page-size int   Page size (default -1)
          --search string   Search query
          --sort string     Sort order
          --truncate int    Truncate output to the given length, 0 means no truncation (default 50)

    Use "baizectl data [command] --help" for more information about a command.
    ```

    ```bash
    (base) jovyan@den-0:~$ baizectl data ls
     NAME             TYPE  URI                                                    PHASE
     fashion-mnist    GIT   https://gitee.com/samzong_lu/fashion-mnist.git         READY
     sample-code      GIT   https://gitee.com/samzong_lu/training-sample-code....  READY
     training-output  PVC   pvc://training-output                                  READY
    ```

### List Datasets { #datasets }

```bash
baizectl data ls
```

The default output format is `table`. Use `-o json` or `-o yaml` to retrieve structured output.

### Bind Datasets to a Job { #bind-datasets }

When submitting a job, use `-d` or `--datasets` to specify datasets in the format `datasetName:mountPath`.

Mount one dataset:

```bash
baizectl job submit --image release.daocloud.io/baize/baize-notebook:v0.5.0 \
    --datasets sample-code:/home/jovyan/code \
    -- sleep 1000
```

Mount multiple datasets:

```bash
baizectl job submit --image release.daocloud.io/baize/baize-notebook:v0.5.0 \
    --datasets sample-code:/home/jovyan/code \
    --datasets fashion-mnist:/home/jovyan/data \
    -- sleep 1000
```

### View Runtime Environments { #runtime-env }

A runtime environment (`runtime-env`) decouples dependencies required for model development, training, and inference from the container image. Select an appropriate environment instead of rebuilding an image for each dependency set. Runtime environments also support hot updates and dynamic upgrades.

List available runtime environments:

```bash
baizectl data ls --runtime-env
```

??? info "Runtime environment list example"

    ```bash
    (base) jovyan@den-0:~$ baizectl data ls --runtime-env
     NAME               TYPE   URI                                                    PHASE
     fashion-mnist      GIT    https://gitee.com/samzong_lu/fashion-mnist.git         READY
     sample-code        GIT    https://gitee.com/samzong_lu/training-sample-code....  READY
     training-output    PVC    pvc://training-output                                  READY
     tensorflow-sample  CONDA  conda://python?version=3.12.3                          PROCESSING
    ```

Specify a runtime environment when submitting a job:

```bash
baizectl job submit --image release.daocloud.io/baize/baize-notebook:v0.5.0 \
    --runtime-env tensorflow-sample \
    -- sleep 1000
```

!!! tip "Choose a runtime environment"

    If an existing environment meets the job requirements, prefer `--runtime-env`. It is usually faster than rebuilding a container image.

## Advanced Usage { #advanced }

### Generate an Autocompletion Script { #completion }

Generate a Bash autocompletion script:

```bash
baizectl completion bash > /etc/bash_completion.d/baizectl
source /etc/bash_completion.d/baizectl
```

### Target a Cluster, Namespace, or Workspace { #target }

Add global options to operate on specific resources:

```bash
# Specify a cluster and namespace
baizectl job ls --cluster my-cluster --namespace my-namespace

# Specify a workspace
baizectl job ls --workspace 123
```

## FAQ { #faq }

??? "Cannot Connect to the Server"

    Check whether `--server` points to the correct platform URL and whether the network connection is working. If the server uses a self-signed certificate, temporarily add `--skip-tls-verify` for debugging.

??? "Permission Denied"

    Verify that `--token` is valid and that the current user has permission to operate the target cluster, namespace, or workspace.

??? "Cannot List Datasets"

    Check that `--namespace` and `--workspace` are set correctly and that the current user has permission to access the resources.

## Related Documentation

- [Create a Notebook](index.md)
- [Notebook environment dependencies](notebook-with-envs.md)
