(() => {
  const game = document.getElementById("academy-runner");
  if (!game) return;

  const canvas = document.getElementById("runner-canvas");
  const context = canvas.getContext("2d");
  const words = [
    "baizectl", "CLI", "CRI", "CSI", "DaoCloud", "Docker", "Dynamo", "Git", "Go", "Helm",
    "JSONPath", "jq", "kubectl", "Kustomize", "Linux", "llm-d", "PromQL", "Python", "SGLang", "SQL", "vLLM", "YAML", "Network",
    "CNI", "Container", "Deployment", "etcd", "Gateway", "Ingress", "Istio", "Kubernetes", "Pod", "Service",
    "Agent", "CUDA", "Embedding", "GPU", "Inference", "KV Cache", "LLM", "LoRA", "Model", "Prompt", "RAG", "Token", "Transformer"
  ];
  const colors = ["#5876e8", "#d7678b", "#2c9b8c", "#a46bc7", "#d78b40"];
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
  let glow = 0;
  let falling = [];
  let particles = [];
  let rings = [];
  let order = [];

  function shuffleWords() {
    order = words.slice();
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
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
      halfWidth: (item.width * cosine + 28 * sine) / 2,
      bottom: item.y + 14 + (item.width * sine + 28 * cosine) / 2
    };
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
    glow = 1;
  }

  function update(dt) {
    spawnIn -= dt;
    if (spawnIn <= 0) {
      addWord();
      spawnIn = .85 + Math.random() * .55;
    }

    const target = falling.reduce((best, item) => {
      const bottom = bounds(item).bottom;
      if (bottom > bodyTop) return best;
      const time = (bodyTop - bottom) / item.speed;
      return !best || time < best.time ? { item, time } : best;
    }, null);
    if (target) {
      const delta = target.item.x - x;
      const step = Math.min(Math.abs(delta), 190 * dt);
      if (step > .01) {
        direction = Math.sign(delta);
        x += direction * step;
        stride += step / 13;
      }
    }

    falling = falling.filter(item => {
      const previousBottom = bounds(item).bottom;
      item.y += item.speed * dt;
      item.phase += item.rotationSpeed * dt;
      const rotated = bounds(item);
      if (previousBottom <= bodyTop && rotated.bottom >= bodyTop &&
          Math.abs(item.x - x) <= rotated.halfWidth + bodyWidth / 2) {
        burst(Math.max(x - bodyWidth / 2, Math.min(item.x, x + bodyWidth / 2)), bodyTop, item.color);
        return false;
      }
      return item.y < ground;
    });

    particles = particles.filter(particle => {
      particle.age += dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vy += 180 * dt;
      return particle.age < particle.life;
    });
    rings = rings.filter(ring => { ring.age += dt; return ring.age < .6; });
    glow = Math.max(0, glow - dt * 2);
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    const sky = context.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#e8edff");
    sky.addColorStop(1, "#f5faff");
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);

    for (let i = 0; i < 15; i++) {
      context.fillStyle = i % 2 ? "#cbd8f5" : "#dfd4f4";
      context.beginPath();
      context.arc(35 + i * 64, 28 + (i * 43) % 120, 2 + i % 2, 0, Math.PI * 2);
      context.fill();
    }
    context.fillStyle = "#e0eaf7";
    context.fillRect(0, ground, width, height - ground);
    context.fillStyle = "#b8cdea";
    context.fillRect(0, ground, width, 2);

    falling.forEach(item => {
      context.save();
      context.translate(item.x, item.y + 14);
      context.rotate(bounds(item).angle);
      context.fillStyle = item.color;
      context.beginPath();
      context.roundRect(-item.width / 2, -14, item.width, 28, 14);
      context.fill();
      context.fillStyle = "#fff";
      context.font = "600 16px sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(item.word, 0, 0);
      context.restore();
    });

    const bob = Math.sin(stride * 2) * 2;
    context.fillStyle = "rgba(71, 92, 152, .14)";
    context.beginPath();
    context.ellipse(x, ground + 3, 25, 4, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#4653a9";
    context.lineWidth = 5;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(x - 9, ground - 7);
    context.lineTo(x - 13 + Math.sin(stride) * 7, ground);
    context.moveTo(x + 9, ground - 7);
    context.lineTo(x + 13 - Math.sin(stride) * 7, ground);
    context.stroke();
    context.fillStyle = glow > 0 ? "#a3a5ff" : "#7c83ed";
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
    context.arc(x + direction * 2, bodyTop + 19 + bob, 5, .2, Math.PI - .2);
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
    update(dt);
    draw();
    frame = requestAnimationFrame(tick);
  }

  function updatePlayback() {
    canvas.setAttribute("aria-pressed", String(playing));
    canvas.title = playing ? "点击暂停动画" : "点击播放动画";
    previousTime = null;
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    draw();
    if (playing && !document.hidden) frame = requestAnimationFrame(tick);
  }

  function togglePlayback() {
    playing = !playing;
    updatePlayback();
  }

  canvas.addEventListener("click", togglePlayback);
  canvas.addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && !event.repeat) {
      event.preventDefault();
      togglePlayback();
    }
  });
  document.addEventListener("visibilitychange", updatePlayback);
  addWord(true);
  updatePlayback();
})();
