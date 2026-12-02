window.startCommandGame = ({ levels, outputFor, resetEnvironment, gameName, itemName = "command", prompt = "$", normalizeAnswer = value => value, prepareInput = value => value.trim().replace(/\s+/g, " ") }) => {
  const containsCjk = value => /[\u3400-\u9fff]/.test(value);
  if (levels.some(level => [level.tag, level.title, level.context, level.explanation].some(containsCjk))) {
    const gameNames = {
      "DaoCloud 安装器": "DCE Installer",
      "CSI 存储排障": "CSI storage troubleshooting",
      "CRI 容器排障": "CRI troubleshooting",
      "网络排障": "network troubleshooting"
    };
    gameName = gameNames[gameName] || "Practice Academy";
    if (containsCjk(itemName)) {
      itemName = ({ "代码": "code", "查询": "query", "语句": "statement", "配置": "configuration" })[itemName] || "command";
    }
    const originalOutputFor = outputFor;
    outputFor = (index, applyState) => {
      let output = String(originalOutputFor(index, applyState));
      for (const [source, translation] of [
        ["模拟日志：", "Simulated log: "],
        ["模拟错误：", "Simulated error: "],
        ["模拟 diff：", "Simulated diff: "],
        ["模拟输出：", "Simulated output: "],
        ["模拟：", "Simulated: "],
        ["（模拟节选）", "(simulated excerpt)"],
        ["（持续跟随）", "(following new logs)"],
        ["（名称中的 hash 为模拟占位）", "(hash in the name is a simulated placeholder)"],
        ["（hash 为模拟占位）", "(hash is a simulated placeholder)"]
      ]) output = output.replaceAll(source, translation);
      return output.replace(/[\u3400-\u9fff]+/g, "(sample)");
    };
    levels = levels.map((level, index) => {
      const command = level.answers[0];
      let title = "Practice this command";
      if (/^kubectl get\b/.test(command)) title = "List Kubernetes resources";
      else if (/^kubectl describe\b/.test(command)) title = "Inspect Kubernetes resources";
      else if (/^kubectl logs\b/.test(command)) title = "Inspect workload logs";
      else if (/^kubectl kustomize\b/.test(command)) title = "Build Kustomize resources";
      else if (/^kubectl\b/.test(command)) title = "Run a Kubernetes operation";
      else if (/^docker\b/.test(command)) title = "Manage container images and containers";
      else if (/^helm\b/.test(command)) title = "Manage Helm releases";
      else if (/^git\b/.test(command)) title = "Practice Git version control";
      else if (/^crictl\b/.test(command)) title = "Inspect the container runtime";
      else if (/^SELECT\b/i.test(command)) title = "Query structured data";
      else if (/^[\w.-]+:\s/.test(command)) title = "Write a configuration snippet";
      return {
        ...level,
        answers: level.answers.map(answer => answer.replace(/[\u3400-\u9fff]+/g, "sample")),
        tag: `Practice · Level ${index + 1}`,
        title,
        context: "Enter the suggested command to explore this simulated scenario. Output values are examples.",
        explanation: "This exercise demonstrates a common command-line task. Confirm the target and options before using a command in a real environment."
      };
    });
  }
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
    byId("game-streak").textContent = `Streak: ${streak} · Best: ${bestStreak}`;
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
          return `“${words[i]}” may be incorrect. Try “${expected[i]}”.\nSuggested command: ${answer}`;
        }
      } else if (words.length + 1 === expected.length) {
        const missing = expected.findIndex((_, i) => expected.filter((word, j) => j !== i).every((word, j) => word === words[j]));
        if (missing !== -1) return `You may be missing “${expected[missing]}”.\nSuggested command: ${answer}`;
      } else if (words.length === expected.length + 1) {
        const extra = words.findIndex((_, i) => words.filter((word, j) => j !== i).every((word, j) => word === expected[j]));
        if (extra !== -1) return `You may have an extra “${words[extra]}”.\nSuggested command: ${answer}`;
      }
    }
    return "";
  }

  function render() {
    const level = levels[index];
    byId("game-progress-label").textContent = `Level ${index + 1} / ${levels.length}`;
    byId("game-score").textContent = `Score: ${completedLevels.size * 10} / ${levels.length * 10}`;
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
      byId("game-caption").textContent = multiline ? "Enter the complete configuration, then press Ctrl/⌘ + Enter or click Submit." : "Enter one YAML line, then press Enter to submit.";
    }
    copyRequest += 1;
    copyStatus.textContent = "";
    hint.hidden = false;
    frequency.textContent = `Common usage: ${level.frequencyScore} / 100 (estimated)`;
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
      if (request === copyRequest) copyStatus.textContent = "Copy failed. Select and copy the command manually.";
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
      const suggestion = completed ? "" : levels[index].answers[0].includes("\n") ? "Check the configuration content and indentation." : suggestCorrection(command, levels[index].answers);
      appendEntry(command, `Unrecognized ${itemName}.${suggestion ? `\n${suggestion}` : `\nThis simulated terminal only supports the ${itemName}s in these exercises. Check the level hint.`}`);
      if (!completed) streak = 0;
      renderStreak();
      feedback.textContent = `${completed ? "No action was taken." : "No action was taken; your streak has ended."}${suggestion ? ` ${suggestion}` : ""}`;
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
      feedback.textContent = `${itemName} simulated; check the level requirements to complete the current task.`;
      return;
    }
    const explanation = levels[index].explanation;
    const firstCompletion = !completedLevels.has(index);
    completedLevels.add(index);
    streak += 1;
    bestStreak = Math.max(bestStreak, streak);
    const finished = completedLevels.size;
    const award = firstCompletion ? "Score +10!" : "This level has already been scored.";
    const milestone = firstCompletion && finished % 10 === 0 ? ` Milestone unlocked: ${finished} levels completed!` : "";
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
    byId("game-progress-label").textContent = finished === levels.length ? `All ${levels.length} levels completed` : `Reached level ${levels.length}`;
    byId("game-score").textContent = `Score: ${finished * 10} / ${levels.length * 10}`;
    renderStreak();
    byId("mission-tag").textContent = finished === levels.length ? "Completed" : "Last level reached";
    byId("mission-title").textContent = finished === levels.length ? "Congratulations!" : "Last level completed!";
    byId("mission-description").textContent = `${finished} / ${levels.length} ${gameName} ${itemName} exercises completed this session.`;
    byId("mission-description").hidden = false;
    byId("mission-context").textContent = "Enter a level number to keep practicing, or select Restart to clear your progress.";
    hint.hidden = true;
    copyRequest += 1;
    copyStatus.textContent = "";
    frequency.hidden = true;
    completed = true;
    feedback.textContent = `✓ ${award} ${explanation}${milestone} Continue practicing in the simulated terminal.`;
    input.focus();
  });

  byId("game-jump-form").addEventListener("submit", event => {
    event.preventDefault();
    const value = jumpInput.value.trim();
    const target = Number(value);
    if (!/^\d+$/.test(value) || !Number.isSafeInteger(target) || target < 1 || target > levels.length) {
      jumpError.textContent = `Enter an integer from 1 to ${levels.length}.`;
      return;
    }
    index = target - 1;
    completed = false;
    streak = 0;
    resetEnvironment(index);
    const notice = document.createElement("div");
    notice.className = "terminal-entry terminal-notice";
    notice.textContent = `── Jumped to level ${target}; simulated environment reset ──`;
    appendTranscript(notice);
    render();
    feedback.textContent = `Jumped to level ${target}. The simulated environment was reset; your score is unchanged.`;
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
