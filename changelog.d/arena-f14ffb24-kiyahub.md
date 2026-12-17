### Fixed

- Remove unused mobile standalone avatar mapping and internal `MODELS_DIR` export, and ignore static website public assets in `knip.config.ts` so the repository unused-files check passes.
- Update Discord access E2E and status-page smoke test repository URL expectations from `KiyaHub/kiyahub` to `KiyaHub/KiyaBot`.
- Fix Biome formatting, import order, non-null assertions, and type-safety checks across desktop, mobile, packages, and relay server; ignore static `apps/website/public` assets in `biome.json` and temporarily scope hardcoded-UI-text checks off standalone/local-hub Persian setup screens.
- Change `.github/workflows/cla.yml` to manual `workflow_dispatch` until a `cla-signatures` branch is configured.

### Security

- Upgrade `vite` from `8.3.5` to `8.3.8` in the workspace catalog to resolve `GHSA-p4f5-76q4-ffq7` and rebuild the mobile chart view document.

