# Commander Upgrade Proposal — personal-web-page v1.8.1 → v1.10.0
Date: 2026-12-12 · Status: **APPROVED and EXECUTED** (Director: "odobri oba", 2026-12-12) — Commander `v1.10.1` (commit ba90cae, AUDIT-013, CI drift check green); project pinned to v1.10.1

Evidence: Commander tag `v1.10.0` (commit 13fcc95), COMMANDER_CHANGELOG v1.9.0 + v1.10.0,
file-by-file comparison of this project's `.claude/` and `.github/workflows/project-guard.yml`
with `automation/` at that tag.

## Part A — this project

| # | Change | Rule | Risk |
|---|---|---|---|
| A1 | Automation (6 hooks, settings, 6 skills, CI guard): already **byte-identical** to v1.10.0 | — | none |
| A2 | `.commander-version`, CLAUDE.md, CONSTITUTION.md, DECISION_LOG.md stamps → 1.10.0 | — | none |
| A3 | CLAUDE.md inlines the 3 new 🔴 rules: E-30, E-31, E-33 (one line each) | template promise | none |
| A4 | `.claude/project-guard.config.json`: two new secret patterns — a Postgres connection string with a password, and a quoted literal password. Verified: no existing file matches | **E-33** | none |
| A5 | Not applicable, recorded: E-26 (Vercel Hobby + *private* repo — this repo is public); E-27, E-28, E-29 (no derived datasets, refunds or credential-shaped fixtures; test keys are plain words); E-30/E-32/E-34/E-36/E-37 (no prompt pipeline, critic, cutting or marketing reach); E-35 (no stand-ins); E-38 (Gemini is not a new provider) | — | — |
| A6 | Practice, no file change: E-31 — speed comparisons of the chatbot are done as interleaved runs on production on two separate days before a model-order change is called a win | **E-31** | none |

## Part B — defects in Commander v1.10.0 itself (Commander repo → v1.10.1)

| # | Defect | Fix |
|---|---|---|
| B1 | Live stamps uneven: AUDIT_LOG and COMMANDER_CHANGELOG footer say 1.9.0; 3 PROMPT_LIBRARY files say 1.8.1 | All live stamps + `VERSION` → 1.10.1 (history untouched) |
| B2 | CLAUDE.md template omits the 3 🔴 rules added in v1.10.0 (E-30, E-31, E-33) | Inline them |
| B3 | COMMANDER_CHANGELOG: heading `## v1.8.1 (2026-11-20)` is duplicated on one line, and the `---` separator between v1.10.0 and v1.9.0 is missing | Repair formatting |
| B4 | Third time in three releases that stamps/template drift (v1.6, v1.8.0, v1.10.0) — the M-22 Step 5 checklist has no mechanical check | Add to `version-tag.yml`: fail when a live stamp ≠ `VERSION` or a 🔴 rule is missing from the template (E-13: checkable rules ship as automation) |
| B5 | Learned-from from this project (2026-11-29 → 12-12): a scheduled check's failure email goes to whoever last edited the workflow, not to the owner — the outage went unnoticed 14 days; a refused key (403) must rotate to the next key, not stop | E-12 + A-5 learned-from |

Execution after "odobri": Part A in this repo (commit, push — no production code changes);
Part B as Commander v1.10.1 (commit, AUDIT-013, CHANGELOG, tag `v1.10.1`), then this project pinned to v1.10.1.
