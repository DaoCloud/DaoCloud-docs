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
  var autoPalette = __AUTO_PALETTE__;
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
    if (scheme === darkName || media === "(prefers-color-scheme: dark)") return true;
    if (media === "(prefers-color-scheme: light)") return false;

    // Material's automatic palette also starts as `default` before it resolves
    // the OS preference. Only that unresolved initial state may fall through.
    var automaticInitial = autoPalette && scheme === "default" && !media;
    if (scheme && !automaticInitial) return false;

    try {
      var palette = window.__md_get && window.__md_get("__palette");
      if (palette && palette.color && palette.color.scheme &&
          palette.color.media !== "(prefers-color-scheme)") {
        return palette.color.scheme === darkName;
      }
    } catch (e) {}
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  if (typeof window.__init_is_dark_mode === "undefined") {
    window.__init_is_dark_mode = swaggerIsDark();
  }
  // mkdocs-swagger-ui-tag 0.6.1 reads the legacy `parent.scheme` variable.
  if (typeof window.scheme === "undefined") {
    window.scheme = window.__init_is_dark_mode ? darkName : "default";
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

    palette = config["theme"].get("palette", [])
    if isinstance(palette, dict):
        palette = list(palette.values())
    auto_palette = bool(
        palette
        and isinstance(palette[0], dict)
        and palette[0].get("media") == "(prefers-color-scheme)"
    )

    script = BOOTSTRAP.replace("__DARK_SCHEME__", json.dumps(dark_name), 1)
    script = script.replace("__AUTO_PALETTE__", json.dumps(auto_palette), 1)
    return output[: match.start()] + script + output[match.start() :]
