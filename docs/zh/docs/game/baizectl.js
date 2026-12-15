(() => {
  if (!document.getElementById("kubectl-game")) return;
  const exercises = [
    ["入门 · 帮助", "baizectl --help", "查看命令帮助", "假设 AI Lab Notebook 已提供 baizectl。", "AI platform management tool\nAvailable Commands: data, job, login, version（模拟节选）", 90, "帮助列出管理任务和数据集的命令。"],
    ["入门 · 版本", "baizectl version", "查看工具版本", "参考文档的示例版本为 v0.5.0。", "baizectl version: v0.5.0（模拟）", 80, "不同版本的参数可能存在差异。"],
    ["任务 · 帮助", "baizectl job --help", "查看训练任务命令", "假设 Notebook 环境已就绪。", "Available Commands: delete, logs, ls, restart, submit（模拟节选）", 85, "job 子命令用于管理训练任务。"],
    ["任务 · 列表", "baizectl job ls", "列出 PyTorch 任务", "假设当前工作空间已有 PyTorch 任务。", "NAME        TYPE     PHASE\ndemo-sleep  PYTORCH  RUNNING", 90, "默认列出 PyTorch 任务。"],
    ["任务 · 指定名称", "baizectl job ls demo-sleep", "查看指定训练任务", "假设 demo-sleep 任务正在运行。", "NAME        TYPE     PHASE\ndemo-sleep  PYTORCH  RUNNING", 85, "任务名用于缩小查询范围。"],
    ["任务 · 类型", "baizectl job ls -t TENSORFLOW", "查看 TensorFlow 任务", "假设当前工作空间已有 TensorFlow 任务。", "NAME       TYPE        PHASE\ndemotfjob  TENSORFLOW  CREATED", 80, "-t 用于选择任务类型。"],
    ["任务 · YAML", "baizectl job ls -t TENSORFLOW -o yaml", "以 YAML 查看 TensorFlow 任务", "假设存在 demotfjob 任务。", "- name: demotfjob\n  type: TENSORFLOW\n  phase: CREATED", 75, "-o yaml 适合查看结构化任务信息。"],
    ["任务 · 集群", "baizectl job ls --cluster my-cluster --namespace my-namespace", "选择集群和命名空间", "假设指定集群及命名空间可以访问。", "NAME        TYPE     PHASE\ndemo-sleep  PYTORCH  RUNNING", 75, "显式指定目标可避免查错环境。"],
    ["任务 · 工作空间", "baizectl job ls --workspace 123", "选择工作空间", "假设当前用户有权访问示例工作空间 123。", "NAME        TYPE     PHASE\ndemo-sleep  PYTORCH  RUNNING", 70, "工作空间参数限制查询范围。"],
    ["数据 · 帮助", "baizectl data --help", "查看数据集命令", "无需连接平台即可查看帮助。", "Available Commands: ls（模拟节选）", 80, "data 命令用于查询数据集。"],
    ["数据 · 列表", "baizectl data ls", "查看数据集", "假设示例工作空间存在 fashion-mnist 数据集。", "NAME           TYPE  PHASE\nfashion-mnist  GIT   READY", 90, "任务可以引用已存在的数据集。"],
    ["数据 · 环境", "baizectl data ls --runtime-env", "查看数据集及运行环境", "假设工作空间已有 tensorflow-sample 环境。", "NAME               TYPE   PHASE\nfashion-mnist      GIT    READY\ntensorflow-sample  CONDA  PROCESSING", 75, "该选项将运行环境包含在列表中。"],
    ["提交 · 帮助", "baizectl job submit --help", "查看提交任务的参数", "无需真正提交任务。", "Usage: baizectl job submit [flags] -- command ...（模拟节选）", 85, "-- 后面是任务容器中执行的命令。"],
    ["提交 · 基础", "baizectl job submit -- torchrun python train.py", "提交 PyTorch 训练任务", "假设在 Notebook 中，已具备镜像、资源和训练脚本。", "模拟：训练任务已提交。", 85, "默认可从 Notebook 读取任务配置。"],
    ["提交 · 名称", "baizectl job submit --name demo-train -- sleep 1000", "为任务指定名称", "假设 Notebook 的镜像和资源配置可用。", "模拟：任务 demo-train 已提交。", 80, "--name 设置便于识别的任务名。"],
    ["提交 · 多节点", "baizectl job submit --workers 2 -- torchrun python train.py", "设置两个训练 worker", "假设 Notebook 配置和训练脚本可用，且资源充足。", "模拟：已提交包含 2 个 worker 的训练任务。", 80, "多个 worker 用于分布式训练。"],
    ["提交 · GPU", "baizectl job submit --workers 2 --requests-resources nvidia.com/gpu=4 -- torchrun python train.py", "指定每个 worker 的 GPU 请求", "假设 Notebook 配置和脚本可用，且有足够 GPU。", "模拟：已提交 2 个 worker，每个请求 4 个 GPU。", 75, "资源请求需要与实际集群容量匹配。"],
    ["提交 · TensorFlow", "baizectl job submit --tensorflow -- python train.py", "提交 TensorFlow 任务", "假设 Notebook 配置和训练脚本可用。", "模拟：TensorFlow 任务已提交。", 75, "--tensorflow 选择 TensorFlow 任务类型。"],
    ["提交 · Paddle", "baizectl job submit -t PADDLE -- python train.py", "提交 Paddle 任务", "假设 Notebook 配置和训练脚本可用。", "模拟：Paddle 任务已提交。", 70, "-t 指定训练框架。"],
    ["提交 · 数据集", "baizectl job submit --datasets fashion-mnist:/data/mnist -- sleep 1000", "挂载训练数据集", "假设数据集存在，Notebook 的镜像与资源可用。", "模拟：已提交任务，数据集挂载路径为 /data/mnist。", 80, "数据集参数使用名称:挂载路径的格式。"],
    ["日志 · 帮助", "baizectl job logs --help", "查看日志命令参数", "无需访问真实任务。", "Usage: baizectl job logs <job-name> [pod-name] [flags]（模拟节选）", 75, "日志支持跟随输出、行数和时间戳选项。"],
    ["日志 · 最近", "baizectl job logs demo-sleep --tail 10", "查看最近 10 行日志", "假设 PyTorch 任务 demo-sleep 正在运行。", "模拟日志：任务正在运行。", 85, "--tail 限制显示的最近日志行数。"],
    ["日志 · 跟随", "baizectl job logs demo-sleep -f", "持续查看任务日志", "假设任务正在运行；实际命令会持续等待日志。", "模拟日志：任务正在运行…（持续跟随）", 80, "-f 持续输出新日志，真实使用时可中断。"],
    ["任务 · 重启", "baizectl job restart demo-sleep", "重启训练任务", "假设示例任务存在；此操作不会连接平台。", "模拟：已请求重启 demo-sleep。", 70, "实际重启会影响正在运行的训练。"],
    ["任务 · 删除", "baizectl job delete demo-sleep", "删除训练任务", "假设示例任务存在；真实删除会影响任务。", "模拟：已请求删除 demo-sleep。", 70, "实际操作前应确认名称、类型和权限。"]
  ];
  const levels = exercises.map(([tag, command, title, context, output, frequencyScore, explanation]) => ({ tag, title, context, answers: [command], output, frequencyScore, explanation }));
  window.startCommandGame({ levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "baizectl" });
})();
