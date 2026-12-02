---
hide:
  - toc
---

# Dynamo 命令练习场

<link rel="stylesheet" href="../game.css">
<div id="kubectl-game" class="kubectl-game">
  <div class="game-header">
    <div><span class="game-kicker">DYNAMO QUEST</span><h2>推理部署任务</h2><p>参考 <a href="https://docs.nvidia.com/dynamo/v1.4.0/cli/model-deployment/introduction">NVIDIA Dynamo v1.4.0 部署指南</a>。</p></div>
    <div class="game-stats"><div id="game-progress-label" class="game-progress-label"></div><div id="game-score" class="game-score"></div><div id="game-streak" class="game-streak"></div></div>
  </div>
  <div id="game-progress" class="game-progress" role="progressbar" aria-label="当前关卡位置" aria-valuemin="0" aria-valuemax="30" aria-valuenow="0"><span id="game-progress-fill"></span></div>
  <form id="game-jump-form" class="game-jump" novalidate><label for="game-jump-input">从第几关开始</label><input id="game-jump-input" type="number" min="1" max="30" step="1" value="1" inputmode="numeric" aria-describedby="game-jump-error"><button type="submit">Go</button><span id="game-jump-error" role="status" aria-live="polite"></span></form>
  <div class="game-grid">
    <section class="game-mission" aria-labelledby="mission-title">
      <span class="game-tag" id="mission-tag"></span><h3 id="mission-title"></h3>
      <div class="game-hint" id="game-hint"><code id="game-command"></code><button type="button" class="game-copy" id="game-copy" aria-label="复制命令" title="复制命令"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2M16 1H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg></button><span class="game-copy-status" id="game-copy-status" role="status" aria-live="polite"></span></div>
      <p id="mission-description" hidden></p><p id="mission-context" class="game-context"></p><div id="game-frequency" class="game-frequency"></div>
    </section>
    <section class="game-terminal" aria-label="模拟命令行"><div class="terminal-top"><span aria-hidden="true">● ● ●</span> &nbsp; sandbox / dynamo</div>
      <div class="terminal-body"><p class="terminal-caption">输入命令，按 Enter 执行。</p><div id="game-transcript" class="game-transcript" role="log" tabindex="0" aria-label="模拟终端记录" aria-live="polite" aria-relevant="additions"></div><form id="game-form"><label for="game-input">你的命令</label><div class="terminal-input"><span aria-hidden="true">$</span><textarea id="game-input" rows="1" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="python -m dynamo..." required></textarea></div></form><div id="game-feedback" class="game-feedback" role="status" aria-live="polite"></div></div>
    </section>
  </div>
  <div class="game-footer"><span>独立模拟示例 · 不启动服务或下载模型</span><button type="button" class="game-reset" id="game-reset">重新开始</button></div>
</div>
<noscript>请启用 JavaScript 后使用练习场。</noscript>
<script src="../game-engine.js" defer></script>
<script src="../dynamo.js" defer></script>

[InferX 模型服务](../inferx/model-services/index.md)支持 [Dynamo](https://docs.nvidia.com/dynamo/v1.4.0/cli/model-deployment/introduction) 编排。
