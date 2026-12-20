## Summary

- What changed and why:

## Preview / UX sign-off

- [ ] N/A (non-UI change)
- [ ] Republished internal preview (`https://campus-erp.apps.grok.bot`) after pushing `web/` changes

## Verification

- [ ] `cd web && npm run lint && npm run build`
- [ ] Container build & `/healthz` + `/readyz` + SPA fallback smoke test (CI or local)
- [ ] Kustomize overlays (`staging` & `production`) validated with `kubeconform`

## Deployment & rollback notes

- **Target environments:** `staging` (auto on merge to `main`), `production` (manual `workflow_dispatch`)
- **Config / secrets changes:** None
- **Rollback:** Promote previous GHCR `sha-<commit>` tag via `Build & Deploy (Kubernetes)` -> `workflow_dispatch` (`image_tag`) or `kubectl rollout undo deployment/campus-erp-web`
