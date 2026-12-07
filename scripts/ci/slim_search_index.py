#!/usr/bin/env python3
"""Slim Material's search index after a build.

Two independent rules, both affecting only the generated index:

1. Exclude non-core directories (``download/``, ``blogs/``, ``videos/``,
   ``openapi/``, ``community/``, ``game/``) from search results entirely.
2. Deduplicate mirrored entries. The docs are symlinked into ``tf/`` and
   ``drun/``, so MkDocs Material indexes the same content twice (or three
   times) under different URLs. A ``tf/``/``drun/`` entry is dropped only
   when a main-path entry with the *exact same* ``title`` and ``text``
   exists, which keeps:

- genuinely unique pages under tf/ and drun/ (intro/, quickstart/,
  install/, *-rn/ are real directories, not symlinks);
- landing pages such as tf/index.md and drun/index.md, whose stripped
  path collides with a main path but whose content is different;
- article entries whose page still has a unique section, so Material's
  document map never maps the base URL to a section document.

Only the generated search index files are rewritten. Source Markdown,
navigation configs, HTML pages and sitemaps are never touched, so the
live site structure is unchanged -- search results merely stop listing
excluded directories and duplicate mirror URLs (the canonical main-path
result remains).

Usage:
    python3 scripts/ci/slim_search_index.py public [--dry-run]
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

MIRROR_PREFIXES = ("tf/", "drun/")
INDEX_PATHS = ("search/search_index.json", "en/search/search_index.json")

# Non-core documentation that should not surface in site search. download/
# and openapi/ come from separate repos but CI's merge-external-docs copies
# them into docs/{zh,en}/docs/ before build, so they do land in this site's
# index in production. All six are kept as pages and only hidden from
# search results; source Markdown, navigation and HTML are never touched.
EXCLUDED_PREFIXES = (
    "download/",
    "blogs/",
    "videos/",
    "openapi/",
    "community/",
    "game/",
)


def is_excluded(doc: dict) -> bool:
    """True for docs under a prefix hidden from search results."""
    return doc["location"].startswith(EXCLUDED_PREFIXES)


def is_mirror_duplicate(doc: dict, main: dict[str, dict]) -> bool:
    """True only for a tf/drun entry with an exact main-path twin."""
    location = doc["location"]
    for prefix in MIRROR_PREFIXES:
        if location.startswith(prefix):
            twin = main.get(location[len(prefix):])
            if twin and twin["text"] == doc["text"] and twin["title"] == doc["title"]:
                return True
    return False


def slim_one(path: Path, dry_run: bool) -> tuple[int, int]:
    raw = path.read_bytes()
    data = json.loads(raw)
    if not isinstance(data, dict) or "docs" not in data or "config" not in data:
        raise ValueError(f"{path}: unexpected search index structure")

    docs = data["docs"]
    main = {doc["location"]: doc for doc in docs}
    keep = [not is_excluded(doc) and not is_mirror_duplicate(doc, main)
            for doc in docs]

    # Material's document map keys each base URL by the first document
    # seen for it. If an article is dropped while a section of the same
    # mirror page survives (unique content), that section would become
    # the base document and anchored lookups would break. Keep such
    # article entries so the document map always starts with a real one.
    surviving_mirror_bases = {
        doc["location"].split("#", 1)[0]
        for doc, retained in zip(docs, keep)
        if retained and "#" in doc["location"]
        and doc["location"].startswith(MIRROR_PREFIXES)
    }
    for i, doc in enumerate(docs):
        if (not keep[i] and "#" not in doc["location"]
                and doc["location"] in surviving_mirror_bases):
            keep[i] = True

    kept = [doc for doc, retained in zip(docs, keep) if retained]
    dropped = len(docs) - len(kept)
    excluded = sum(1 for doc in docs if is_excluded(doc))

    unique_mirrors = 0
    for doc in docs:
        location = doc["location"]
        if location.startswith(MIRROR_PREFIXES):
            prefix = next(p for p in MIRROR_PREFIXES if location.startswith(p))
            twin = main.get(location[len(prefix):])
            if twin is None or (twin["text"], twin["title"]) != (doc["text"], doc["title"]):
                unique_mirrors += 1

    slimmed = dict(data, docs=kept)
    # Match Material's own serialization byte-for-byte: ensure_ascii=True
    # with compact separators (no trailing newline).
    out = json.dumps(slimmed, ensure_ascii=True, separators=(",", ":")).encode()

    print(f"{path}: {len(docs):,} -> {len(kept):,} docs "
          f"(-{dropped:,}: excluded {excluded:,} + mirror dupes {dropped - excluded:,}), "
          f"{len(raw) / 1048576:.1f} -> {len(out) / 1048576:.1f} MB, "
          f"kept unique tf/drun entries: {unique_mirrors:,}"
          + (" [dry-run]" if dry_run else ""))

    if not dry_run and dropped:
        path.write_bytes(out)
    return dropped, len(kept)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("build_dir", nargs="?", default="public",
                        help="site build directory (default: public)")
    parser.add_argument("--dry-run", action="store_true",
                        help="report what would be removed without writing")
    args = parser.parse_args()

    root = Path(args.build_dir)
    found = 0
    for rel in INDEX_PATHS:
        path = root / rel
        if not path.exists():
            print(f"{path}: not found, skipped")
            continue
        found += 1
        slim_one(path, args.dry_run)
    if not found:
        raise SystemExit(f"ERROR: no search index found under {root}")


if __name__ == "__main__":
    main()
