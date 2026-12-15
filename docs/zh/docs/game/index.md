---
hide:
  - toc
---

# 模拟学院练习场

在浏览器中模拟练习命令和代码，完成关卡并积累积分。所有内容仅用于演示，**不会在本机执行，也不会连接真实集群**。

<div class="grid cards" markdown>

- :material-console:{ .lg .middle } [baizectl 命令](baizectl.md)：AI Lab 训推和数据集
- :material-console:{ .lg .middle } [CRI 容器排障](cri.md)：容器运行时与节点排障
- :material-database:{ .lg .middle } [CSI 存储排障](csi.md)：存储卷及驱动排障
- :material-console:{ .lg .middle } [安装器命令](dce-installer.md)：配置、安装和升级产品
- :material-console:{ .lg .middle } [dce-cli 命令](dce-cli.md)：登录、查询和使用产品
- :material-docker:{ .lg .middle } [Docker 命令](docker.md)：镜像构建、管理和日志
- :material-creation:{ .lg .middle } [Dynamo 命令](dynamo.md)：推理、节点和接口调用
- :material-git:{ .lg .middle } [Git 命令](git.md)：提交、分支和版本管理
- :material-language-go:{ .lg .middle } [Go 语言](go.md)：常用的编程语言
- :material-package-variant:{ .lg .middle } [Helm 命令](helm.md)：Chart查询、安装和回滚
- :material-code-json:{ .lg .middle } [JSONPath 及 jq](jsonpath.md)：查询 JSON 数据
- :material-kubernetes:{ .lg .middle } [kubectl 命令](kubectl.md)：K8s 资源查询和管理
- :material-file-code:{ .lg .middle } [Kustomize 配置](kustomize.md)：资源配置构建与交付
- :material-console:{ .lg .middle } [Linux 命令](linux.md)：也可以在 Mac 终端运行
- :material-kubernetes:{ .lg .middle } [llm-d 命令](llm-d.md)：推理服务部署和状态排查
- :material-chart-line:{ .lg .middle } [PromQL](promql.md)：指标筛选、聚合和趋势查询
- :material-language-python:{ .lg .middle } [Python 语言](python.md)：AI 领域使用最广泛的语言
- :material-creation:{ .lg .middle } [SGLang 命令](sglang.md)：模型服务配置和接口查询
- :material-database:{ .lg .middle } [SQL](sql.md)：数据查询、筛选、排序和统计
- :material-creation:{ .lg .middle } [vLLM 命令](vllm.md)：模型服务启动、配置和查询
- :material-code-braces:{ .lg .middle } [YAML](yaml.md)：配置字段和完整的 K8s 资源
- :material-lan-connect:{ .lg .middle } [网络排障](network.md)：DNS、端口、HTTP等排障

</div>

<link rel="stylesheet" href="runner.css">
<div class="academy-runner" id="academy-runner">
  <canvas id="runner-canvas" width="960" height="260" role="img" tabindex="0" aria-label="左右方向键移动，快速按两次可加速；按空格跳跃；闲置 5 秒恢复自动移动。"></canvas>
  <span class="runner-score" aria-live="polite" aria-atomic="true">积分：<span id="runner-score">0</span></span>
  <span class="runner-logo">DaoCloud</span>
  <button type="button" class="runner-sound" id="runner-sound" aria-pressed="false">音效：关</button>
  <span class="runner-sound-status" id="runner-sound-status" role="status"></span>
</div>

<noscript>启用 JavaScript 后可观看接词动画。</noscript>
<script src="runner.js" defer></script>

<div class="tf-cta" markdown>

[申请 DCE 社区免费体验](../dce/license0.md){ .md-button }
[了解 d.run](../drun/index.md){ .md-button }
[Token 工厂概览](../tf/index.md){ .md-button }

</div>
