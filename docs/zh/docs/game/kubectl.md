---
hide:
  - toc
  - navigation
---

# kubectl 命令练习场

<link rel="stylesheet" href="../game.css">

<div id="kubectl-game" class="kubectl-game">
  <div class="game-header">
    <div>
      <span class="game-kicker">KUBECTL QUEST</span>
      <h2>集群探索任务</h2>
      <p>从查看资源到排查问题，一步步掌握 kubectl。</p>
    </div>
    <div class="game-stats"><div class="game-progress-label" id="game-progress-label"></div><div class="game-score" id="game-score"></div><div class="game-streak" id="game-streak"></div></div>
  </div>
  <div class="game-progress" role="progressbar" aria-label="当前关卡位置" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="game-progress"><span id="game-progress-fill"></span></div>
  <form id="game-jump-form" class="game-jump" novalidate>
    <label for="game-jump-input">从第几关开始</label>
    <input id="game-jump-input" type="number" min="1" max="100" step="1" inputmode="numeric" value="1" aria-describedby="game-jump-error">
    <button type="submit">Go</button>
    <span id="game-jump-error" role="status" aria-live="polite"></span>
  </form>
  <div class="game-grid">
    <section class="game-mission" aria-labelledby="mission-title">
      <span class="game-tag" id="mission-tag"></span>
      <h3 id="mission-title"></h3>
      <div class="game-hint" id="game-hint">
        <code id="game-command"></code>
        <button type="button" class="game-copy" id="game-copy" aria-label="复制命令" title="复制命令"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2M16 1H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg></button>
        <span class="game-copy-status" id="game-copy-status" role="status" aria-live="polite"></span>
      </div>
      <p id="mission-description" hidden></p>
      <p class="game-context" id="mission-context"></p>
      <div class="game-frequency" id="game-frequency"></div>
    </section>
    <section class="game-terminal" aria-label="模拟命令行">
      <div class="terminal-top"><span aria-hidden="true">● ● ●</span> &nbsp; sandbox / kubectl</div>
      <div class="terminal-body">
        <p class="terminal-caption">输入命令，按 Enter 执行。</p>
        <div id="game-transcript" class="game-transcript" role="log" tabindex="0" aria-label="模拟终端记录" aria-live="polite" aria-relevant="additions"></div>
        <form id="game-form">
          <label for="game-input">你的命令</label>
          <div class="terminal-input"><span aria-hidden="true">$</span><input id="game-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="kubectl ..." required></div>
        </form>
        <div id="game-feedback" class="game-feedback" role="status" aria-live="polite"></div>
      </div>
    </section>
  </div>
  <div class="game-footer"><span>无需安装 kubectl · 这是模拟学习环境</span><button type="button" class="game-reset" id="game-reset">重新开始</button></div>
</div>

<noscript>请启用 JavaScript 后使用练习场。</noscript>
<script src="../game-engine.js" defer></script>
<script src="../kubectl.js" defer></script>

容器管理支持用 [kubectl](https://kubernetes.io/docs/reference/kubectl/) 来[访问集群](../kpanda/user-guide/clusters/access-cluster.md)。
