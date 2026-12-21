# Campus ERP — Agent & Software Factory Guide

This repository hosts the **Campus ERP Staff Desktop** web application and its **Docker + Kubernetes** delivery pipeline.

## Repository layout

- `web/` — Vite 8 + React 19 + TypeScript SPA (`npm ci`, `npm run lint`, `npm run build`).
  - `web/Dockerfile` — Multi-stage build (`node:22-alpine` -> `nginxinc/nginx-unprivileged:1.27-alpine`, UID `101`, port `8080`).
  - `web/nginx.conf` — SPA fallback (`try_files $uri $uri/ /index.html`), `/healthz`, `/readyz`, immutable `/assets/` cache, security headers.
- `k8s/` — Kustomize manifests:
  - `k8s/base/` — `Deployment` (`campus-erp-web`), `Service`, `Ingress`, `PodDisruptionBudget`.
  - `k8s/overlays/staging/` — `campus-erp-staging` namespace (2 replicas).
  - `k8s/overlays/production/` — `campus-erp` namespace (3 replicas + HPA 3–10 at 70% CPU).
- `.github/workflows/ci.yml` — PR & `main` CI: web lint/typecheck/build, container build + runtime smoke test, Kustomize + `kubeconform` validation.
- `.github/workflows/deploy-k8s.yml` — `main` pushes & manual `workflow_dispatch`: pushes `ghcr.io/lillian-flylodemo/erp-web:sha-<commit>`, deploys to `staging`/`production` when `KUBE_CONFIG` is configured, and posts a Slack pass/fail card via `SLACK_WEBHOOK_URL`.

## Software factory workflow

1. **Branching:** Work on a lowercase `cursor/<descriptive-name>-<suffix>` branch off latest `origin/main`. Never push directly to `main`.
2. **Scoped packaging:** This repo targets **Docker + Kubernetes only**. Do not reintroduce Cloudflare Workers or other hosting adapters unless explicitly requested.
3. **Preview sign-off (`campus-erp`):**
   - The internal UX preview lives at `https://campus-erp.apps.grok.bot` (built from `web/`).
   - After committing and pushing requested UI changes to `web/`, republish the live preview app so reviewers can verify the UI before merging.
   - Do not add custom login screens or password gates — Grok Build handles viewer sign-in.
4. **PR hygiene:**
   - Fill out `.github/PULL_REQUEST_TEMPLATE.md`.
   - Never rely on or expose `KUBE_CONFIG` or `SLACK_WEBHOOK_URL` in PR workflows (`ci.yml` must remain secret-free).
   - Own the PR until all CI checks, Bugbot, and security review checks pass and review threads are resolved.
5. **Deploy & verify:**
   - Merging to `main` triggers `.github/workflows/deploy-k8s.yml` (`staging` by default; `production` via manual `workflow_dispatch` with optional `image_tag` promotion).
   - Every deploy run sends a Slack pass/fail card via `notify-slack`.

## Required local verification before opening/updating a PR

Run the checks relevant to your changes:

```bash
# 1. Frontend lint, TypeScript check, and production bundle (whenever web/ changes)
cd web && npm ci && npm run lint && npm run build

# 2. Container build + read-only non-root smoke test (whenever web/Dockerfile or web/nginx.conf changes)
docker build -t campus-erp-web:local ./web
docker run --rm -d --name erp-smoke --read-only --tmpfs /tmp --tmpfs /var/cache/nginx --user 101:101 -p 8080:8080 campus-erp-web:local
for _ in $(seq 1 20); do
  if curl -fsS http://127.0.0.1:8080/healthz >/dev/null 2>&1; then
    break
  fi
  sleep 0.5
done
curl -fsS http://127.0.0.1:8080/healthz
curl -fsS http://127.0.0.1:8080/readyz
curl -fsS http://127.0.0.1:8080/ | grep -q '<div id="root">'
docker rm -f erp-smoke

# 3. Kubernetes manifest schema validation (whenever k8s/ changes)
for overlay in staging production; do
  kubectl kustomize "k8s/overlays/${overlay}" | kubeconform -strict -summary -kubernetes-version 1.31.0
done
```

## Non-negotiable invariants

- **Kubernetes container hardening:** Keep `runAsNonRoot: true`, UID/GID `101`, `readOnlyRootFilesystem: true`, `allowPrivilegeEscalation: false`, and `capabilities.drop: [ALL]` in `k8s/base/deployment.yaml`, and preserve `/healthz` + `/readyz` on port `8080`.
- **Idempotent workspace tabs:** Keep tab creation deterministic in `web/src/context/AppContext.tsx` so React StrictMode double-renders do not collide on tab IDs.
- **No secrets in git or PR CI:** Keep `KUBE_CONFIG` scoped to GitHub Environments (`staging`, `production`) and `SLACK_WEBHOOK_URL` in repository Actions secrets.

