---
hide:
  - toc
  - navigation
---

# kubectl 练习场

在模拟集群中完成 100 个任务，练习常用的 kubectl 命令。每完成一关获得 10 分，每完成 10 关解锁一座里程碑；输入无法识别的命令会中断连胜。完成后左侧会自动显示下一条提示；刷新页面或重新开始会清空本次进度和积分。终端会保留命令和模拟输出；前 10 关中扩容后的副本数会反映在后续查询中，其余关卡使用独立的示例场景，操作不会影响其他场景。所有操作只在浏览器中模拟，**不会连接或修改真实集群**；仅支持本练习中的命令。命令使用频率是日常运维场景的主观估计，并非行业统计，实际频率因岗位和环境而异。

<link rel="stylesheet" href="./game.css">

<div id="kubectl-game" class="kubectl-game">
  <div class="game-header">
    <div>
      <span class="game-kicker">KUBECTL QUEST</span>
      <h2>集群探索任务</h2>
      <p>从查看资源到排查问题，一步步掌握 kubectl。</p>
    </div>
    <div class="game-stats"><div class="game-progress-label" id="game-progress-label"></div><div class="game-score" id="game-score"></div><div class="game-streak" id="game-streak"></div></div>
  </div>
  <div class="game-progress" role="progressbar" aria-label="关卡进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="game-progress"><span id="game-progress-fill"></span></div>
  <div class="game-grid">
    <section class="game-mission" aria-labelledby="mission-title">
      <span class="game-tag" id="mission-tag"></span>
      <h3 id="mission-title"></h3>
      <p id="mission-description"></p>
      <div class="game-scenario"><strong>模拟集群</strong><p id="mission-context"></p></div>
      <div class="game-frequency" id="game-frequency"></div>
      <p class="game-hint" id="game-hint"></p>
    </section>
    <section class="game-terminal" aria-label="模拟命令行">
      <div class="terminal-top"><span aria-hidden="true">● ● ●</span> &nbsp; sandbox / kubectl</div>
      <div class="terminal-body">
        <p class="terminal-caption">输入练习中的命令，按 Enter 或点击执行。终端保留最近 100 条记录。</p>
        <div id="game-transcript" class="game-transcript" role="log" aria-label="模拟终端记录" aria-live="polite" aria-relevant="additions"></div>
        <form id="game-form">
          <label for="game-input">你的命令</label>
          <div class="terminal-input"><span aria-hidden="true">$</span><input id="game-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="kubectl ..." required></div>
          <button type="submit" class="game-primary">执行命令 ↗</button>
        </form>
        <div id="game-feedback" class="game-feedback" role="status" aria-live="polite"></div>
      </div>
    </section>
  </div>
  <div class="game-footer"><span>无需安装 kubectl · 这是模拟学习环境</span><button type="button" class="game-reset" id="game-reset">重新开始</button></div>
</div>

<noscript>请启用 JavaScript 后使用练习场。</noscript>
<script src="./game.js" defer></script>
