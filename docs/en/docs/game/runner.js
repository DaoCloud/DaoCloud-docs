(() => {
  const game = document.getElementById("academy-runner");
  if (!game) return;

  const canvas = document.getElementById("runner-canvas");
  const context = canvas.getContext("2d");
  const scoreLabel = document.getElementById("runner-score");
  const soundButton = document.getElementById("runner-sound");
  const soundStatus = document.getElementById("runner-sound-status");
  const words = [
    "baizectl", "CLI", "CRI", "CSI", "DaoCloud", "Docker", "Dynamo", "Git", "Go", "Helm",
    "JSONPath", "jq", "kubectl", "Kustomize", "Linux", "llm-d", "PromQL", "Python", "SGLang", "SQL", "vLLM", "YAML", "Network",
    "CNI", "Container", "Deployment", "etcd", "Gateway", "Ingress", "Istio", "Kubernetes", "Pod", "Service",
    "Agent", "CUDA", "Embedding", "GPU", "Inference", "KV Cache", "LLM", "LoRA", "Model", "Prompt", "RAG", "Token", "Transformer"
  ];
  const colors = [
    "#d32f2f", "#f44336", "#ef6c00", "#ff9800", "#f9a825", "#ffeb3b",
    "#2e7d32", "#66bb6a", "#00838f", "#26c6da", "#1565c0", "#42a5f5",
    "#6a1b9a", "#ab47bc"
  ];
  const width = canvas.width;
  const height = canvas.height;
  const ground = height - 23;
  const bodyTop = ground - 42;
  const bodyWidth = 42;
  let playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let previousTime = null;
  let frame = null;
  let spawnIn = 1;
  let x = width / 2;
  let direction = 1;
  let stride = 0;
  let jumpHeight = 0;
  let jumpVelocity = 0;
  let bodyColor = "#7c83ed";
  let expression = "neutral";
  let score = 0;
  let manualControl = false;
  let idleSince = null;
  const heldKeys = new Set();
  let lastTap = null;
  let boostedKey = null;
  let falling = [];
  let particles = [];
  let rings = [];
  let order = [];
  let audio = null;
  let masterGain = null;
  let soundEnabled = false;
  let lastSound = -Infinity;

  function playSound(caught) {
    if (!soundEnabled || audio.state !== "running" || audio.currentTime - lastSound < .12) return;
    lastSound = audio.currentTime;
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    const now = audio.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(caught ? 660 : 330, now);
    oscillator.frequency.exponentialRampToValueAtTime(caught ? 990 : 220, now + .12);
    volume.gain.setValueAtTime(.0001, now);
    volume.gain.exponentialRampToValueAtTime(.08, now + .015);
    volume.gain.exponentialRampToValueAtTime(.0001, now + .16);
    oscillator.connect(volume);
    volume.connect(masterGain);
    oscillator.onended = () => {
      oscillator.disconnect();
      volume.disconnect();
    };
    oscillator.start(now);
    oscillator.stop(now + .17);
  }

  soundButton.addEventListener("click", async () => {
    if (soundEnabled) {
      soundEnabled = false;
      masterGain.gain.setValueAtTime(0, audio.currentTime);
      soundButton.setAttribute("aria-pressed", "false");
      soundButton.textContent = "Sound: Off";
      return;
    }

    soundButton.disabled = true;
    soundStatus.textContent = "";
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) throw new Error("Web Audio API unavailable");
      if (!audio) {
        const newAudio = new AudioContext();
        const newGain = newAudio.createGain();
        newGain.gain.value = 0;
        newGain.connect(newAudio.destination);
        audio = newAudio;
        masterGain = newGain;
      }
      if (audio.state !== "running") await audio.resume();
      if (audio.state !== "running") throw new Error("Audio context did not start");
      masterGain.gain.setValueAtTime(1, audio.currentTime);
      soundEnabled = true;
      soundButton.setAttribute("aria-pressed", "true");
      soundButton.textContent = "Sound: On";
    } catch (error) {
      console.error("Unable to enable sound", error);
      soundStatus.textContent = "Sound could not be enabled. Check your browser's audio settings.";
    } finally {
      soundButton.disabled = false;
    }
  });

  function shuffleWords() {
    order = words.slice();
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  }

  function textColor(color) {
    const components = [1, 3, 5].map(index => {
      const value = parseInt(color.slice(index, index + 2), 16) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    const luminance = 0.2126 * components[0] + 0.7152 * components[1] + 0.0722 * components[2];
    return luminance > 0.179 ? "#000" : "#fff";
  }

  function addWord(first = false) {
    if (!order.length) shuffleWords();
    const word = order.pop();
    context.font = "600 16px sans-serif";
    const wordWidth = Math.ceil(context.measureText(word).width) + 32;
    const position = first ? width / 2 + 60 : 20 + wordWidth / 2 + Math.random() * (width - wordWidth - 40);
    falling.push({
      word, x: position, y: first ? 12 : -30, width: wordWidth,
      speed: 70 + Math.random() * 25, color: colors[Math.floor(Math.random() * colors.length)],
      phase: Math.random() * Math.PI * 2, rotationSpeed: .8 + Math.random() * 1.2,
      tilt: .12 + Math.random() * .18
    });
  }

  function bounds(item) {
    const angle = Math.sin(item.phase) * item.tilt;
    const sine = Math.abs(Math.sin(angle));
    const cosine = Math.abs(Math.cos(angle));
    return {
      angle,
      bottom: item.y + 14 + (item.width * sine + 28 * cosine) / 2
    };
  }

  function touches(item) {
    const angle = bounds(item).angle;
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    const halfBodyWidth = bodyWidth / 2;
    const top = bodyTop - jumpHeight + Math.sin(stride * 2) * 2;
    const halfBodyHeight = (ground - jumpHeight - top) / 2;
    const dx = item.x - x;
    const dy = item.y + 14 - (top + halfBodyHeight);
    const absCos = Math.abs(cosine);
    const absSin = Math.abs(sine);
    return Math.abs(dx) <= halfBodyWidth + item.width / 2 * absCos + 14 * absSin &&
      Math.abs(dy) <= halfBodyHeight + item.width / 2 * absSin + 14 * absCos &&
      Math.abs(dx * cosine + dy * sine) <= item.width / 2 + halfBodyWidth * absCos + halfBodyHeight * absSin &&
      Math.abs(-dx * sine + dy * cosine) <= 14 + halfBodyWidth * absSin + halfBodyHeight * absCos;
  }

  function burst(cx, cy, color) {
    rings.push({ x: cx, y: cy, age: 0 });
    for (let i = 0; i < 20; i++) {
      const angle = Math.PI * 2 * i / 20;
      const speed = 45 + Math.random() * 100;
      particles.push({
        x: cx, y: cy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 35,
        age: 0, life: .45 + Math.random() * .35, color: i % 2 ? color : "#f4b94f",
        size: 2 + Math.random() * 2
      });
    }
  }

  function update(dt, now) {
    if (jumpVelocity !== 0 || jumpHeight > 0) {
      jumpHeight += jumpVelocity * dt - 450 * dt * dt;
      jumpVelocity -= 900 * dt;
      if (jumpHeight <= 0 && jumpVelocity <= 0) {
        jumpHeight = 0;
        jumpVelocity = 0;
      }
    }
    spawnIn -= dt;
    if (spawnIn <= 0) {
      addWord();
      spawnIn = .85 + Math.random() * .55;
    }

    if (manualControl && idleSince !== null && now - idleSince >= 5000) {
      manualControl = false;
      idleSince = null;
    }
    const target = falling.reduce((best, item) => {
      const bottom = bounds(item).bottom;
      if (bottom > bodyTop) return best;
      const time = (bodyTop - bottom) / item.speed;
      return !best || time < best.time ? { item, time } : best;
    }, null);
    const keyboardDirection = Number(heldKeys.has("ArrowRight")) - Number(heldKeys.has("ArrowLeft"));
    const activeKey = keyboardDirection < 0 ? "ArrowLeft" : "ArrowRight";
    const speed = keyboardDirection && boostedKey === activeKey ? 380 : 190;
    const destination = manualControl ? x + keyboardDirection * speed * dt : target?.item.x;
    if (destination !== undefined) {
      const boundedDestination = Math.max(bodyWidth / 2, Math.min(width - bodyWidth / 2, destination));
      const delta = boundedDestination - x;
      const step = Math.min(Math.abs(delta), speed * dt);
      if (step > .01) {
        direction = Math.sign(delta);
        x += direction * step;
        stride += step / 13;
      }
    }

    falling = falling.filter(item => {
      item.y += item.speed * dt;
      item.phase += item.rotationSpeed * dt;
      if (touches(item)) {
        scoreLabel.textContent = String(++score);
        playSound(true);
        bodyColor = item.color;
        expression = "happy";
        burst(Math.max(x - bodyWidth / 2, Math.min(item.x, x + bodyWidth / 2)),
          Math.max(bodyTop - jumpHeight, Math.min(item.y + 14, ground - jumpHeight)), item.color);
        return false;
      }
      if (item.y >= ground) {
        expression = "sad";
        playSound(false);
        return false;
      }
      return true;
    });

    particles = particles.filter(particle => {
      particle.age += dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vy += 180 * dt;
      return particle.age < particle.life;
    });
    rings = rings.filter(ring => { ring.age += dt; return ring.age < .6; });
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    const sky = context.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#a9ddff");
    sky.addColorStop(.58, "#e6edff");
    sky.addColorStop(1, "#fff0df");
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);

    context.fillStyle = "rgba(255, 219, 135, .2)";
    context.beginPath();
    context.arc(790, 72, 48, 0, Math.PI * 2);
    context.fill();
    const sun = context.createLinearGradient(760, 40, 820, 104);
    sun.addColorStop(0, "#fff4b8");
    sun.addColorStop(1, "#ffbd83");
    context.fillStyle = sun;
    context.beginPath();
    context.arc(790, 72, 30, 0, Math.PI * 2);
    context.fill();

    [[135, 75, .9], [390, 118, .58], [900, 104, .78]].forEach(([cx, cy, scale]) => {
      context.fillStyle = "rgba(255, 255, 255, .62)";
      context.beginPath();
      context.ellipse(cx, cy, 31 * scale, 10 * scale, 0, 0, Math.PI * 2);
      context.ellipse(cx - 16 * scale, cy - 5 * scale, 14 * scale, 13 * scale, 0, 0, Math.PI * 2);
      context.ellipse(cx + 2 * scale, cy - 10 * scale, 18 * scale, 17 * scale, 0, 0, Math.PI * 2);
      context.ellipse(cx + 20 * scale, cy - 3 * scale, 14 * scale, 12 * scale, 0, 0, Math.PI * 2);
      context.fill();
    });

    context.fillStyle = "rgba(125, 157, 213, .24)";
    context.beginPath();
    context.moveTo(0, 207);
    context.bezierCurveTo(130, 168, 208, 222, 348, 198);
    context.bezierCurveTo(477, 176, 550, 216, 686, 196);
    context.bezierCurveTo(806, 178, 886, 218, width, 195);
    context.lineTo(width, ground);
    context.lineTo(0, ground);
    context.closePath();
    context.fill();

    context.fillStyle = "rgba(117, 190, 170, .3)";
    context.beginPath();
    context.moveTo(0, 222);
    context.bezierCurveTo(150, 195, 260, 231, 405, 214);
    context.bezierCurveTo(570, 196, 675, 231, 818, 211);
    context.bezierCurveTo(882, 203, 920, 212, width, 207);
    context.lineTo(width, ground);
    context.lineTo(0, ground);
    context.closePath();
    context.fill();

    const groundFill = context.createLinearGradient(0, ground, 0, height);
    groundFill.addColorStop(0, "#c8edcf");
    groundFill.addColorStop(1, "#d5e8fb");
    context.fillStyle = groundFill;
    context.fillRect(0, ground, width, height - ground);
    context.fillStyle = "#83c99a";
    context.fillRect(0, ground, width, 3);
    context.fillStyle = "rgba(72, 160, 112, .48)";
    for (let i = 0; i < 16; i++) {
      context.beginPath();
      context.arc(18 + i * 63, ground + 11 + (i % 3) * 2, 1.5, 0, Math.PI * 2);
      context.fill();
    }

    falling.forEach(item => {
      context.save();
      context.translate(item.x, item.y + 14);
      context.rotate(bounds(item).angle);
      context.fillStyle = item.color;
      context.beginPath();
      context.roundRect(-item.width / 2, -14, item.width, 28, 14);
      context.fill();
      context.fillStyle = textColor(item.color);
      context.font = "600 16px sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(item.word, 0, 0);
      context.restore();
    });

    const bob = Math.sin(stride * 2) * 2 - jumpHeight;
    context.fillStyle = "rgba(71, 92, 152, .14)";
    context.beginPath();
    context.ellipse(x, ground + 3, 25, 4, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#4653a9";
    context.lineWidth = 5;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(x - 9, ground - 7 - jumpHeight);
    context.lineTo(x - 13 + Math.sin(stride) * 7, ground - jumpHeight);
    context.moveTo(x + 9, ground - 7 - jumpHeight);
    context.lineTo(x + 13 - Math.sin(stride) * 7, ground - jumpHeight);
    context.stroke();
    context.fillStyle = bodyColor;
    context.beginPath();
    context.roundRect(x - bodyWidth / 2, bodyTop + bob, bodyWidth, 35, 12);
    context.fill();
    context.fillStyle = "#fff";
    context.beginPath();
    context.arc(x - 7 + direction * 2, bodyTop + 15 + bob, 3, 0, Math.PI * 2);
    context.moveTo(x + 10 + direction * 2, bodyTop + 15 + bob);
    context.arc(x + 7 + direction * 2, bodyTop + 15 + bob, 3, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#fff";
    context.lineWidth = 2;
    context.beginPath();
    if (expression === "happy") {
      context.arc(x + direction * 2, bodyTop + 19 + bob, 5, .2, Math.PI - .2);
    } else if (expression === "sad") {
      context.arc(x + direction * 2, bodyTop + 27 + bob, 5, Math.PI + .2, 2 * Math.PI - .2);
    } else {
      context.moveTo(x - 4 + direction * 2, bodyTop + 24 + bob);
      context.lineTo(x + 4 + direction * 2, bodyTop + 24 + bob);
    }
    context.stroke();

    rings.forEach(ring => {
      context.strokeStyle = `rgba(255, 190, 75, ${1 - ring.age / .6})`;
      context.lineWidth = 2;
      context.beginPath();
      context.arc(ring.x, ring.y, 8 + ring.age * 70, 0, Math.PI * 2);
      context.stroke();
    });
    particles.forEach(particle => {
      context.globalAlpha = 1 - particle.age / particle.life;
      context.fillStyle = particle.color;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;
  }

  function tick(time) {
    if (!playing || document.hidden) return;
    if (previousTime === null) previousTime = time;
    const dt = Math.min((time - previousTime) / 1000, .05);
    previousTime = time;
    update(dt, time);
    draw();
    frame = requestAnimationFrame(tick);
  }

  function updatePlayback() {
    canvas.title = "Use the arrow keys to move, double-press to accelerate; press Space to jump.";
    previousTime = null;
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    draw();
    if (playing && !document.hidden) frame = requestAnimationFrame(tick);
  }

  document.addEventListener("keydown", event => {
    const isSpace = event.key === " ";
    if ((event.key !== "ArrowLeft" && event.key !== "ArrowRight" && !isSpace) ||
        event.altKey || event.ctrlKey || event.metaKey || event.isComposing ||
        event.target.closest?.("input, textarea, select, button, a, [contenteditable]:not([contenteditable='false'])")) return;
    event.preventDefault();
    if (event.repeat || heldKeys.has(event.key)) return;
    manualControl = true;
    idleSince = null;
    heldKeys.add(event.key);
    if (isSpace) {
      if (jumpHeight === 0 && jumpVelocity === 0) jumpVelocity = 330;
      if (!playing) {
        playing = true;
        updatePlayback();
      }
      return;
    }
    const now = performance.now();
    boostedKey = lastTap && lastTap.key === event.key && now - lastTap.time <= 350 ? event.key : null;
    lastTap = boostedKey ? null : { key: event.key, time: now };
    if (!playing) {
      playing = true;
      updatePlayback();
    }
  });
  document.addEventListener("keyup", event => {
    if (heldKeys.delete(event.key) && heldKeys.size === 0) idleSince = performance.now();
    if (boostedKey === event.key) boostedKey = null;
  });
  function clearKeys() {
    if (heldKeys.size) idleSince = performance.now();
    heldKeys.clear();
    lastTap = null;
    boostedKey = null;
  }
  window.addEventListener("blur", clearKeys);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearKeys();
    updatePlayback();
  });
  addWord(true);
  updatePlayback();
})();
