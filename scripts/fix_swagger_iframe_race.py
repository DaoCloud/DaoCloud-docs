"""Fix the first-load race of mkdocs-swagger-ui-tag iframes.

`mkdocs-swagger-ui-tag` appends its parent-side helpers inside
`document$.subscribe(...)`, which fires only at DOMContentLoaded. The Swagger
iframe starts loading while the parser is still in the article, so its
`ResizeObserver` can call `parent.update_swagger_ui_iframe_height` before that
function exists, and `window.onload` can read `parent.__init_is_dark_mode`
before it is set. The result is an iframe stuck at the browser default 150px
with white Swagger UI inside a dark page.

This hook runs after every plugin (hooks are appended to the plugin collection),
so it sees the final HTML. It injects a tiny synchronous bootstrap immediately
before the first Swagger iframe. The plugin's own subscription later redefines
the same helpers, which is harmless.

Register it in mkdocs.yaml:

    hooks:
      - scripts/fix_swagger_iframe_race.py
"""

import json
import re

IFRAME_RE = re.compile(
    r'<iframe\b[^>]*\bclass\s*=\s*["\']?swagger-ui-iframe["\']?[^>]*>', re.I
)

BOOTSTRAP = """<script data-swagger-iframe-bootstrap>
(function () {
  var darkName = __DARK_SCHEME__;
  if (typeof window.update_swagger_ui_iframe_height !== "function") {
    window.update_swagger_ui_iframe_height = function (id) {
      var frame = document.getElementById(id);
      if (!frame) return;
      var doc = frame.contentDocument;
      if (!doc || !doc.body) return;
      var height = (doc.body.scrollHeight + 80) + "px";
      frame.height = height;
      frame.style.height = height;
    };
  }
  function swaggerIsDark() {
    var body = document.body;
    var scheme = body.getAttribute("data-md-color-scheme");
    var media = body.getAttribute("data-md-color-media");
    // Trust the parent's rendered scheme. Material versions differ in how
    // automatic mode resolves, and may update this attribute after parsing.
    if (scheme) return scheme === darkName;
    if (media === "(prefers-color-scheme: dark)") return true;
    if (media === "(prefers-color-scheme: light)") return false;
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  function syncSwaggerTheme() {
    var dark = swaggerIsDark();
    window.__init_is_dark_mode = dark;
    // mkdocs-swagger-ui-tag 0.6.1 reads the legacy `parent.scheme` variable.
    window.scheme = dark ? darkName : "default";
    var frames = document.getElementsByClassName("swagger-ui-iframe");
    for (var i = 0; i < frames.length; i++) {
      var view = frames[i].contentWindow;
      if (!view) continue;
      if (dark && typeof view.enable_dark_mode === "function") view.enable_dark_mode();
      if (!dark && typeof view.disable_dark_mode === "function") view.disable_dark_mode();
    }
  }
  syncSwaggerTheme();
  // Catch palette resolution that happens after this bootstrap runs.
  if (typeof MutationObserver === "function") {
    if (window.__swaggerIframeThemeObserver) {
      window.__swaggerIframeThemeObserver.disconnect();
    }
    window.__swaggerIframeThemeObserver = new MutationObserver(syncSwaggerTheme);
    window.__swaggerIframeThemeObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-md-color-scheme"]
    });
  }
})();
</script>"""


def on_post_page(output: str, *, page, config) -> str:
    """Inject early iframe helpers into pages rendered by swagger-ui-tag."""
    if "data-swagger-iframe-bootstrap" in output or "swagger-ui-iframe" not in output:
        return output

    match = IFRAME_RE.search(output)
    if match is None:
        return output

    dark_name = "slate"
    try:
        plugin = config["plugins"]["swagger-ui-tag"]
        dark_name = plugin.config.get("dark_scheme_name", dark_name)
    except Exception:
        pass

    script = BOOTSTRAP.replace("__DARK_SCHEME__", json.dumps(dark_name), 1)
    return output[: match.start()] + script + output[match.start() :]
