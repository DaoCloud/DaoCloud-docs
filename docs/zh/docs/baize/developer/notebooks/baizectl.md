# baizectl 命令行工具使用指南

`baizectl` 是 AI Lab 为模型开发者和数据科学家提供的命令行工具，用于在 Notebook 中管理训练任务、数据集和运行环境，并连接 Kubernetes 集群与工作空间。

本文按实际使用顺序组织内容：先完成连接，再提交和观察任务，最后管理数据集与运行环境。

<div class="grid cards" markdown>

- :one: [安装与连接](#install)
- :two: [命令基础](#basics)
- :three: [任务管理](#jobs)
- :four: [数据集与运行环境](#data)
- :five: [高级用法](#advanced)
- :six: [常见问题](#faq)

</div>

## 安装与连接 { #install }

`baizectl` 已集成在 AI Lab 中。创建并启动 Notebook 后，可以直接在 Notebook 终端中使用，无需单独安装。

!!! tip "Notebook 内直接使用"

    大多数场景下无需手动配置连接参数。保持默认的 `--mode auto`，`baizectl` 会根据当前环境自动选择连接方式。

首次使用时，可以先检查版本和帮助信息：

```bash
# 查看版本
baizectl version

# 查看支持的命令
baizectl --help
```

??? info "baizectl 完整帮助与版本输出"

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
      -s, --server string      access base url
          --skip-tls-verify    Skip TLS certificate verification
          --token string       access token
      -w, --workspace int32    Workspace ID to use for the operation

    Use "baizectl [command] --help" for more information about a command.
    ```

    ```bash
    (base) jovyan@den-0:~$ baizectl version
    baizectl version: v0.5.0, commit sha: ac0837c4
    ```

如果需要连接其他集群、命名空间或工作空间，请使用下文的[全局选项](#global-options)。

## 命令基础 { #basics }

### 命令格式

`baizectl` 命令的基本格式为：

```bash
baizectl [command] [subcommand] [flags]
```

- `command`：命令分组，例如 `job`、`data`。
- `subcommand`：具体操作，例如 `job submit`、`data ls`。
- `flags`：可选参数，用于指定镜像、资源、输出格式等。

查看任意命令的帮助信息：

```bash
# 查看命令分组
baizectl job --help

# 查看具体命令
baizectl job submit --help
```

### 命令速查

| 操作 | 命令 |
| --- | --- |
| 提交任务 | `baizectl job submit [flags] -- command ...` |
| 查看任务列表 | `baizectl job ls` |
| 查看任务日志 | `baizectl job logs <job-name> -f` |
| 重启任务 | `baizectl job restart <job-name>` |
| 删除任务 | `baizectl job delete <job-name>` |
| 查看数据集 | `baizectl data ls` |
| 查看运行环境 | `baizectl data ls --runtime-env` |

### 全局选项 { #global-options }

以下选项适用于大多数 `baizectl` 命令：

| 选项 | 说明 |
| --- | --- |
| `--cluster string` | 指定要操作的集群名称。 |
| `-n, --namespace string` | 指定命名空间；未设置时使用默认命名空间。 |
| `-w, --workspace int32` | 指定工作区 ID。 |
| `-s, --server string` | 指定平台访问地址。 |
| `--token string` | 指定访问令牌。 |
| `--mode string` | 连接模式，可选 `auto`、`api`、`notebook`，默认 `auto`。 |
| `--skip-tls-verify` | 跳过 TLS 证书验证，仅建议在调试自签名证书时使用。 |
| `-h, --help` | 查看帮助信息。 |

## 任务管理 { #jobs }

`baizectl job` 用于管理分布式训练任务，覆盖提交、查询、日志、重启和删除等完整流程。

```bash
baizectl job --help
```

??? info "job 命令完整帮助输出"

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

### 提交训练任务 { #submit-job }

使用 `baizectl job submit` 提交任务。最基本的命令格式为：

```bash
baizectl job submit --image <image> -- <command>
```

其中：

- `--image`：任务使用的容器镜像。
- `--`：之后的参数会作为容器内执行的命令。
- 未指定 `--name` 时，系统会自动生成任务名称。

#### 常用参数

| 参数 | 说明 |
| --- | --- |
| `--name string` | 任务名称；未设置时自动生成。 |
| `-t, --job-type string` | 任务类型，支持 `PYTORCH`、`TENSORFLOW`、`PADDLE`，默认 `PYTORCH`。 |
| `--image string` | 容器镜像；使用 `--from-notebook false` 时必须指定。 |
| `--workers int` | Worker 数量，默认 `1`；大于 `1` 时创建分布式任务。 |
| `--queue string` | 任务队列，需要提前创建。 |
| `--priority string` | 任务优先级，支持 `baize-high-priority`、`baize-medium-priority`、`baize-low-priority`。 |
| `--requests-resources stringArray` | 资源申请量，例如 `cpu=1,memory=1Gi,nvidia.com/gpu=1`。 |
| `--resources stringArray` | 同时设置容器的资源上限（limits）和申请量（requests），格式与 `--requests-resources` 相同。 |
| `-d, --datasets stringArray` | 绑定数据集，格式为 `datasetName:mountPath`。 |
| `-e, --envs stringArray` | 设置环境变量，格式为 `key=value`。 |
| `--pvcs stringArray` | 绑定 PVC，格式为 `pvcName:mountPath`。 |
| `--working-dir string` | 工作目录；Notebook 模式下默认使用当前文件目录。 |
| `--shm-size int32` | 共享内存大小，单位为 MiB；分布式训练通常需要设置。 |
| `--runtime-env string` | 指定运行环境，可通过 `baizectl data ls --runtime-env` 查询。 |
| `--tensorboard-log-dir string` | TensorBoard 日志目录。 |
| `--max-retries int32` | 任务失败后的最大重试次数。 |
| `--max-run-duration int` | 最大运行时长，单位为秒。 |
| `--restart-policy string` | 重启策略，支持 `on-failure`、`never`、`always`，默认 `on-failure`。 |
| `-x, --from-notebook string` | 是否复用当前 Notebook 配置，支持 `auto`、`true`、`false`，默认 `auto`。 |

??? info "submit 命令完整帮助输出"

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
    baizectl job submit --image pytorch/pytorch:1.8.1-cuda11.1-cudnn8-runtime --workers 2 --requests-resources nvidia.com/gpu=4 -- torchrun python train.py
    # Submit a tensorflow job to run the command "python train.py"
    baizectl job submit --tensorflow -- python train.py


    Flags:
          --annotations stringArray                       The annotations of the job, the format is key=value
          --auto-load-env                                 It only takes effect when executed in Notebook, the environment variables of the current environment will be automatically read and set to the environment variables of the Job, the specific environment variables to be read can be specified using the BAIZE_MAPPING_ENVS environment variable, the default is PATH,CONDA_*,*PYTHON*,NCCL_*, if set to false, the environment variables of the current environment will not be read. (default true)
          --commands stringArray                          The default command of the job
      -d, --datasets stringArray                          The dataset bind to the job, the format is datasetName:mountPath, e.g. mnist:/data/mnist
      -e, --envs stringArray                              The environment variables of the job, the format is key=value
      -x, --from-notebook string                          Define whether to read the configuration of the current Notebook and directly create tasks, including images, resources, Dataset, etc.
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

#### 提交示例

下面的示例使用同一个镜像和数据集，你可以根据实际环境修改镜像版本、资源量和任务名称。

=== "PyTorch 单机"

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

=== "PyTorch 分布式"

    设置 `--workers 2` 后，系统会自动创建包含两个 Worker 的分布式任务。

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

!!! tip "复用 Notebook 配置"

    如果当前任务与 Notebook 的镜像、资源和数据集配置基本一致，可以使用 `--from-notebook auto` 复用 Notebook 配置，减少重复参数。

### 查看任务列表 { #list-jobs }

使用 `baizectl job ls` 查看任务列表。默认只显示 PyTorch 任务，可以通过 `-t` 查看其他类型的任务。

```bash
# 默认查看 PyTorch 任务
baizectl job ls

# 查看指定名称的任务
baizectl job ls demo-sleep

# 查看 TensorFlow 任务
baizectl job ls -t TENSORFLOW
```

输出格式默认为 `table`，也可以通过 `-o` 切换为 `json` 或 `yaml`：

```bash
baizectl job ls -t TENSORFLOW -o yaml
```

常用查询参数：

| 参数 | 说明 |
| --- | --- |
| `-t, --job-type string` | 任务类型，默认 `PYTORCH`。 |
| `-o, --output string` | 输出格式，支持 `table`、`json`、`yaml`。 |
| `--page int` | 页码，默认 `1`。 |
| `--page-size int` | 每页数量，默认 `-1`，表示不限制。 |
| `--search string` | 搜索关键字。 |
| `--sort string` | 排序方式。 |
| `--truncate int` | 输出内容的最大长度，`0` 表示不截断。 |

??? info "任务列表输出示例（table / yaml）"

    ```bash
    (base) jovyan@den-0:~$ baizectl job ls  # 默认查看 pytorch 任务
     NAME        TYPE     PHASE      DURATION  COMMAND
     demong      PYTORCH  SUCCEEDED  1m2s      sleep 60
     demo-sleep  PYTORCH  RUNNING    1h25m28s  sleep 7200
    (base) jovyan@den-0:~$ baizectl job ls demo-sleep  # 查看指定任务
     NAME        TYPE     PHASE      DURATION  COMMAND
     demo-sleep  PYTORCH  RUNNING    1h25m28s  sleep 7200
    (base) jovyan@den-0:~$ baizectl job ls -t TENSORFLOW   # 查看 tensorflow 任务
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

### 查看任务日志 { #job-logs }

使用 `baizectl job logs` 查看任务日志，`-f` 可以实时跟随日志输出。

```bash
# 查看最近日志
baizectl job logs <job-name>

# 实时查看日志
baizectl job logs <job-name> -f

# 查看 TensorFlow 任务日志
baizectl job logs -t TENSORFLOW tf-sample-job-v2 -f
```

| 参数 | 说明 |
| --- | --- |
| `-f, --follow` | 持续输出日志。 |
| `--tail int` | 只显示最近的若干行日志。 |
| `--timestamps` | 显示时间戳。 |
| `-t, --job-type string` | 指定任务类型。 |

??? info "logs 完整帮助与日志输出示例"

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

### 重启任务 { #restart-job }

使用 `baizectl job restart` 重新运行任务：

```bash
baizectl job restart <job-name>
```

如果任务类型不是 PyTorch，需要同时指定 `-t`：

```bash
baizectl job restart -t TENSORFLOW <job-name>
```

??? info "restart 命令完整帮助输出"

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

### 删除任务 { #delete-job }

使用 `baizectl job delete` 删除一个或多个任务。

!!! warning "删除后不可恢复"

    删除任务会同时移除任务及其运行状态。请确认任务名称后再执行。

```bash
# 删除单个任务
baizectl job delete <job-name>

# 删除多个任务
baizectl job delete <job-name-1> <job-name-2>

# 删除 TensorFlow 任务
baizectl job delete -t TENSORFLOW <job-name>
```

??? info "delete 完整帮助与输出示例"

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
    (base) jovyan@den-0:~$ baizectl job delete demojob      # 删除单个任务
    Delete job demojob in ns-chuanjia-ndx successfully
    (base) jovyan@den-0:~$ baizectl job delete demojob-v2 demojob-v3     # 删除多个任务
    Delete job demojob-v2 in ns-chuanjia-ndx successfully
    Delete job demojob-v3 in ns-chuanjia-ndx successfully
    ```

## 数据集与运行环境 { #data }

`baizectl data` 用于查看数据集和运行环境，帮助你在提交任务时快速绑定依赖。

??? info "data 完整帮助与数据集列表示例"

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

### 查看数据集 { #datasets }

```bash
baizectl data ls
```

输出默认使用 `table` 格式，也可以通过 `-o json` 或 `-o yaml` 获取结构化结果。

### 在任务中绑定数据集 { #bind-datasets }

提交任务时，使用 `-d` 或 `--datasets` 指定数据集，格式为 `datasetName:mountPath`。

绑定一个数据集：

```bash
baizectl job submit --image release.daocloud.io/baize/baize-notebook:v0.5.0 \
    --datasets sample-code:/home/jovyan/code \
    -- sleep 1000
```

绑定多个数据集：

```bash
baizectl job submit --image release.daocloud.io/baize/baize-notebook:v0.5.0 \
    --datasets sample-code:/home/jovyan/code \
    --datasets fashion-mnist:/home/jovyan/data \
    -- sleep 1000
```

### 查看运行环境 { #runtime-env }

运行环境（`runtime-env`）将模型开发、训练和推理所需的依赖库与镜像解耦。你可以直接选择合适的环境，无需为每组依赖重新构建镜像；环境还支持热更新和动态升级。

查看可用环境：

```bash
baizectl data ls --runtime-env
```

??? info "运行环境列表示例"

    ```bash
    (base) jovyan@den-0:~$ baizectl data ls --runtime-env
     NAME               TYPE   URI                                                    PHASE
     fashion-mnist      GIT    https://gitee.com/samzong_lu/fashion-mnist.git         READY
     sample-code        GIT    https://gitee.com/samzong_lu/training-sample-code....  READY
     training-output    PVC    pvc://training-output                                  READY
     tensorflow-sample  CONDA  conda://python?version=3.12.3                          PROCESSING
    ```

在提交任务时指定环境：

```bash
baizectl job submit --image release.daocloud.io/baize/baize-notebook:v0.5.0 \
    --runtime-env tensorflow-sample \
    -- sleep 1000
```

!!! tip "选择运行环境"

    如果任务依赖与现有环境基本匹配，优先使用 `--runtime-env`，通常比重新构建镜像更快捷。

## 高级用法 { #advanced }

### 生成自动补全脚本 { #completion }

为 Bash 生成自动补全脚本：

```bash
baizectl completion bash > /etc/bash_completion.d/baizectl
source /etc/bash_completion.d/baizectl
```

### 指定集群、命名空间或工作空间 { #target }

在命令末尾添加全局选项即可操作指定资源：

```bash
# 指定集群和命名空间
baizectl job ls --cluster my-cluster --namespace my-namespace

# 指定工作空间
baizectl job ls --workspace 123
```

## 常见问题 { #faq }

??? "无法连接到服务器"

    检查 `--server` 是否指向正确的平台地址，并确认网络连接正常。如果服务器使用自签名证书，可以在调试时临时添加 `--skip-tls-verify`。

??? "提示权限不足"

    确认 `--token` 有效，并检查当前用户是否具有操作目标集群、命名空间或工作空间的权限。

??? "无法列出数据集"

    确认 `--namespace` 和 `--workspace` 设置正确，并检查当前用户是否有权访问对应资源。

## 相关文档

- [创建 Notebook](index.md)
- [Notebook 环境依赖](notebook-with-envs.md)
