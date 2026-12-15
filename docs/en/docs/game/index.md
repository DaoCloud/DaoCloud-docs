---
hide:
  - toc
---

# CLI Playground

Practice commands and code in your browser, complete levels, and earn points. Everything is simulated: **nothing runs on your machine, and no real cluster is contacted**.

<div class="grid cards" markdown>

- :material-console:{ .lg .middle } [Baizectl Commands](baizectl.md): AI Lab training, inference, and datasets
- :material-console:{ .lg .middle } [CRI Troubleshooting](cri.md): Container runtime and node troubleshooting
- :material-database:{ .lg .middle } [CSI Storage Troubleshooting](csi.md): Storage volume and driver troubleshooting
- :material-console:{ .lg .middle } [DCE Installer Commands](dce-installer.md): Configure, install, and upgrade DaoCloud products
- :material-console:{ .lg .middle } [DCE CLI Commands](dce-cli.md): Sign in, query, and use DaoCloud products
- :material-docker:{ .lg .middle } [Docker Commands](docker.md): Image builds, container management, and log troubleshooting
- :material-creation:{ .lg .middle } [Dynamo Commands](dynamo.md): Inference, nodes, and API requests
- :material-git:{ .lg .middle } [Git Commands](git.md): Commits, branches, and version control
- :material-language-go:{ .lg .middle } [Go Language](go.md): A popular programming language
- :material-package-variant:{ .lg .middle } [Helm Commands](helm.md): Chart discovery, installation, upgrades, and rollbacks
- :material-code-json:{ .lg .middle } [JSONPath and jq Queries](jsonpath.md): Query and filter JSON data
- :material-kubernetes:{ .lg .middle } [kubectl Commands](kubectl.md): Kubernetes resource queries, troubleshooting, and workload management
- :material-file-code:{ .lg .middle } [Kustomize Configuration](kustomize.md): Build and deliver resource configuration
- :material-console:{ .lg .middle } [Linux Commands](linux.md): Commands also available in the Mac terminal
- :material-kubernetes:{ .lg .middle } [llm-d Commands](llm-d.md): Inference service deployment and troubleshooting
- :material-chart-line:{ .lg .middle } [PromQL Queries](promql.md): Metric filtering, aggregation, and trend queries
- :material-language-python:{ .lg .middle } [Python Language](python.md): A widely used language in AI
- :material-creation:{ .lg .middle } [SGLang Commands](sglang.md): Model service configuration and API queries
- :material-database:{ .lg .middle } [SQL Queries](sql.md): Data queries, filtering, sorting, and aggregation
- :material-creation:{ .lg .middle } [vLLM Commands](vllm.md): Model service startup, configuration, and API queries
- :material-code-braces:{ .lg .middle } [YAML Configuration](yaml.md): Configuration fields and complete Kubernetes resources
- :material-lan-connect:{ .lg .middle } [Network Troubleshooting](network.md): CNI troubleshooting for DNS, ports, HTTP, and more

</div>

<link rel="stylesheet" href="runner.css">
<div class="academy-runner" id="academy-runner">
  <canvas id="runner-canvas" width="960" height="260" role="img" tabindex="0" aria-label="Use the arrow keys to move, double-press to accelerate; press Space to jump."></canvas>
  <span class="runner-score" aria-live="polite" aria-atomic="true">Score: <span id="runner-score">0</span></span>
  <span class="runner-logo">DaoCloud</span>
  <button type="button" class="runner-sound" id="runner-sound" aria-pressed="false">Sound: Off</button>
  <span class="runner-sound-status" id="runner-sound-status" role="status"></span>
</div>

<noscript>Enable JavaScript to view the word-catching game.</noscript>
<script src="runner.js" defer></script>

<div class="tf-cta" markdown>

[Free Trial of DCE Community](../dce/license0.md){ .md-button }
[Learn about d.run](../drun/index.md){ .md-button }
[Token Factory Overview](../tf/index.md){ .md-button }

</div>
