# Dashboard Release Notes

This page lists the Release Notes for the Dashboard (Ipavo) to help you understand the evolution path and feature changes of each version.

## 2026-10-31

### v0.15.2

- **Added** Token Factory mode. Setting `global.tokenfactory.enable=true` no longer creates sidebar menus, while the proxy and version registration remain unchanged, and `/ipavo` is still accessible. After enabling this parameter and upgrading in a deployed environment, the existing `<release>-menus` will be deleted.

## 2026-09-30

### v0.15.1

- **Improved** the names of menu, proxy, and version resources in Global Management now follow the Helm release.
- **Improved** added the annotation `argocd.argoproj.io/sync-options: SkipDryRunOnMissingResource=true` to these resources, allowing Argo CD to skip dry-run validation when the Ghippo CRD is not yet ready.
- **Improved** no UI reverse proxy is registered when `ui.enabled` is false.
- **Fixed** the DSN of the built-in MySQL uses `mysql.password`, and the image address uses `mysql.image.repository`.

## 2026-08-31

### v0.15.0

- **Upgraded** the server image to **v0.15.0** and the UI image to **v0.13.0**.
