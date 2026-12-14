# Commander Update Proposal — Davor Mulalić Personal Web Page
Date: 2026-12-14
Project: personal-web-page (https://github.com/mulalicd/personal-web-page)
Sprints completed: 01–04 (closed 2026-09-26, KRAJ v1.6) + maintenance releases
2026-11-20 → 2026-12-14 (self-healing chatbot, alerting, Operator positioning v4,
Poster cards, /work-with-me, security audit)
Commander version in use: v1.10.1
Proposed new version: **v1.11.0** (no new rules; two severity changes; one DL;
learned-from additions; one automation candidate)

**Status: APPROVED ("odobri", 2026-12-14) and EXECUTED** — Commander commit
`a79ace7`, tag `v1.11.0`, AUDIT-014, CI drift check green. The automation
candidate was not part of the approval. This project is pinned to v1.11.0. The previous proposal (v1.6, executed)
is in git history, commit `00b271b`.

Evidence base: `corrections/MAINTENANCE_LESSONS.md` (entries 2026-11-20 →
2026-12-14), `DECISION_LOG.md` (PDL-001..005), `sprints/OPERATOR_POSITIONING_V4.md`,
`sprints/POSTER_CARDS.md`, `sprints/WORK_WITH_ME.md`; Commander main @ v1.10.1
(`CONSTITUTION.md`, `ENGINEERING_RULES.md`, `ACA_COMMUNICATION_PROTOCOL.md`,
`DONE_CHECKLIST.md`, `ARCHITECTURE_PATTERNS.md`, `DECISION_LOG.md` up to DL-035,
`AUDIT_LOG.md` up to AUDIT-013). Already covered by v1.10.1 and NOT repeated:
`curl --fail`, Supabase free-plan pause + keep-alive, alert recipient, refused-key skip.

---

## Step 2 — Analysis

**a) Rules violated more than once**
| Rule | Times | Evidence |
|---|---|---|
| E-12 "Test tooling that lies" + DONE_CHECKLIST "not a hidden preview pane" (🟡, v1.6 — written FROM this project) | 5 in this project (3 before v1.6, 2 after) | S01/S02/S04 (origin of the rule); 2026-12-13 lazy images reported "broken" in the hidden pane (caught by a second method); 2026-12-14 "axe 0, light theme" on the home page measured in the hidden pane and REPORTED to the Director — headless Chrome then found 3 real contrast failures that were already on production. |
| E-15 Performance claims (🟡, v1.6 — written FROM this project) | 2 | S04 prerender rolled back on one noisy local run (origin); 2026-12-14 every /work-with-me Lighthouse figure (home 53→64, page 90, CLS 0.198→0.007) measured on local `vite preview`, batched not interleaved, and reported as results (found by me during this KRAJ review). |
| C-12 Owner File Handling (🔴) | 2 | 2026-12-12 Resend key instructions omitted binding the key to the sending domain ("domain is not verified"); 2026-12-13 "it is on your clipboard" without the command text (Director: "gdje je prva komanda???"). |

**b) Rules that slowed work without value** — none found in this period.
Friction only: the `lessons-guard` Stop hook fired while a background
Lighthouse run was still going (2026-12-14); the entry it forced was useful,
so no change is proposed.

**c) Problems no rule covers** → learned-from additions below (each has one
occurrence, so no new rule numbers are proposed — M-17 keeps the set lean):
one offer rendered in two designs; a referenced attachment that never
arrived (2 occurrences — see C-13 addition); WebGL background destroying
LCP; web-font swap shifting layout; owner's own design ignored in favour of
generated variants; rate limits keyed on a caller-supplied field; missing
security headers on a site with an admin panel.

**d) Project decisions worth promoting** → DL-036 (chatbot model order).

---

## New Rules
- None. (Candidates were folded into existing rules as Learned-From to avoid rule growth.)

## Severity Changes
- **E-15 Performance Claims Require Stable Measurement 🟡→🔴** — violated twice
  in the project it was written from (S04; 2026-12-14). Both times a figure
  from a local build was reported to the Director as a result. Inline it in
  the CLAUDE.md template.
- **"Hidden preview pane" verification clause: E-12 bullet / DONE_CHECKLIST →
  C-13 (🔴) bullet** — 5 violations in one project; a gotcha list is not read
  at the moment of verification. New C-13 bullet: "UI evidence (screenshots,
  axe, animation, image loads) comes only from a renderer that runs everything
  — headless Chrome/CDP that scrolls every section, or real hardware. A
  result from a hidden or background pane is never reported."

## Deprecation Candidates
- None.

