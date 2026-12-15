---
hide:
  - toc
---

# Python Language Practice

<link rel="stylesheet" href="../game.css">

<div id="kubectl-game" class="kubectl-game">
  <div class="game-header">
    <div><span class="game-kicker">PYTHON QUEST</span><h2>Explore Python code</h2><p>Practice Python fundamentals with single-line code exercises.</p></div>
    <div class="game-stats"><div class="game-progress-label" id="game-progress-label"></div><div class="game-score" id="game-score"></div><div class="game-streak" id="game-streak"></div></div>
  </div>
  <div class="game-progress" role="progressbar" aria-label="Current level" aria-valuemin="0" aria-valuemax="50" aria-valuenow="0" id="game-progress"><span id="game-progress-fill"></span></div>
  <form id="game-jump-form" class="game-jump" novalidate>
    <label for="game-jump-input">Start at level</label>
    <input id="game-jump-input" type="number" min="1" max="50" step="1" inputmode="numeric" value="1" aria-describedby="game-jump-error">
    <button type="submit">Go</button><span id="game-jump-error" role="status" aria-live="polite"></span>
  </form>
  <div class="game-grid">
    <section class="game-mission" aria-labelledby="mission-title">
      <span class="game-tag" id="mission-tag"></span><h3 id="mission-title"></h3>
      <div class="game-hint" id="game-hint">
        <code id="game-command"></code>
        <button type="button" class="game-copy" id="game-copy" aria-label="Copy code" title="Copy code"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2M16 1H4a2 2 0 0 0-2 2v14h2V3h12z"/></svg></button>
        <span class="game-copy-status" id="game-copy-status" role="status" aria-live="polite"></span>
      </div>
      <p id="mission-description" hidden></p><p class="game-context" id="mission-context"></p><div class="game-frequency" id="game-frequency"></div>
    </section>
    <section class="game-terminal" aria-label="Simulated Python code practice">
      <div class="terminal-top"><span aria-hidden="true">● ● ●</span> &nbsp; sandbox / python</div>
      <div class="terminal-body">
        <p class="terminal-caption">Enter one line of code and press Enter to see simulated output.</p>
        <div id="game-transcript" class="game-transcript" role="log" tabindex="0" aria-label="Simulated code history" aria-live="polite" aria-relevant="additions"></div>
        <form id="game-form"><label for="game-input">Your code</label><div class="terminal-input"><span aria-hidden="true">&gt;</span><textarea id="game-input" rows="1" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="print(...)" required></textarea></div></form>
        <div id="game-feedback" class="game-feedback" role="status" aria-live="polite"></div>
      </div>
    </section>
  </div>
  <div class="game-footer"><span>Independent simulation · code is not executed.</span><button type="button" class="game-reset" id="game-reset">Restart</button></div>
</div>

<noscript>Enable JavaScript to use the practice game.</noscript>
<script src="../game-engine.js" defer></script>
<script src="../python.js" defer></script>

**Complete code examples**

The examples below are for reading and copying; they cannot be run in the simulated terminal above. Each is a standalone Python 3 program that can be saved as `example.py` and run with `python3 example.py`.

**Fibonacci sequence: loops and functions**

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

Output: `[0, 1, 1, 2, 3, 5, 8]`

**Word frequency: dictionaries and loops**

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

Output: `go: 2` and `python: 1`, each on its own line.

**Parse JSON: exception handling**

```python
import json


def main():
    data = '{"name":"web","port":8080}'
    try:
        service = json.loads(data)
        print(f'{service["name"]}: {service["port"]}')
    except (json.JSONDecodeError, KeyError) as error:
        print(f"Parse failed: {error}")


if __name__ == "__main__":
    main()
```

Output: `web: 8080`

The Workbench [pipeline agent](../amamba/user-guide/pipeline/config/agent.md) provides a [Python](https://www.python.org/) environment.
