---
hide:
  - toc
  - navigation
---

# Kustomize 配置练习场

<link rel="stylesheet" href="../game.css">
<div id="kubectl-game" class="kubectl-game">
  <div class="game-header">
    <div><span class="game-kicker">KUSTOMIZE QUEST</span><h2>配置构建与交付</h2><p>示例基于 kubectl 内置的 Kustomize（1.27 及以上）；假设各关所述文件已经存在。</p></div>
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
    <section class="game-terminal" aria-label="模拟命令行"><div class="terminal-top"><span aria-hidden="true">● ● ●</span> &nbsp; sandbox / kustomize</div>
      <div class="terminal-body"><p class="terminal-caption">输入命令，按 Enter 执行。</p><div id="game-transcript" class="game-transcript" role="log" tabindex="0" aria-label="模拟终端记录" aria-live="polite" aria-relevant="additions"></div><form id="game-form"><label for="game-input">你的命令</label><div class="terminal-input"><span aria-hidden="true">$</span><input id="game-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="kubectl kustomize ..." required></div></form><div id="game-feedback" class="game-feedback" role="status" aria-live="polite"></div></div>
    </section>
  </div>
  <div class="game-footer"><span>独立模拟示例 · 不修改文件或连接集群</span><button type="button" class="game-reset" id="game-reset">重新开始</button></div>
</div>
<noscript>请启用 JavaScript 后使用练习场。</noscript>
<script src="../game-engine.js" defer></script>
<script src="../kustomize.js" defer></script>

应用工作台支持 [Kustomize](https://kustomize.io/) 配置交付，参见[持续发布示例](../amamba/quickstart/argocd-jenkins.md)。
