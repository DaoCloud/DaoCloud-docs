(() => {
  if (!document.getElementById("kubectl-game")) return;
  const exercises = [
    ["入门 · 帮助", "vllm --help", "查看 vLLM 命令帮助", "示例环境已安装 vLLM v0.34.0。", "用法：vllm {serve,chat,complete,bench,...}（节选）", 85, "帮助列出可用子命令。"],
    ["服务 · 帮助", "vllm serve --help", "查看服务启动参数", "无需启动模型即可查看帮助。", "用法：vllm serve [model_tag] [选项]（节选）", 80, "serve 启动兼容 OpenAI 的 API 服务。"],
    ["服务 · 启动", "vllm serve Qwen/Qwen3-0.6B", "启动模型服务", "假设模型可用且硬件满足要求；服务为前台进程。", "模拟：模型已加载，API 服务正在运行。", 95, "实际启动会加载模型并持续占用终端。"],
    ["服务 · 端口", "vllm serve Qwen/Qwen3-0.6B --port 8100", "指定服务端口", "假设端口 8100 可用。", "模拟：API 服务正在监听端口 8100。", 85, "使用 --port 指定 HTTP 端口。"],
    ["服务 · 监听", "vllm serve Qwen/Qwen3-0.6B --host 127.0.0.1", "仅监听本机地址", "模拟环境限制服务只在本机监听。", "模拟：API 服务正在监听 127.0.0.1。", 80, "绑定地址决定哪些客户端可以连接。"],
    ["模型 · 上下文", "vllm serve Qwen/Qwen3-0.6B --max-model-len 4096", "设置最大上下文长度", "假设模型与硬件支持该设置。", "模拟：模型服务已启动，最大长度 4096。", 85, "上下文长度设置应与模型和内存容量相符。"],
    ["模型 · 显存", "vllm serve Qwen/Qwen3-0.6B --gpu-memory-utilization 0.8", "设置 GPU 显存利用率", "假设 GPU 可用。", "模拟：模型服务已启动，显存利用率设置为 0.8。", 85, "此参数用于控制 vLLM 的 GPU 显存利用率。"],
    ["模型 · 并行", "vllm serve Qwen/Qwen3-0.6B --tensor-parallel-size 2", "设置张量并行数", "假设两张兼容 GPU 可用。", "模拟：模型服务已启动，张量并行数为 2。", 80, "张量并行数需要与可用硬件匹配。"],
    ["接口 · 模型", "curl http://localhost:8000/v1/models", "查看服务提供的模型", "示例服务已在 8000 端口就绪。", '{"object":"list","data":[{"id":"Qwen/Qwen3-0.6B","object":"model"}]}', 85, "模型列表中的 id 可用于后续请求。"],
    ["接口 · 健康", "curl http://localhost:8000/health", "检查服务健康状态", "示例服务已在 8000 端口就绪；成功响应体为空。", "", 80, "健康检查的 HTTP 状态码可用于判断服务是否可用。"],
    ["帮助 · 全部选项", "vllm serve --help=all", "查看完整服务选项", "在启动前查看所有参数。", "服务参数列表（模拟节选）：--model、--port、--max-model-len", 75, "all 展示完整选项，适合查阅配置。"],
    ["帮助 · 参数组", "vllm serve --help=ModelConfig", "查看模型配置参数", "只关注模型相关设置。", "ModelConfig 参数（模拟节选）：--dtype、--max-model-len", 75, "按配置组查看帮助可缩小搜索范围。"],
    ["帮助 · 查参数", "vllm serve --help=max-num-seqs", "查看最大并发序列参数", "希望了解单个参数的用途。", "--max-num-seqs：每次迭代允许的最大序列数（模拟节选）", 75, "定向查询有助于检查参数含义。"],
    ["服务 · 别名", "vllm serve Qwen/Qwen3-0.6B --served-model-name demo-model", "设置接口模型名", "假设模型可用；客户端将使用 demo-model。", "模拟：服务已启动，对外模型名为 demo-model。", 80, "客户端请求中的 model 应使用服务暴露的名称。"],
    ["服务 · 类型", "vllm serve Qwen/Qwen3-0.6B --dtype float16", "设置模型数据类型", "假设模型和 GPU 支持 float16。", "模拟：服务已使用 float16 启动。", 75, "数据类型会影响精度和显存使用。"],
    ["服务 · 执行", "vllm serve Qwen/Qwen3-0.6B --enforce-eager", "启用 eager 执行", "需要排查 CUDA graph 相关问题。", "模拟：服务已启动，强制使用 eager 模式。", 70, "eager 模式便于排障，但性能可能不同。"],
    ["服务 · 并发", "vllm serve Qwen/Qwen3-0.6B --max-num-seqs 16", "限制批次序列数", "假设服务资源充足。", "模拟：服务已启动，单次迭代最多调度 16 条序列。", 80, "该参数控制一次调度迭代的序列数上限。"],
    ["服务 · 批次", "vllm serve Qwen/Qwen3-0.6B --max-num-batched-tokens 4096", "设置批处理 token 上限", "假设其他服务参数与该值兼容。", "模拟：服务已启动，批处理 token 上限为 4096。", 75, "该限制影响一次调度迭代的 token 数量。"],
    ["服务 · 流水线", "vllm serve Qwen/Qwen3-0.6B --pipeline-parallel-size 2", "设置流水线并行", "假设两张兼容 GPU 可用。", "模拟：服务已启动，流水线并行数为 2。", 70, "流水线并行将模型层分配到多个阶段。"],
    ["服务 · 缓存", "vllm serve Qwen/Qwen3-0.6B --enable-prefix-caching", "启用前缀缓存", "示例请求可能共享相同前缀。", "模拟：服务已启动，前缀缓存已启用。", 80, "前缀缓存可复用相同前缀的计算结果。"],
    ["服务 · 种子", "vllm serve Qwen/Qwen3-0.6B --seed 42", "设置服务随机种子", "示例环境尝试提高实验可复现性。", "模拟：服务已启动，随机种子为 42。", 65, "固定种子不保证跨硬件或版本完全一致。"],
    ["服务 · 套接字", "vllm serve Qwen/Qwen3-0.6B --uds /tmp/vllm.sock", "使用 Unix 域套接字", "假设本机套接字路径可用。", "模拟：服务正在监听 /tmp/vllm.sock。", 60, "Unix 域套接字用于本机进程间通信。"],
    ["客户端 · 帮助", "vllm chat --help", "查看对话客户端帮助", "无需启动客户端即可查看选项。", "用法：vllm chat [选项]（模拟节选）", 70, "chat 是连接运行中 API 服务的客户端。"],
    ["客户端 · 对话", "vllm chat --quick \"hi\"", "发送一条快速对话", "假设本机默认 API 服务已就绪。", "模拟回复：Hello!", 75, "quick 可发送一次提示，不必进入交互模式。"],
    ["客户端 · 补全", "vllm complete --quick \"The future of AI is\"", "发送一条文本补全", "假设本机默认 API 服务已就绪。", "模拟补全： full of possibilities.", 70, "complete 使用文本补全而不是对话消息。"],
    ["基准 · 帮助", "vllm bench --help", "查看基准测试类型", "假设已安装基准测试所需依赖；本关不运行测试。", "用法：vllm bench {forward,latency,serve,throughput}（模拟节选）", 70, "基准子命令针对不同的性能测量场景。"],
    ["接口 · 对话", "curl http://localhost:8000/v1/chat/completions -H 'Content-Type: application/json' -d '{\"model\":\"Qwen/Qwen3-0.6B\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}],\"max_tokens\":16}'", "发送对话请求", "假设本机服务已加载 Qwen/Qwen3-0.6B。", '{"object":"chat.completion","choices":[{"index":0,"message":{"role":"assistant","content":"Hello!"},"finish_reason":"stop"}]}', 85, "messages 指定对话角色与内容。"],
    ["接口 · 补全", "curl http://localhost:8000/v1/completions -H 'Content-Type: application/json' -d '{\"model\":\"Qwen/Qwen3-0.6B\",\"prompt\":\"Hello\",\"max_tokens\":8}'", "发送文本补全请求", "假设本机服务已加载示例模型。", '{"object":"text_completion","choices":[{"index":0,"text":" world","finish_reason":"stop"}]}', 75, "补全接口使用 prompt 而不是 messages。"],
    ["排障 · 状态码", "curl -i http://localhost:8000/health", "查看健康检查状态码", "示例服务已就绪。", "HTTP/1.1 200 OK\ncontent-length: 0", 75, "-i 显示 HTTP 响应头和状态码。"],
    ["排障 · 环境", "vllm collect-env", "收集运行环境信息", "假设已安装 vLLM；仅展示虚构的节选。", "模拟环境：vLLM v0.34.0，GPU 可用。", 70, "提交排障信息前应检查并删除敏感内容。"]
  ];
  const levels = exercises.map(([tag, command, title, context, output, frequencyScore, explanation]) => ({ tag, title, context, answers: [command], output, frequencyScore, explanation }));
  window.startCommandGame({ levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "vLLM" });
})();
