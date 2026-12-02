---
hide:
  - toc
---

# CLI Playground

Practice commands and code in your browser, complete levels, and earn points. Everything is simulated: **nothing runs on your machine, and no real cluster is contacted**.

<div class="grid cards" markdown>

- :material-console:{ .lg .middle } [Baizectl Commands](baizectl.md): Practice AI Lab training jobs and dataset management
- :material-console:{ .lg .middle } [CRI Troubleshooting](cri.md): Practice container runtime and node troubleshooting
- :material-database:{ .lg .middle } [CSI Storage Troubleshooting](csi.md): Practice storage volume and driver troubleshooting
- :material-console:{ .lg .middle } [DCE Installer Commands](dce-installer.md): Practice configuration generation, installation, and upgrades
- :material-console:{ .lg .middle } [DCE CLI Commands](dce-cli.md): Practice platform sign-in, cluster queries, and Helm installations
- :material-docker:{ .lg .middle } [Docker Commands](docker.md): Practice image builds, container management, and log troubleshooting
- :material-creation:{ .lg .middle } [Dynamo Commands](dynamo.md): Practice inference frontends, workers, and API requests
- :material-git:{ .lg .middle } [Git Commands](git.md): Practice commits, branches, and version control
- :material-language-go:{ .lg .middle } [Go Language](go.md): Practice Go fundamentals
- :material-package-variant:{ .lg .middle } [Helm Commands](helm.md): Practice chart discovery, installation, upgrades, and rollbacks
- :material-code-json:{ .lg .middle } [JSONPath and jq Queries](jsonpath.md): Practice querying and filtering JSON data
- :material-kubernetes:{ .lg .middle } [kubectl Commands](kubectl.md): Learn Kubernetes resource queries, troubleshooting, and workload management
- :material-file-code:{ .lg .middle } [Kustomize Configuration](kustomize.md): Practice building and delivering resource configuration
- :material-console:{ .lg .middle } [Linux Commands](linux.md): Practice common commands for files, networking, text processing, and troubleshooting
- :material-kubernetes:{ .lg .middle } [llm-d Commands](llm-d.md): Practice deploying and troubleshooting inference services
- :material-chart-line:{ .lg .middle } [PromQL Queries](promql.md): Practice metric filtering, aggregation, and trend queries
- :material-language-python:{ .lg .middle } [Python Language](python.md): Practice Python fundamentals
- :material-creation:{ .lg .middle } [SGLang Commands](sglang.md): Practice model service configuration and API queries
- :material-database:{ .lg .middle } [SQL Queries](sql.md): Practice querying, filtering, sorting, and aggregating data
- :material-creation:{ .lg .middle } [vLLM Commands](vllm.md): Practice starting model services, parallelism settings, and API queries
- :material-code-braces:{ .lg .middle } [YAML Configuration](yaml.md): Learn configuration fields and complete Kubernetes resources
- :material-lan-connect:{ .lg .middle } [Network Troubleshooting](network.md): Practice troubleshooting DNS, ports, HTTP, and container networking

</div>

<link rel="stylesheet" href="runner.css">
<div class="academy-runner" id="academy-runner">
  <canvas id="runner-canvas" width="960" height="260" role="img" tabindex="0" aria-label="Click or tap to move toward that position, or use the left and right arrow keys. Press the same arrow key twice quickly and hold the second press to accelerate."></canvas>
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
