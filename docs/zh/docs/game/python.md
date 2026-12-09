---
hide:
  - toc
---

# Python 语言练习场

<link rel="stylesheet" href="../game.css">

<div id="kubectl-game" class="kubectl-game">
  <div class="game-header">
    <div><span class="game-kicker">PYTHON QUEST</span><h2>Python 代码探索任务</h2><p>通过单行代码练习 Python 的基础语法。</p></div>
    <div class="game-stats"><div class="game-progress-label" id="game-progress-label"></div><div class="game-score" id="game-score"></div><div class="game-streak" id="game-streak"></div></div>
  </div>
  <div class="game-progress" role="progressbar" aria-label="当前关卡位置" aria-valuemin="0" aria-valuemax="50" aria-valuenow="0" id="game-progress"><span id="game-progress-fill"></span></div>
  <form id="game-jump-form" class="game-jump" novalidate>
    <label for="game-jump-input">从第几关开始</label>
    <input id="game-jump-input" type="number" min="1" max="50" step="1" inputmode="numeric" value="1" aria-describedby="game-jump-error">
    <button type="submit">Go</button><span id="game-jump-error" role="status" aria-live="polite"></span>
  </form>
  <div class="game-grid">
    <section class="game-mission" aria-labelledby="mission-title">
      <span class="game-tag" id="mission-tag"></span><h3 id="mission-title"></h3>
      <div class="game-hint" id="game-hint">
        <code id="game-command"></code>
        <button type="button" class="game-copy" id="game-copy" aria-label="复制代码" title="复制代码"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2M16 1H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg></button>
        <span class="game-copy-status" id="game-copy-status" role="status" aria-live="polite"></span>
      </div>
      <p id="mission-description" hidden></p><p class="game-context" id="mission-context"></p><div class="game-frequency" id="game-frequency"></div>
    </section>
    <section class="game-terminal" aria-label="模拟 Python 代码练习">
      <div class="terminal-top"><span aria-hidden="true">● ● ●</span> &nbsp; sandbox / python</div>
      <div class="terminal-body">
        <p class="terminal-caption">输入单行代码，按 Enter 查看模拟结果。</p>
        <div id="game-transcript" class="game-transcript" role="log" tabindex="0" aria-label="模拟代码记录" aria-live="polite" aria-relevant="additions"></div>
        <form id="game-form"><label for="game-input">你的代码</label><div class="terminal-input"><span aria-hidden="true">&gt;</span><textarea id="game-input" rows="1" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="print(...)" required></textarea></div></form>
        <div id="game-feedback" class="game-feedback" role="status" aria-live="polite"></div>
      </div>
    </section>
  </div>
  <div class="game-footer"><span>独立模拟示例 · 不运行真实代码</span><button type="button" class="game-reset" id="game-reset">重新开始</button></div>
</div>

<noscript>请启用 JavaScript 后使用练习场。</noscript>
<script src="../game-engine.js" defer></script>
<script src="../python.js" defer></script>

**完整代码示例**

以下示例供阅读和复制，不能在上方模拟终端中运行。每个示例都是独立的 Python 3 程序，可保存为 `example.py` 后使用 `python3 example.py` 运行。

**斐波那契数列：循环和函数**

```python
def fibonacci(n):
    result = []
    a, b = 0, 1
    for _ in range(n):
        result.append(a)
        a, b = b, a + b
    return result


if __name__ == "__main__":
    print(fibonacci(7))
```

输出：`[0, 1, 1, 2, 3, 5, 8]`

**词频统计：字典和循环**

```python
def count_words(text):
    counts = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts


if __name__ == "__main__":
    counts = count_words("Go Python go")
    for word in sorted(counts):
        print(f"{word}: {counts[word]}")
```

输出：`go: 2`，`python: 1`（各占一行）。

**解析 JSON：异常处理**

```python
import json


def main():
    data = '{"name":"web","port":8080}'
    try:
        service = json.loads(data)
        print(f'{service["name"]}: {service["port"]}')
    except (json.JSONDecodeError, KeyError) as error:
        print(f"解析失败: {error}")


if __name__ == "__main__":
    main()
```

输出：`web: 8080`

应用工作台[流水线节点](../amamba/user-guide/pipeline/config/agent.md)提供 [Python](https://www.python.org/) 环境。
