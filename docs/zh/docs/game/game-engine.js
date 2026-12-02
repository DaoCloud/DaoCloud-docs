window.startCommandGame = ({ levels, outputFor, resetEnvironment, gameName, itemName = "命令", prompt = "$", normalizeAnswer = value => value, prepareInput = value => value.trim().replace(/\s+/g, " ") }) => {
  const byId = id => document.getElementById(id);
  const form = byId("game-form");
  const input = byId("game-input");
  const feedback = byId("game-feedback");
  const transcript = byId("game-transcript");
  const hint = byId("game-hint");
  const commandHint = byId("game-command");
  const copyStatus = byId("game-copy-status");
  const frequency = byId("game-frequency");
  const jumpInput = byId("game-jump-input");
  const jumpError = byId("game-jump-error");
  const multilineSubmit = byId("game-submit");
  const completedLevels = new Set();
  let index = 0;
  let completed = false;
  let streak = 0;
  let bestStreak = 0;
  let copyRequest = 0;

  function celebrate() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const overlay = document.createElement("div");
    overlay.className = "game-fireworks";
    overlay.setAttribute("aria-hidden", "true");
    const bursts = [[15, 25], [78, 20], [48, 37], [25, 64], [85, 60], [57, 72], [10, 48]];
    const colors = ["#ffdc70", "#ff7196", "#7db6ff", "#83e6cf", "#c5a1ff"];
    bursts.forEach(([x, y], burstIndex) => {
      const burst = document.createElement("div");
      burst.className = "game-firework";
      burst.style.left = `${x}%`;
      burst.style.top = `${y}%`;
      burst.style.animationDelay = `${burstIndex * 0.3}s`;
      for (let i = 0; i < 16; i++) {
        const spark = document.createElement("span");
        spark.style.setProperty("--angle", `${i * 22.5}deg`);
        spark.style.setProperty("--color", colors[(i + burstIndex) % colors.length]);
        burst.append(spark);
      }
      overlay.append(burst);
    });
    document.body.append(overlay);
    window.setTimeout(() => overlay.remove(), 4000);
  }

  function renderStreak() {
    byId("game-streak").textContent = `连胜：${streak} · 最佳：${bestStreak}`;
  }

  function appendTranscript(entry) {
    transcript.append(entry);
    if (transcript.childElementCount > 100) transcript.firstElementChild.remove();
    transcript.scrollTop = transcript.scrollHeight;
  }

  function appendEntry(command, output) {
    const entry = document.createElement("div");
    const commandLine = document.createElement("div");
    const outputBlock = document.createElement("pre");
    entry.className = "terminal-entry";
    commandLine.className = "terminal-command";
    outputBlock.className = "terminal-output";
    commandLine.textContent = `${prompt} ${command}`;
    outputBlock.textContent = output;
    entry.append(commandLine, outputBlock);
    appendTranscript(entry);
  }

  function wordDistance(a, b) {
    if (a.length > 64 || b.length > 64) return Infinity;
    let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const current = [i];
      for (let j = 1; j <= b.length; j++) {
        current[j] = Math.min(current[j - 1] + 1, previous[j] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      previous = current;
    }
    return previous[b.length];
  }

  function suggestCorrection(command, answers) {
    const words = command.split(" ");
    for (const answer of answers) {
      const expected = answer.split(" ");
      if (words.length === expected.length) {
        const differences = words.flatMap((word, i) => word === expected[i] ? [] : [i]);
        if (differences.length !== 1) continue;
        const i = differences[0];
        const distance = wordDistance(words[i], expected[i]);
        if (distance > 0 && distance <= 2 && distance < Math.max(words[i].length, expected[i].length)) {
          return `“${words[i]}”可能有误，试试“${expected[i]}”。\n建议输入：${answer}`;
        }
      } else if (words.length + 1 === expected.length) {
        const missing = expected.findIndex((_, i) => expected.filter((word, j) => j !== i).every((word, j) => word === words[j]));
        if (missing !== -1) return `可能缺少“${expected[missing]}”。\n建议输入：${answer}`;
      } else if (words.length === expected.length + 1) {
        const extra = words.findIndex((_, i) => words.filter((word, j) => j !== i).every((word, j) => word === expected[j]));
        if (extra !== -1) return `可能多输入了“${words[extra]}”。\n建议输入：${answer}`;
      }
    }
    return "";
  }

  function render() {
    const level = levels[index];
    byId("game-progress-label").textContent = `第 ${index + 1} / ${levels.length} 关`;
    byId("game-score").textContent = `积分：${completedLevels.size * 10} / ${levels.length * 10}`;
    renderStreak();
    byId("game-progress").setAttribute("aria-valuemax", levels.length);
    byId("game-progress").setAttribute("aria-valuenow", index);
    byId("game-progress-fill").style.width = `${index / levels.length * 100}%`;
    byId("mission-tag").textContent = level.tag;
    byId("mission-title").textContent = level.title;
    byId("mission-description").hidden = true;
    byId("mission-context").textContent = level.context;
    commandHint.textContent = level.answers[0];
    if (multilineSubmit) {
      const multiline = level.answers[0].includes("\n");
      input.rows = multiline ? 6 : 1;
      multilineSubmit.hidden = !multiline;
      byId("game-caption").textContent = multiline ? "输入完整配置，按 Ctrl/⌘ + Enter 或点击提交。" : "输入单行 YAML 片段，按 Enter 提交。";
    }
    copyRequest += 1;
    copyStatus.textContent = "";
    hint.hidden = false;
    frequency.textContent = `常用指数：${level.frequencyScore} / 100（估算）`;
    frequency.hidden = false;
    feedback.textContent = "";
    input.value = "";
    jumpInput.value = String(index + 1);
    jumpError.textContent = "";
  }

  byId("game-copy").addEventListener("click", async () => {
    const request = ++copyRequest;
    copyStatus.textContent = "";
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(commandHint.textContent);
    } catch (error) {
      if (request === copyRequest) copyStatus.textContent = "复制失败，请手动选择命令。";
    }
  });

  if (input.tagName === "TEXTAREA") {
    input.addEventListener("keydown", event => {
      if (event.key === "Enter" && !event.isComposing && (!multilineSubmit || event.ctrlKey || event.metaKey || (!levels[index].answers[0].includes("\n") && !event.shiftKey))) {
        event.preventDefault();
        form.requestSubmit();
      }
    });
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const command = prepareInput(input.value);
    if (!command) return;
    const commandIndex = levels.findIndex(level => level.answers.some(answer => normalizeAnswer(answer) === normalizeAnswer(command)));
    if (commandIndex === -1) {
      const suggestion = completed ? "" : levels[index].answers[0].includes("\n") ? "请检查配置内容和缩进。" : suggestCorrection(command, levels[index].answers);
      appendEntry(command, `未识别此${itemName}。${suggestion ? `\n${suggestion}` : `模拟终端仅支持练习中的${itemName}，请查看关卡提示。`}`);
      if (!completed) streak = 0;
      renderStreak();
      feedback.textContent = `${completed ? "未执行任何操作。" : "未执行任何操作，连胜已中断。"}${suggestion ? ` ${suggestion}` : ""}`;
      input.focus();
      return;
    }
    input.value = "";
    appendEntry(command, outputFor(commandIndex, completed || commandIndex === index));
    if (completed) {
      feedback.textContent = levels[commandIndex].explanation;
      return;
    }
    if (commandIndex !== index) {
      feedback.textContent = `${itemName}${itemName === "命令" ? "已模拟执行" : "已模拟处理"}；要完成当前任务，请查看关卡要求。`;
      return;
    }
    const explanation = levels[index].explanation;
    const firstCompletion = !completedLevels.has(index);
    completedLevels.add(index);
    streak += 1;
    bestStreak = Math.max(bestStreak, streak);
    const finished = completedLevels.size;
    const award = firstCompletion ? "积分 +10！" : "本关已得过分，不重复计分。";
    const milestone = firstCompletion && finished % 10 === 0 ? `解锁里程碑：完成 ${finished} 关！` : "";
    if (firstCompletion && finished === levels.length) celebrate();
    if (index < levels.length - 1 && finished < levels.length) {
      index += 1;
      render();
      feedback.textContent = `✓ ${award}${explanation}${milestone}`;
      input.focus();
      return;
    }
    byId("game-progress").setAttribute("aria-valuenow", levels.length);
    byId("game-progress-fill").style.width = "100%";
    byId("game-progress-label").textContent = finished === levels.length ? `已完成全部 ${levels.length} 关` : `已到达第 ${levels.length} 关`;
    byId("game-score").textContent = `积分：${finished * 10} / ${levels.length * 10}`;
    renderStreak();
    byId("mission-tag").textContent = finished === levels.length ? "任务完成" : "已到达最后一关";
    byId("mission-title").textContent = finished === levels.length ? "恭喜通关！" : "最后一关已完成！";
    byId("mission-description").textContent = `本次已完成 ${finished} / ${levels.length} 个 ${gameName} ${itemName}练习。`;
    byId("mission-description").hidden = false;
    byId("mission-context").textContent = "输入关卡编号可继续练习；点击重新开始可清空本次进度。";
    hint.hidden = true;
    copyRequest += 1;
    copyStatus.textContent = "";
    frequency.hidden = true;
    completed = true;
    feedback.textContent = `✓ ${award}${explanation}${milestone}你可以继续在模拟终端中练习。`;
    input.focus();
  });

  byId("game-jump-form").addEventListener("submit", event => {
    event.preventDefault();
    const value = jumpInput.value.trim();
    const target = Number(value);
    if (!/^\d+$/.test(value) || !Number.isSafeInteger(target) || target < 1 || target > levels.length) {
      jumpError.textContent = `请输入 1 到 ${levels.length} 的整数。`;
      return;
    }
    index = target - 1;
    completed = false;
    streak = 0;
    resetEnvironment(index);
    const notice = document.createElement("div");
    notice.className = "terminal-entry terminal-notice";
    notice.textContent = `── 已跳转到第 ${target} 关，模拟环境已重置 ──`;
    appendTranscript(notice);
    render();
    feedback.textContent = `已跳转到第 ${target} 关；模拟环境已重置，当前积分保留。`;
    input.focus();
  });

  byId("game-reset").addEventListener("click", () => {
    index = 0;
    completed = false;
    completedLevels.clear();
    resetEnvironment(0);
    streak = 0;
    bestStreak = 0;
    transcript.replaceChildren();
    render();
    input.focus();
  });
  render();
};
