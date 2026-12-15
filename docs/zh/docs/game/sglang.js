(() => {
  if (!document.getElementById("kubectl-game")) return;
  const exercises = [
    ["入门 · 帮助", "python -m sglang.launch_server --help", "查看服务启动参数", "示例环境已安装 SGLang v0.5.23。", "用法：python -m sglang.launch_server --model-path MODEL [选项]（节选）", 85, "帮助列出模型路径及服务参数。"],
    ["服务 · 启动", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B", "启动模型服务", "假设模型可用且硬件满足要求；服务为前台进程。", "模拟：模型已加载，API 服务正在运行。", 95, "实际启动会加载模型并持续占用终端。"],
    ["服务 · 端口", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --port 30000", "指定服务端口", "假设端口 30000 可用。", "模拟：API 服务正在监听端口 30000。", 85, "使用 --port 指定 HTTP 端口。"],
    ["服务 · 监听", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --host 127.0.0.1", "仅监听本机地址", "模拟环境限制服务只在本机监听。", "模拟：API 服务正在监听 127.0.0.1。", 80, "绑定地址决定哪些客户端可以连接。"],
    ["模型 · 并行", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --tp 2", "设置张量并行数", "假设两张兼容 GPU 可用。", "模拟：模型服务已启动，张量并行数为 2。", 80, "张量并行数需要与可用硬件匹配。"],
    ["模型 · 显存", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --mem-fraction-static 0.7", "设置静态显存分配比例", "假设 GPU 可用。", "模拟：模型服务已启动，静态显存比例为 0.7。", 80, "该参数影响模型权重和 KV 缓存的静态显存分配。"],
    ["模型 · 上下文", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --context-length 4096", "设置上下文长度", "假设模型与硬件支持该设置。", "模拟：模型服务已启动，上下文长度为 4096。", 80, "上下文长度设置应与模型和内存容量相符。"],
    ["模型 · 预填充", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --chunked-prefill-size 4096", "设置分块预填充大小", "假设示例模型支持该配置。", "模拟：模型服务已启动，预填充分块大小为 4096。", 75, "分块预填充可调整长输入的处理方式。"],
    ["接口 · 模型", "curl http://localhost:30000/v1/models", "查看服务提供的模型", "示例服务已在 30000 端口就绪。", '{"object":"list","data":[{"id":"Qwen/Qwen3-0.6B","object":"model"}]}', 85, "模型列表中的 id 可用于后续请求。"],
    ["接口 · 健康", "curl http://localhost:30000/health", "检查服务健康状态", "示例服务已在 30000 端口就绪；成功响应体为空。", "", 80, "健康检查的 HTTP 状态码可用于判断服务是否可用。"],
    ["服务 · 别名", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --served-model-name demo-model", "设置接口模型名", "假设模型可用；客户端将使用 demo-model。", "模拟：服务已启动，对外模型名为 demo-model。", 80, "客户端请求中的 model 应使用服务暴露的名称。"],
    ["服务 · 类型", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --dtype float16", "设置模型数据类型", "假设模型和 GPU 支持 float16。", "模拟：服务已使用 float16 启动。", 75, "数据类型会影响精度和显存使用。"],
    ["服务 · 并发", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --max-running-requests 16", "限制运行中请求数", "假设 GPU 资源充足。", "模拟：服务已启动，最多同时运行 16 个请求。", 80, "限制并发可帮助控制资源使用。"],
    ["服务 · 指标", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --enable-metrics", "启用指标", "假设服务所需环境已就绪。", "模拟：服务已启动，Prometheus 指标已启用。", 80, "启用指标后可监控推理服务。"],
    ["服务 · 种子", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --random-seed 42", "设置随机种子", "示例环境尝试提高实验可复现性。", "模拟：服务已启动，随机种子为 42。", 65, "固定种子不保证跨硬件或版本完全一致。"],
    ["服务 · 日志", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --log-level debug", "启用调试日志", "假设需要检查服务启动问题。", "模拟：服务已启动，日志级别为 debug。", 70, "调试日志可能包含敏感信息，分享前应检查。"],
    ["服务 · 缓存", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --disable-radix-cache", "关闭 Radix 缓存", "需要对比缓存开关下的行为。", "模拟：服务已启动，Radix 缓存已关闭。", 65, "关闭缓存可用于诊断或实验，性能可能下降。"],
    ["服务 · 调度", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --schedule-policy fcfs", "使用先来先服务调度", "假设示例服务选择 fcfs 策略。", "模拟：服务已启动，调度策略为 fcfs。", 70, "调度策略决定等待请求的处理顺序。"],
    ["服务 · 并行", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --dp-size 2", "设置数据并行数", "假设资源与部署环境支持两个副本。", "模拟：服务已启动，数据并行数为 2。", 70, "数据并行会使用多个模型副本处理请求。"],
    ["服务 · 长上下文", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --context-length 8192 --chunked-prefill-size 4096", "组合上下文和分块预填充", "假设模型和显存满足要求。", "模拟：服务已启动，上下文长度为 8192，预填充分块大小为 4096。", 75, "长输入需要同时考虑上下文长度与显存配置。"],
    ["接口 · 对话", "curl http://localhost:30000/v1/chat/completions -H 'Content-Type: application/json' -d '{\"model\":\"Qwen/Qwen3-0.6B\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}],\"max_tokens\":16}'", "发送对话请求", "假设本机服务已加载 Qwen/Qwen3-0.6B。", '{"object":"chat.completion","choices":[{"index":0,"message":{"role":"assistant","content":"Hello!"},"finish_reason":"stop"}]}', 85, "messages 指定对话角色与内容。"],
    ["接口 · 补全", "curl http://localhost:30000/v1/completions -H 'Content-Type: application/json' -d '{\"model\":\"Qwen/Qwen3-0.6B\",\"prompt\":\"Hello\",\"max_tokens\":8}'", "发送文本补全请求", "假设本机服务已加载示例模型。", '{"object":"text_completion","choices":[{"index":0,"text":" world","finish_reason":"stop"}]}', 75, "补全接口使用 prompt 而不是 messages。"],
    ["接口 · 温度", "curl http://localhost:30000/v1/chat/completions -H 'Content-Type: application/json' -d '{\"model\":\"Qwen/Qwen3-0.6B\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}],\"temperature\":0,\"max_tokens\":16}'", "设置请求采样温度", "假设模型服务已就绪。", '{"object":"chat.completion","choices":[{"index":0,"message":{"role":"assistant","content":"Hello!"},"finish_reason":"stop"}]}', 75, "temperature 控制采样随机性，0 通常用于确定性解码。"],
    ["接口 · 指标", "curl http://localhost:30000/metrics", "查询 Prometheus 指标", "假设服务启动时已启用 --enable-metrics。", "# 模拟指标节选\nsglang:num_running_reqs 0", 75, "指标端点可供监控系统抓取。"],
    ["排障 · 状态码", "curl -i http://localhost:30000/health", "查看健康检查状态码", "示例服务已就绪。", "HTTP/1.1 200 OK\ncontent-length: 0", 75, "-i 显示 HTTP 响应头和状态码。"],
    ["排障 · 模型列表", "curl -i http://localhost:30000/v1/models", "检查模型接口响应", "示例服务已就绪。", 'HTTP/1.1 200 OK\ncontent-type: application/json\n\n{"object":"list","data":[{"id":"Qwen/Qwen3-0.6B","object":"model"}]}', 75, "先确认接口状态，再检查返回的模型名。"],
    ["服务 · 本地模型", "python -m sglang.launch_server --model-path /models/qwen3", "从本地路径加载模型", "假设示例目录已有完整模型文件。", "模拟：已从 /models/qwen3 加载模型并启动服务。", 75, "--model-path 也可指向本地模型目录。"],
    ["服务 · 组合并行", "python -m sglang.launch_server --model-path Qwen/Qwen3-0.6B --tp 2 --port 30001", "配置并行与端口", "假设两张 GPU 和端口 30001 可用。", "模拟：服务已启动，张量并行数为 2，端口为 30001。", 70, "可同时设置并行规模和监听端口。"],
    ["接口 · 自定义端口", "curl http://localhost:30001/v1/models", "查询自定义端口的模型", "假设独立示例服务在 30001 端口就绪。", '{"object":"list","data":[{"id":"Qwen/Qwen3-0.6B","object":"model"}]}', 70, "客户端地址必须与服务监听端口一致。"],
    ["排障 · 进程帮助", "python -m sglang.launch_server --help | grep context-length", "筛选上下文配置帮助", "示例环境已安装 SGLang；grep 从帮助文本筛选。", "  --context-length CONTEXT_LENGTH", 70, "筛选帮助可以快速定位参数。"]
  ];
  const levels = exercises.map(([tag, command, title, context, output, frequencyScore, explanation]) => ({ tag, title, context, answers: [command], output, frequencyScore, explanation }));
  window.startCommandGame({ levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "SGLang" });
})();
