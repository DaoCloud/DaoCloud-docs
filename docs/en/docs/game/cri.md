---
hide:
  - toc
---

# CRI Troubleshooting Practice

<link rel="stylesheet" href="../game.css">
<div id="kubectl-game" class="kubectl-game">
  <div class="game-header">
    <div><span class="game-kicker">CRI QUEST</span><h2>Container runtime troubleshooting</h2><p>CRI is the Container Runtime Interface. Use crictl to inspect a simulated node.</p></div>
    <div class="game-stats"><div id="game-progress-label" class="game-progress-label"></div><div id="game-score" class="game-score"></div><div id="game-streak" class="game-streak"></div></div>
  </div>
  <div id="game-progress" class="game-progress" role="progressbar" aria-label="Current level" aria-valuemin="0" aria-valuemax="30" aria-valuenow="0"><span id="game-progress-fill"></span></div>
  <form id="game-jump-form" class="game-jump" novalidate><label for="game-jump-input">Start at level</label><input id="game-jump-input" type="number" min="1" max="30" step="1" value="1" inputmode="numeric" aria-describedby="game-jump-error"><button type="submit">Go</button><span id="game-jump-error" role="status" aria-live="polite"></span></form>
  <div class="game-grid">
    <section class="game-mission" aria-labelledby="mission-title">
      <span class="game-tag" id="mission-tag"></span><h3 id="mission-title"></h3>
      <div class="game-hint" id="game-hint"><code id="game-command"></code><button type="button" class="game-copy" id="game-copy" aria-label="Copy command" title="Copy command"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2M16 1H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg></button><span class="game-copy-status" id="game-copy-status" role="status" aria-live="polite"></span></div>
      <p id="mission-description" hidden></p><p id="mission-context" class="game-context"></p><div id="game-frequency" class="game-frequency"></div>
    </section>
    <section class="game-terminal" aria-label="Simulated terminal"><div class="terminal-top"><span aria-hidden="true">● ● ●</span> &nbsp; sandbox / cri</div>
      <div class="terminal-body"><p class="terminal-caption">Enter a command and press Enter to run it.</p><div id="game-transcript" class="game-transcript" role="log" tabindex="0" aria-label="Simulated terminal history" aria-live="polite" aria-relevant="additions"></div><form id="game-form"><label for="game-input">Your command</label><div class="terminal-input"><span aria-hidden="true">$</span><textarea id="game-input" rows="1" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="crictl ..." required></textarea></div></form><div id="game-feedback" class="game-feedback" role="status" aria-live="polite"></div></div>
    </section>
  </div>
  <div class="game-footer"><span>No real node is accessed · this is a simulated learning environment.</span><button type="button" class="game-reset" id="game-reset">Restart</button></div>
</div>
<noscript>Enable JavaScript to use the practice game.</noscript>
<script src="../game-engine.js" defer></script>
<script src="../cri.js" defer></script>

Container management supports the [containerd](https://containerd.io/) runtime. See [runtime selection](../kpanda/user-guide/clusters/runtime.md) and the [crictl documentation](https://kubernetes.io/docs/tasks/debug/debug-cluster/crictl/).
