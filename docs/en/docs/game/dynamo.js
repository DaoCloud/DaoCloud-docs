(() => {
  if (!document.getElementById("kubectl-game")) return;
  const exercises = [
    ["前端 · 帮助", "python -m dynamo.frontend --help", "查看前端参数", "示例环境已安装 NVIDIA Dynamo v1.4.0。", "用法：python -m dynamo.frontend [选项]（节选）", 80, "frontend 提供 HTTP 入口。"],
    ["前端 · 启动", "python -m dynamo.frontend --http-port 8000", "启动 HTTP 前端", "假设运行环境满足官方部署要求；命令在前台运行。", "模拟：前端正在监听 8000 端口。", 90, "前端负责接收请求，需有 worker 注册后才能提供模型。"],
    ["工作节点 · 帮助", "python -m dynamo.vllm --help", "查看 vLLM worker 参数", "示例环境已安装 Dynamo 的 vLLM 后端。", "用法：python -m dynamo.vllm --model MODEL [选项]（节选）", 75, "不同后端使用各自的 worker 模块。"],
    ["工作节点 · 启动", "python -m dynamo.vllm --model Qwen/Qwen3-0.6B", "启动 vLLM worker", "假设前端、模型和兼容 GPU 已就绪。", "模拟：vLLM worker 已加载模型并向前端注册。", 90, "worker 加载模型并向前端注册。"],
    ["工作节点 · 兼容", "python -m dynamo.vllm --model Qwen/Qwen3-0.6B --enforce-eager --max-model-len 4096", "设置执行模式和上下文长度", "假设模型和硬件支持此配置。", "模拟：worker 已启动，最大长度为 4096。", 75, "该示例沿用官方部署指南的 worker 参数。"],
    ["工作节点 · 并行", "python -m dynamo.vllm --model Qwen/Qwen3-0.6B --tensor-parallel-size 2", "设置 worker 的张量并行数", "假设两张兼容 GPU 可用。", "模拟：worker 已启动，张量并行数为 2。", 80, "张量并行数需要与可用硬件匹配。"],
    ["工作节点 · SGLang", "python -m dynamo.sglang --model-path Qwen/Qwen3-0.6B", "启动 SGLang worker", "假设前端和 SGLang 后端已就绪。", "模拟：SGLang worker 已加载模型并向前端注册。", 80, "SGLang 后端使用 --model-path 指定模型。"],
    ["接口 · 模型", "curl http://localhost:8000/v1/models", "查看前端可用模型", "示例前端和 worker 均已就绪。", '{"object":"list","data":[{"id":"Qwen/Qwen3-0.6B","object":"model"}]}', 85, "该请求发送到 Dynamo 前端，而不是直接访问 worker。"],
    ["接口 · 对话", "curl http://localhost:8000/v1/chat/completions -H 'Content-Type: application/json' -d '{\"model\":\"Qwen/Qwen3-0.6B\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}],\"max_tokens\":16}'", "向前端发送对话请求", "示例前端和 worker 均已就绪。", '{"object":"chat.completion","choices":[{"index":0,"message":{"role":"assistant","content":"Hello!"},"finish_reason":"stop"}]}', 85, "前端接收兼容 OpenAI 的对话请求；结果为模拟。"],
    ["接口 · 连接", "curl -i http://localhost:8000/v1/models", "检查模型接口的 HTTP 状态", "示例前端和 worker 均已就绪。", 'HTTP/1.1 200 OK\ncontent-type: application/json\n\n{"object":"list","data":[{"id":"Qwen/Qwen3-0.6B","object":"model"}]}', 75, "响应状态有助于排查前端连接问题。"],
    ["前端 · 地址", "python -m dynamo.frontend --http-host 127.0.0.1 --http-port 8000", "仅在本机监听前端", "假设端口 8000 可用；前端为前台进程。", "模拟：前端正在监听 127.0.0.1:8000。", 80, "监听地址决定哪些客户端可以连接。"],
    ["前端 · 端口", "python -m dynamo.frontend --http-port 8100", "更改前端端口", "假设端口 8100 可用。", "模拟：前端正在监听端口 8100。", 80, "客户端请求需使用相同端口。"],
    ["前端 · 轮询", "python -m dynamo.frontend --http-port 8000 --router-mode round-robin", "使用轮询路由", "假设多个 worker 已注册。", "模拟：前端已启动，路由策略为 round-robin。", 75, "轮询依次选择 worker。"],
    ["前端 · 负载", "python -m dynamo.frontend --http-port 8000 --router-mode least-loaded", "使用最少负载路由", "假设多个 worker 已注册。", "模拟：前端已启动，路由策略为 least-loaded。", 75, "该策略根据当前负载选择 worker。"],
    ["前端 · 随机", "python -m dynamo.frontend --http-port 8000 --router-mode random", "使用随机路由", "假设多个 worker 已注册。", "模拟：前端已启动，路由策略为 random。", 65, "随机策略从可用 worker 中选择目标。"],
    ["前端 · 缓存", "python -m dynamo.frontend --http-port 8000 --router-mode kv", "启用 KV 感知路由", "假设运行环境满足 KV 路由要求。", "模拟：前端已启动，路由策略为 kv。", 75, "KV 路由可结合缓存位置选择 worker。"],
    ["前端 · 就绪", "python -m dynamo.frontend --http-port 8000 --router-min-initial-workers 1", "等待初始 worker", "假设示例部署要求至少一个 worker 可用。", "模拟：前端等待至少 1 个 worker 注册。", 70, "该参数控制路由器启动时需要等待的 worker 数。"],
    ["前端 · 发现范围", "python -m dynamo.frontend --http-port 8000 --namespace demo", "限制模型发现范围", "假设 worker 使用相同的 Dynamo 命名空间 demo。", "模拟：前端已启动，仅发现 demo 命名空间中的模型。", 70, "Dynamo 命名空间用于限定模型发现范围。"],
    ["前端 · 发现后端", "python -m dynamo.frontend --http-port 8000 --discovery-backend file", "使用文件发现后端", "假设 worker 使用相同的文件发现配置和共享路径。", "模拟：前端已启动，发现后端为 file。", 65, "前端与 worker 的发现配置必须匹配。"],
    ["工作节点 · 上下文", "python -m dynamo.vllm --model Qwen/Qwen3-0.6B --max-model-len 4096", "设置 vLLM worker 上下文长度", "假设模型和硬件支持该长度。", "模拟：worker 已启动，最大长度为 4096。", 75, "上下文长度需符合模型与显存限制。"],
    ["工作节点 · 执行", "python -m dynamo.vllm --model Qwen/Qwen3-0.6B --enforce-eager", "使用 vLLM eager 模式", "假设模型与运行环境已就绪。", "模拟：worker 已启动，使用 eager 模式。", 70, "eager 模式可用于排查图捕获相关问题。"],
    ["工作节点 · SGLang 并行", "python -m dynamo.sglang --model-path Qwen/Qwen3-0.6B --tp 2", "设置 SGLang 张量并行", "假设两张兼容 GPU 可用。", "模拟：SGLang worker 已启动，张量并行数为 2。", 75, "SGLang worker 使用 --tp 设置张量并行。"],
    ["工作节点 · SGLang 流水线", "python -m dynamo.sglang --model-path Qwen/Qwen3-0.6B --pp-size 2", "设置 SGLang 流水线并行", "假设两张 GPU 和模型支持该配置。", "模拟：SGLang worker 已启动，流水线并行数为 2。", 65, "流水线并行将模型计算划分为多个阶段。"],
    ["工作节点 · SGLang 数据并行", "python -m dynamo.sglang --model-path Qwen/Qwen3-0.6B --dp-size 2", "设置 SGLang 数据并行", "假设 GPU 资源满足两个副本的要求。", "模拟：SGLang worker 已启动，数据并行数为 2。", 65, "数据并行使用多个副本处理请求。"],
    ["工作节点 · TensorRT-LLM", "python -m dynamo.trtllm --model-path Qwen/Qwen3-0.6B", "启动 TensorRT-LLM worker", "假设 TensorRT-LLM 后端、模型和兼容硬件已就绪。", "模拟：TensorRT-LLM worker 已加载模型并注册。", 70, "TensorRT-LLM 是另一种可接入的推理后端。"],
    ["接口 · 补全", "curl http://localhost:8000/v1/completions -H 'Content-Type: application/json' -d '{\"model\":\"Qwen/Qwen3-0.6B\",\"prompt\":\"Hello\",\"max_tokens\":8}'", "发送文本补全请求", "假设前端和兼容该接口的 worker 已就绪。", '{"object":"text_completion","choices":[{"index":0,"text":" world","finish_reason":"stop"}]}', 75, "补全接口使用 prompt 而不是 messages。"],
    ["接口 · 温度", "curl http://localhost:8000/v1/chat/completions -H 'Content-Type: application/json' -d '{\"model\":\"Qwen/Qwen3-0.6B\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}],\"temperature\":0,\"max_tokens\":16}'", "设置对话采样温度", "假设前端和 worker 已就绪。", '{"object":"chat.completion","choices":[{"index":0,"message":{"role":"assistant","content":"Hello!"},"finish_reason":"stop"}]}', 75, "请求参数会传递给后端生成。"],
    ["接口 · 自定义端口", "curl http://localhost:8100/v1/models", "查询自定义端口的模型", "假设独立示例前端在 8100 端口就绪。", '{"object":"list","data":[{"id":"Qwen/Qwen3-0.6B","object":"model"}]}', 70, "客户端地址必须与前端监听端口一致。"],
    ["排障 · 模型名", "curl -i http://localhost:8000/v1/chat/completions -H 'Content-Type: application/json' -d '{\"model\":\"missing-model\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'", "排查不存在的模型", "假设前端已就绪，但没有名为 missing-model 的 worker。", "HTTP/1.1 404 Not Found\n\n模拟：未找到请求的模型。", 70, "先检查 /v1/models，再确认请求中的模型名。"],
    ["排障 · 参数", "python -m dynamo.frontend --help | grep router-mode", "查找前端路由参数", "示例环境已安装 Dynamo；grep 从帮助文本筛选。", "  --router-mode ...", 70, "定位参数后可查阅对应版本的配置文档。"]
  ];
  const levels = exercises.map(([tag, command, title, context, output, frequencyScore, explanation]) => ({ tag, title, context, answers: [command], output, frequencyScore, explanation }));
  window.startCommandGame({ levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "Dynamo" });
})();
