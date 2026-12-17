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
  if (typeof window.__init_is_dark_mode === "undefined") {
    var body = document.body;
    var schemeAttr = body.getAttribute("data-md-color-scheme");
    var isMediaPrefersScheme =
      body.getAttribute("data-md-color-media") === "(prefers-color-scheme: dark)";
    if (!isMediaPrefersScheme) {
      window.__init_is_dark_mode = schemeAttr === darkName;
    } else {
      window.__init_is_dark_mode =
        window.getComputedStyle(body).getPropertyValue("color-scheme").trim() === "dark";
    }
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
