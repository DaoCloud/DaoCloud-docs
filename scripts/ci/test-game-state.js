const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

class Element {
  constructor(tagName = "DIV") {
    this.tagName = tagName;
    this.value = "";
    this.textContent = "";
    this.children = [];
    this.listeners = {};
    this.style = { setProperty() {} };
  }
  addEventListener(name, callback) { this.listeners[name] = callback; }
  setAttribute() {}
  append(...children) { this.children.push(...children); }
  replaceChildren() { this.children = []; }
  focus() {}
  get childElementCount() { return this.children.length; }
  get firstElementChild() { return this.children[0]; }
}

function createGame(language, name) {
  const ids = [
    "kubectl-game", "game-form", "game-input", "game-feedback", "game-transcript",
    "game-hint", "game-command", "game-copy-status", "game-frequency",
    "game-jump-input", "game-jump-error", "game-progress-label", "game-score",
    "game-streak", "game-progress", "game-progress-fill", "mission-tag",
    "mission-title", "mission-description", "mission-context", "game-copy",
    "game-jump-form", "game-reset"
  ];
  const elements = Object.fromEntries(ids.map(id => [id, new Element(id === "game-input" ? "TEXTAREA" : "DIV")]));
  const document = {
    getElementById: id => elements[id] || null,
    createElement: tag => new Element(tag.toUpperCase()),
    body: new Element()
  };
  const window = { matchMedia: () => ({ matches: true }), setTimeout };
  const context = vm.createContext({ document, window, navigator: {} });
  const dir = path.join(__dirname, "../../docs", language, "docs/game");
  for (const file of ["game-engine.js", `${name}.js`]) {
    vm.runInContext(fs.readFileSync(path.join(dir, file), "utf8"), context, { filename: file });
  }
  const submit = command => {
    elements["game-input"].value = command;
    elements["game-form"].listeners.submit({ preventDefault() {} });
    const entries = elements["game-transcript"].children;
    return entries[entries.length - 1].children[1].textContent;
  };
  const jump = level => {
    elements["game-jump-input"].value = String(level);
    elements["game-jump-form"].listeners.submit({ preventDefault() {} });
  };
  return { submit, jump, reset: () => elements["game-reset"].listeners.click() };
}

for (const language of ["en", "zh"]) {
  test(`${language}: Linux directory changes only for the current exercise`, () => {
    const game = createGame(language, "linux");
    game.submit("cd /home/demo/projects");
    assert.equal(game.submit("pwd"), "/home/demo");
    assert.equal(game.submit("ls"), "notes.txt  projects");
    game.submit("cd /home/demo/projects");
    assert.equal(game.submit("pwd -P"), "/home/demo/projects");
    assert.equal(game.submit("ls"), "app.log  README.md");
    game.jump(1);
    assert.equal(game.submit("pwd"), "/home/demo");
    game.jump(4);
    assert.equal(game.submit("pwd -P"), "/home/demo/projects");
    game.reset();
    assert.equal(game.submit("pwd"), "/home/demo");
    game.jump(50);
    game.submit("id");
    game.submit("cd /home/demo/projects");
    assert.equal(game.submit("pwd"), "/home/demo/projects");
  });

  test(`${language}: kubectl scaling only changes the current exercise`, () => {
    const game = createGame(language, "kubectl");
    game.submit("kubectl scale deployment web --replicas=3");
    assert.match(game.submit("kubectl get deployments"), /2\/2/);
    game.jump(7);
    game.submit("kubectl scale deployment web --replicas=3");
    assert.match(game.submit("kubectl get deployments"), /3\/3/);
    game.reset();
    assert.match(game.submit("kubectl get deployments"), /2\/2/);
  });
}