## New Decision Log Entries
- **DL-036 — Chatbot model order: lite alias first, discovery fallback** —
  For Gemini chatbots the default order is `gemini-flash-lite-latest` →
  `gemini-flash-latest` → models listed by `GET /v1beta/models` (newest stable
  Flash, previews skipped); a key refused with 401/403 is skipped. Rationale:
  live production measurement 2026-11-20 (Server-Timing): lite started in
  0.42–0.99 s, `gemini-flash-latest` failed or exceeded a 20 s header timeout;
  full answers 0.8–3.7 s after the change vs 16–58 s before. Refines DL-005
  (v1.6 revision) default; source PDL-005 amendment.

## Learned-From Additions
- **C-12 Owner File Handling** += (1) for any provider key, name the account
  or team, the permission AND the resource the key is bound to (e.g. the
  sending domain), and how the owner sees that resource is "Verified" before
  creating the key (2026-12-12, Resend); (2) a clipboard hint is never the
  instruction — always print the exact command text next to it (2026-12-13).
- **C-13 Show the Owner Results** += (1) the hidden-pane bullet above;
  (2) when the owner says an attachment was sent and none arrived, say so in
  the first reply and work from your own captures (2026-12-13 reference image;
  2026-12-14 two screenshots).
- **M-7 Single Source of Truth** += the same offer shown in two places (a
  page and its home teaser) is rendered by ONE component with a variant prop;
  a teaser is a smaller version of the same look, not a new design (Director
  catch 2026-12-14: "sasvim drugačiji izgled"; fixed with one shared layout,
  commit 6899151). A move of frozen text between files is proven by a
  byte-level comparison (portfolio data, JSON identical: true, 2026-12-13).
- **M-10 Context Insufficiency** += before generating design alternatives,
  ask whether the owner already has a design or reference; three generated
  background variants were superseded by the owner's own design lab (2026-12-14).
- **E-4 Security** += (1) "uniform response" must never mean "silently do
  nothing" — returning CV requesters got no email for weeks (2026-11-20);
  (2) a rate limit keyed on a caller-supplied field (email) is paired with a
  per-IP cap — otherwise one IP rotating addresses can send unlimited owner
  notifications (security audit 2026-12-14; residual risk accepted by the
  Director for this project); (3) a site with an admin panel ships
  `frame-ancestors`/`X-Frame-Options`, `X-Content-Type-Options`,
  `Referrer-Policy` (same audit; not applied here by Director decision).
- **E-12 Environment Gotchas** += (1) after every `supabase login`, confirm
  the project ref appears in `supabase projects list` — the CLI was logged
  into a different organisation (2026-12-12; the check caught it on
  2026-12-13); (2) "domain not verified" while production mail works →
  compare the provider dashboard records with live DNS before touching DNS
  (stale domain copy in another Resend account, 2026-12-12); (3) CDP
  verification scripts capture `console.error` (`Runtime.consoleAPICalled`)
  and check WebSocket `readyState` before awaiting "open" — a GLSL reserved
  word (`active`) failed silently, a capture script hung (2026-12-13/14).
- **E-15** += known traps: (1) a WebGL/three.js background starts after
  `load` + `document.fonts.ready` + a short delay, never on idle at startup
  (LCP ~1 s → ~9 s, 2026-12-14); (2) a lazily imported route adds a hop before
  its LCP text — import the page eagerly, lazy-load only the heavy part;
  (3) web-font swap shifts layout — metric-matched local fallback `@font-face`
  (`size-adjust` measured per weight in the browser) plus layouts whose row
  count does not depend on text width; (4) pause proof = WebGL draw-call
  count, not rAF count. Items 1–3 were measured on a local build only and
  must be confirmed on production before they become defaults.
- **DONE_CHECKLIST** += (1) axe over EVERY section, fresh page load per theme,
  headless, twice — only failures that repeat are real (2026-12-13 false
  failures after a runtime theme toggle; a regression caught only by
  full-page axe; 2026-12-14 hidden-pane false pass); (2) acceptance greps
  list raster assets that carry text (the OG image still said "Available
  now", 2026-12-13).

## Automation Candidate (E-13) — separate approval
- A reference headless UI-verification script in Commander `automation/`
  (CDP: route × viewport × theme screenshots, axe over all sections,
  console.error capture, "fits one screen" check, WebGL draw-call pause probe),
  generalised from the scripts used on 2026-12-14. Makes the C-13 bullet
  mechanically checkable.

---

## Step 5 — Execution plan (only after "odobri")
1. Commander repo: apply the changes above; `VERSION` and every live stamp →
   1.11.0 (the drift check in `version-tag.yml` must stay green); CLAUDE.md
   template inlines E-15 as 🔴.
2. `COMMANDER_CHANGELOG.md` v1.11.0 entry; `AUDIT_LOG.md` AUDIT-014.
3. Commit `feat: Commander v1.11.0 — personal-web-page end-of-project update`,
   push, tag `v1.11.0`, push the tag; confirm CI green.
4. This project: pin `.commander-version` and CLAUDE.md to v1.11.0
   (local commit; push only with approval).
