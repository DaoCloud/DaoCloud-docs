---
hide:
  - toc
---

# Go Language Practice

<link rel="stylesheet" href="../game.css">

<div id="kubectl-game" class="kubectl-game">
  <div class="game-header">
    <div><span class="game-kicker">GO QUEST</span><h2>Explore Go code</h2><p>Practice Go fundamentals with single-line code exercises.</p></div>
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
    <section class="game-terminal" aria-label="Simulated Go code practice">
      <div class="terminal-top"><span aria-hidden="true">● ● ●</span> &nbsp; sandbox / go</div>
      <div class="terminal-body">
        <p class="terminal-caption">Enter one line of code and press Enter to see simulated output.</p>
        <div id="game-transcript" class="game-transcript" role="log" tabindex="0" aria-label="Simulated code history" aria-live="polite" aria-relevant="additions"></div>
        <form id="game-form"><label for="game-input">Your code</label><div class="terminal-input"><span aria-hidden="true">&gt;</span><textarea id="game-input" rows="1" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="fmt.Println(...)" required></textarea></div></form>
        <div id="game-feedback" class="game-feedback" role="status" aria-live="polite"></div>
      </div>
    </section>
  </div>
  <div class="game-footer"><span>Independent simulation · code is not executed.</span><button type="button" class="game-reset" id="game-reset">Restart</button></div>
</div>

<noscript>Enable JavaScript to use the practice game.</noscript>
<script src="../game-engine.js" defer></script>
<script src="../go.js" defer></script>

**Complete code examples**

The examples below are for reading and copying; they cannot be run in the simulated terminal above. Each is a standalone Go program that can be saved as `main.go` and run with `go run main.go`.

**Fibonacci sequence: loops and functions**

```go
package main

import "fmt"

func fibonacci(n int) []int {
    result := make([]int, 0, n)
    a, b := 0, 1
    for i := 0; i < n; i++ {
        result = append(result, a)
        a, b = b, a+b
    }
    return result
}

func main() {
    fmt.Println(fibonacci(7))
}
```

Output: `[0 1 1 2 3 5 8]`

**Parse JSON: structs and error handling**

```go
package main

import (
    "encoding/json"
    "fmt"
)

type Service struct {
    Name string `json:"name"`
    Port int    `json:"port"`
}

func main() {
    data := []byte(`{"name":"web","port":8080}`)
    var service Service
    if err := json.Unmarshal(data, &service); err != nil {
        fmt.Println("Parse failed:", err)
        return
    }
    fmt.Printf("%s: %d\n", service.Name, service.Port)
}
```

Output: `web: 8080`

**Goroutines and channels**

```go
package main

import "fmt"

func main() {
    result := make(chan int)
    go func() {
        result <- 6 * 7
    }()
    fmt.Println(<-result)
}
```

Output: `42`

The Workbench [pipeline agent](../amamba/user-guide/pipeline/config/agent.md) provides a [Go](https://go.dev/) build environment.
