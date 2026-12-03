---
hide:
  - toc
---

# 模拟学院练习场

在浏览器中模拟练习命令和代码，完成关卡并积累积分。所有内容仅用于演示，**不会在本机执行，也不会连接真实集群**。

<div class="grid cards" markdown>

- :material-console:{ .lg .middle } [baizectl 命令](baizectl.md)：练习 AI Lab 训练任务和数据集管理
- :material-console:{ .lg .middle } [CRI 容器排障](cri.md)：练习容器运行时与节点排障
- :material-database:{ .lg .middle } [CSI 存储排障](csi.md)：练习存储卷及驱动排障
- :material-console:{ .lg .middle } [安装器命令](dce-installer.md)：练习配置生成、安装和升级
- :material-console:{ .lg .middle } [dce-cli 命令](dce-cli.md)：练习平台登录、集群查询和 Helm 安装
- :material-docker:{ .lg .middle } [Docker 命令](docker.md)：练习镜像构建、容器管理和日志排查
- :material-creation:{ .lg .middle } [Dynamo 命令](dynamo.md)：练习推理前端、工作节点和接口调用
- :material-git:{ .lg .middle } [Git 命令](git.md)：练习提交、分支和版本管理
- :material-language-go:{ .lg .middle } [Go 语言](go.md)：练习 Go 基础语法
- :material-package-variant:{ .lg .middle } [Helm 命令](helm.md)：练习 Chart 查询、安装、升级和回滚
- :material-code-json:{ .lg .middle } [JSONPath 及 jq 查询](jsonpath.md)：练习查询和筛选 JSON 数据
- :material-kubernetes:{ .lg .middle } [kubectl 命令](kubectl.md)：学习 Kubernetes 资源查询、排障和工作负载管理
- :material-file-code:{ .lg .middle } [Kustomize 配置](kustomize.md)：练习资源配置构建与交付
- :material-console:{ .lg .middle } [Linux 命令](linux.md)：练习文件、网络、文本处理和系统排障等常用命令
- :material-kubernetes:{ .lg .middle } [llm-d 命令](llm-d.md)：练习推理服务部署和状态排查
- :material-chart-line:{ .lg .middle } [PromQL 查询](promql.md)：练习指标筛选、聚合和趋势查询
- :material-language-python:{ .lg .middle } [Python 语言](python.md)：练习 Python 基础语法
- :material-creation:{ .lg .middle } [SGLang 命令](sglang.md)：练习模型服务配置和接口查询
- :material-database:{ .lg .middle } [SQL 查询](sql.md)：练习数据查询、筛选、排序和统计
- :material-creation:{ .lg .middle } [vLLM 命令](vllm.md)：练习模型服务启动、并行配置和接口查询
- :material-code-braces:{ .lg .middle } [YAML 配置](yaml.md)：学习配置字段和完整的 Kubernetes 资源
- :material-lan-connect:{ .lg .middle } [网络排障](network.md)：练习 DNS、端口、HTTP 和容器网络排障

</div>

<link rel="stylesheet" href="runner.css">
<div class="academy-runner" id="academy-runner">
  <canvas id="runner-canvas" width="960" height="260" role="img" tabindex="0" aria-label="左右方向键移动，快速按两次可加速；按空格跳跃；闲置 5 秒恢复自动移动。"></canvas>
  <span class="runner-score" aria-live="polite" aria-atomic="true">积分：<span id="runner-score">0</span></span>
  <span class="runner-logo">DaoCloud</span>
  <button type="button" class="runner-sound" id="runner-sound" aria-pressed="false">音效：关</button>
  <span class="runner-sound-status" id="runner-sound-status" role="status"></span>
</div>

左右方向键移动，快速按两次可加速；按空格跳跃；闲置 5 秒恢复自动移动。

<noscript>启用 JavaScript 后可观看接词动画。</noscript>
<script src="runner.js" defer></script>

<div class="tf-cta" markdown>

[申请 DCE 社区免费体验](../dce/license0.md){ .md-button }
[了解 d.run](../drun/index.md){ .md-button }
[Token 工厂概览](../tf/index.md){ .md-button }

</div>
