---
hide:
  - toc
---

# Linux 命令练习场

<link rel="stylesheet" href="../game.css">

<div id="kubectl-game" class="kubectl-game">
  <div class="game-header">
    <div>
      <span class="game-kicker">LINUX QUEST</span>
      <h2>终端探索任务</h2>
      <p>从文件操作到系统排查，逐步熟悉 Linux 命令；也可以在 Mac 终端运行。</p>
    </div>
    <div class="game-stats"><div class="game-progress-label" id="game-progress-label"></div><div class="game-score" id="game-score"></div><div class="game-streak" id="game-streak"></div></div>
  </div>
  <div class="game-progress" role="progressbar" aria-label="当前关卡位置" aria-valuemin="0" aria-valuemax="50" aria-valuenow="0" id="game-progress"><span id="game-progress-fill"></span></div>
  <form id="game-jump-form" class="game-jump" novalidate>
    <label for="game-jump-input">从第几关开始</label>
    <input id="game-jump-input" type="number" min="1" max="50" step="1" inputmode="numeric" value="1" aria-describedby="game-jump-error">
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
      <div class="terminal-top"><span aria-hidden="true">● ● ●</span> &nbsp; sandbox / linux</div>
      <div class="terminal-body">
        <p class="terminal-caption">输入命令，按 Enter 执行。</p>
        <div id="game-transcript" class="game-transcript" role="log" tabindex="0" aria-label="模拟终端记录" aria-live="polite" aria-relevant="additions"></div>
        <form id="game-form">
          <label for="game-input">你的命令</label>
          <div class="terminal-input"><span aria-hidden="true">$</span><textarea id="game-input" rows="1" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="输入命令..." required></textarea></div>
        </form>
        <div id="game-feedback" class="game-feedback" role="status" aria-live="polite"></div>
      </div>
    </section>
  </div>
  <div class="game-footer"><span>无需 Linux 环境 · 这是模拟学习环境</span><button type="button" class="game-reset" id="game-reset">重新开始</button></div>
</div>

<noscript>请启用 JavaScript 后使用练习场。</noscript>
<script src="../game-engine.js" defer></script>
<script src="../linux.js" defer></script>

容器管理支持 [Linux](https://www.kernel.org/) 节点，参见[节点环境检查](../kpanda/user-guide/nodes/node-check.md)。