## Pipeline demo commands (`run hop 1` / `run hop 2`)

Use these exact coordinates whenever the user runs one of the shorthand pipeline commands below:

- **Slack intake channel:** `#lil-erp-feature-request` (`channel_id: C0CU7Q1FQR3`)
- **Slack deploy alerts channel:** `#lil-erp-deploy` (`channel_id: C0CTTGPGRUP`)
- **Slack -> Jira Automation:** `lil-slack-erp-request` (`9a440125-42cd-4b46-b989-f750f1df76db`, `https://cursor.com/automations/9a440125-42cd-4b46-b989-f750f1df76db`)
- **Jira site & project:** `https://flylo-air.atlassian.net` (`cloudId: 17a82e8a-7a2e-44b6-8733-f94b2be18aef`), project `LDT` (`ERP`, board `99`)
- **Jira `LDT` workflow transitions:**
  - `Open` (`Request from Slack` column): status ID `1`, transition ID `"2"`
  - `To Do`: status ID `10215`, transition ID `"11"`
  - `In Progress`: status ID `3`, transition ID `"21"`
  - `In Review`: status ID `10216`, transition ID `"31"`
  - `Done`: status ID `10217`, transition ID `"41"`
- **Jira `@Build` / `Cursor` app user:** `accountId: "712020:1eae70d8-9106-4a98-a8b1-62a8be13c090"`
- **Jira `Jira Delivery Agent` assignee (low-risk):** `accountId: "712020:26b2f4f0-1792-445b-a15d-c0729b828de6"`
- **Jira `Lillian Toh` human assignee (high-risk):** `accountId: "712020:2ded38a0-19f4-45c7-b775-5a0a10be03c1"`

### `run hop 1 new`

1. Query `project = LDT ORDER BY created DESC` (`searchJiraIssuesUsingJql`) to inspect existing tickets so the new request is guaranteed not to duplicate any open or past `LDT` issue.
2. Post a realistic, concise, non-duplicate Campus ERP feature request to `#lil-erp-feature-request` (`C0CU7Q1FQR3`) via `slack_send_message`, referencing `lillian-flylodemo/erp`.
3. Subscribe to `#lil-erp-feature-request` (with a 2-minute fallback timer) so you wake up when `lil-slack-erp-request` finishes and replies in-thread.
4. Verify the newly created `LDT-<N>` issue in Jira and ensure its status is **`To Do`** (status ID `10215`): if it landed in another status (such as `Open`), call `transitionJiraIssue` with transition ID `"11"` (`To Do`).
5. Report the Slack message link, the new Jira key + URL (`https://flylo-air.atlassian.net/browse/LDT-<N>`), and confirm it is in `To Do`.

### `run hop 1 duplicate`

1. Query `project = LDT ORDER BY created DESC` (`searchJiraIssuesUsingJql`) and pick an existing Campus ERP feature request in `LDT` (e.g. `LDT-11` or the latest open Campus ERP ticket).
2. Post a feature request message in `#lil-erp-feature-request` (`C0CU7Q1FQR3`) that intentionally duplicates that existing `LDT` work item.
3. Subscribe to `#lil-erp-feature-request` (with a 2-minute fallback timer) so you wake up when `lil-slack-erp-request` replies in-thread.
4. Verify no new duplicate issue was created in `LDT`. Check the Slack thread reply to confirm the requestor was informed that an existing feature request already exists and pointed to the Jira ticket URL (`https://flylo-air.atlassian.net/browse/<KEY>`) to view its current status; if the automation reply omitted the Jira URL or status, post a concise clarifying reply in that Slack thread pointing the requestor to the existing Jira ticket and its status.
5. Report the Slack permalink, the matched existing Jira key + URL + status, and confirm no duplicate ticket was created.

### `run hop 2`

Autonomous `run hop 2` is strictly for **low-risk PRs**. Any **high-risk PR** requires **human-in-the-loop** approval before execution and before merge.

1. **Select and validate the target Jira work item in `LDT`:**
   - Use the Jira key the user named if given; otherwise select the most recent unstarted Campus ERP ticket in `To Do` or `Open`.
   - **Guardrail (applies to both named and auto-selected tickets):** Confirm the ticket is currently in `To Do` or `Open` AND does not already have an open PR on `lillian-flylodemo/erp`. If a named ticket is already `In Progress`, `In Review`, `Done`, or already has an open PR, **stop and report its current status/PR** rather than moving it backward or opening a duplicate PR.
