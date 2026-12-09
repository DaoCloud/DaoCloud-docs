/**
 * visitor.js — footer 访问计数器（中英两份 theme 共用同一份内容）。
 * navigation.instant 下 head/defer 脚本只在首次加载执行一次，因此挂在
 * Material 暴露的 document$ 上：初始加载与每次 instant 翻页都会触发
 * track()，保证每个页面都被计数；旧环境（无 document$）回落 load 事件。
 * 失败全部静默：计数器不工作不影响页面任何功能。
 */
(function () {
  'use strict';

  var ENDPOINT = 'https://docs-counter.daocloud.workers.dev';

  function fmt(n) {
    try { return Number(n).toLocaleString(); } catch (e) { return String(n); }
  }

  function render(pv, uv) {
    // 每次都按当前 DOM 实时取元素（instant 翻页后 footer 不被整体替换，但求稳）
    var pvEl = document.getElementById('visit-pv');
    var uvEl = document.getElementById('visit-uv');
    if (!pvEl || !uvEl) return;
    pvEl.textContent = fmt(pv);
    uvEl.textContent = fmt(uv);
  }

  var cid = null;
  try {
    cid = localStorage.getItem('vcid');
    if (!cid) {
      cid = (crypto.randomUUID && crypto.randomUUID()) ||
            'v-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
      localStorage.setItem('vcid', cid);
    }
  } catch (e) {
    cid = 'v-anon-' + Math.random().toString(36).slice(2, 14);   // 隐私模式：不落盘，当一次性访客
  }

  var epoch = 0;   // 每次翻页/track() 递增，用于丢弃过期的迟到响应

  function track() {
    epoch++;
    var my = epoch;        // 本次请求所属轮次
    var liveDone = false;  // 实时响应已渲染后，快照不再覆盖

    // 兜底：构建时部署的快照（由 Actions 每 6h 更新 repo 里的 docs/{zh,en}/docs/stats.json）
    fetch('/stats.json', {cache: 'no-store'})
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && my === epoch && !liveDone) render(d.pv, d.uv); })
      .catch(function () {});

    // 实时：发 beacon 并用返回的最新累计值覆盖兜底数字
    fetch(ENDPOINT + '/hit', {
      method: 'POST',
      keepalive: true,
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({c: cid, p: location.pathname}),
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (d && typeof d.pv === 'number' && my === epoch) {
          liveDone = true;
          render(d.pv, d.uv);
        }
      })
      .catch(function () {});
  }

  if (window.document$ && typeof window.document$.subscribe === 'function') {
    window.document$.subscribe(track);
  } else if (document.readyState === 'loading') {
    window.addEventListener('load', track);
  } else {
    track();
  }
})();