2. **Pre-execution risk analysis, verdict, label & assignee (mandatory before transitioning or triggering `@Build`):**
   - **Low-risk (autonomous `run hop 2` allowed):** Scoped UI badges/copy/styling updates, isolated frontend tweaks on sample data, documentation/template updates, or non-breaking tests with no impact on security, auth/RBAC, secrets, financial/student-record integrity, or infrastructure.
     - Post a **Risk Analysis & Verdict** comment on the Jira work item (`addOrEditJiraIssueComment`) recording **Risk Level: `Low-risk`**, **Verdict: `Approved for autonomous Hop 2 delivery`**, and brief rationale (scope, affected area, blast radius).
     - Update the Jira work item (`editJiraIssue`): set label `low-risk` (preserving existing non-risk labels and removing `high-risk` if present) and set assignee to **`Jira Delivery Agent`** (`{"id": "712020:26b2f4f0-1792-445b-a15d-c0729b828de6"}`).
   - **High-risk (Human-in-the-Loop REQUIRED):** Anything touching Kubernetes manifests (`k8s/`), container/nginx security config (`web/Dockerfile`, `web/nginx.conf`), CI/CD workflows (`.github/workflows/`), secrets/env configuration, authentication/RBAC/segregation-of-duties logic, financial or student-record posting/compliance workflows, API/data schemas, or production deployments.
     - Post a **Risk Analysis & Verdict** comment on the Jira work item (`addOrEditJiraIssueComment`) recording **Risk Level: `High-risk`**, **Verdict: `Human-in-the-Loop required — awaiting human approval`**, rationale (high-risk areas & blast radius), and a concise implementation + rollback plan.
     - Update the Jira work item (`editJiraIssue`): set label `high-risk` (preserving existing non-risk labels and removing `low-risk` if present) and set assignee to **`Lillian Toh`** (`{"id": "712020:2ded38a0-19f4-45c7-b775-5a0a10be03c1"}`).
     - **STOP before transitioning Jira or triggering `@Build`.** Ask the human for explicit approval to proceed. Once the human explicitly approves execution, continue with steps 3–5 below while keeping the `high-risk` label, `Lillian Toh` as assignee, flagging the PR as **High-Risk (Human-in-the-Loop required)**, and enforcing mandatory human review and merge (`@lillian-flylodemo` via `.github/CODEOWNERS`; never auto-merge).
3. **Transition Jira to `In Progress`:** For low-risk tickets (or high-risk tickets after explicit human approval), transition the work item to **`In Progress`** (`transitionJiraIssue` with transition ID `"21"`) and confirm the transition succeeded.
4. **Trigger `@Build` on Jira:** Post an HTML `@Build` mention comment on the Jira issue (`addOrEditJiraIssueComment`, `contentFormat: "html"`):
   `<p><span data-type="mention" data-user-id="712020:1eae70d8-9106-4a98-a8b1-62a8be13c090">@Build</span> repo=lillian-flylodemo/erp branch=main implement this task and open a PR against main following AGENTS.md.</p>`
5. **Track end-to-end & re-verify PR risk on the actual diff** (use a short timer / subscription rather than blocking shell sleeps):
   - Confirm `@Build` replies on the Jira ticket with the agent and PR link.
   - Inspect the opened GitHub PR's actual changed files (`gh pr view <num> --json files`) and re-run the risk classification against the real diff. If a ticket initially classified as `Low-risk` touched any high-risk path (`k8s/`, `web/Dockerfile`, `web/nginx.conf`, `.github/workflows/`, secrets, auth/RBAC/segregation-of-duties, financial/student-record posting, or API/data schemas), **escalate the ticket and PR to High-Risk (Human-in-the-Loop required)**: post an updated **Risk Analysis & Verdict** comment on Jira listing the high-risk paths, swap label `low-risk` -> `high-risk` and reassign the Jira work item to **`Lillian Toh`** (`{"id": "712020:2ded38a0-19f4-45c7-b775-5a0a10be03c1"}`), and require explicit human review (`@lillian-flylodemo`) before merge.
   - Verify all CI/review checks (`Web lint & build`, `Container build check`, `Validate K8s manifests`, `Cursor Bugbot`, `Cursor Security Agent`).
   - Transition the Jira work item to **`In Review`** (transition ID `"31"`) once the PR is open and checks pass.
   - Report the final risk classification & verdict (`low-risk` assigned to `Jira Delivery Agent`, or `high-risk` assigned to `Lillian Toh` for Human-in-the-Loop review), Jira ticket URL + status (`In Progress` -> `In Review`), GitHub PR URL + CI status, and note that merging the PR triggers `Build & Deploy (Kubernetes)` -> GHCR push -> Slack deploy card in `#lil-erp-deploy` (`C0CTTGPGRUP`) (and transition to **`Done`**, ID `"41"`, after merge if requested).

