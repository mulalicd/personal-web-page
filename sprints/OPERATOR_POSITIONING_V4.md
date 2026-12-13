# Operator positioning v4 — Stage 1 (mandate v4.2, 13 Dec 2026)
Status: **Stage 1 LIVE 2026-12-13** (Director: "odobravam"; commit 71fd907 fast-forwarded to main; Vercel success; production verified). Supabase functions send-contact-email + chat-assistant deployed by the Director the same day and verified live.
Stage 2 (prerender) postponed (K6).
Director decisions K1–K6, Q1–Q6: `CONSTITUTION.md` P-3 (2026-12-13).

## Changes (old → new)

| Where | Old | New |
|---|---|---|
| Hero badge (`profile.ts` availability) | Available now for CEO / COO / Chief AI mandates | Selective advisory engagements · alongside my role as CEO of IDSS |
| Hero subtitle (`roleLine`) | C-Level AI Leader • CEO & Managing Director | C-Level Leader across 10 industries · Practical AI with measurable results · 25+ years in general management |
| Hero intro | "Expert in AI strategy, digital transformation…" | Mandate §6.1 paragraph (10 industries, 35+ live web apps) |
| Hero chips (Q2) | Education & EdTech, Finance & Banking, Manufacturing, Micro Finance, Business Consulting, Sales, NGO, Project Management, Holding, Medical & Pharmaceutical | Manufacturing, Construction materials, Logistics, Sales, Finance & Banking, Microfinance, Medical & Pharma, Holding, NGO, Education |
| Hero buttons | View Experience · Download CV | Book a 30-minute call (existing booking flow, Q4) · See AI at work (#ai-at-work) · Download CV |
| Hero counters | 25+ Years · €16M Operating Income (+33%) · 673% Net Profit · €11M+ Contracts | 25+ Years Experience · 10 Industries · 35+ Live web apps built · €11M+ Contracts secured |
| About text | "…growing operating income from €12M to €16M (+33%) and a 90% boost in revenue" | "…leading a 197-person manufacturer and building a medical-supply distributor from zero to €2M a year" |
| About counters | 25+ · €16M Operating Income · 90% Revenue Boost · 500+ Professionals Led | 25+ · 35+ Live web apps built · €3M → €12M Microfinance portfolio · 500+ Professionals Led (career) |
| Trophy tile (Xylon) | +33% · Operating Income €12M → €16M · Apr 2015 – Apr 2016 | €15M · Wood-flooring manufacturer, 197 people, 7 departments · Apr 2015 – Feb 2018 |
| Xylon title | CEO (Assistant General Manager) / COO | CEO / COO — Assistant General Manager to the Group Owner |
| Xylon card metrics | €16M Operating income · ▲33% Growth · 197 Team | €15M Revenue · 197 Team · −20% Production cost |
| Xylon bullets | "…growing operating income from €12M to €16M (+33%) in one year"; "over 190 employees" | "Directed corporate strategy aligned with board directives"; "197 employees" (Q6) |
| D.I.K. title | CEO (Assistant General Manager / Business Development Director) / COO | CEO / COO — Assistant General Manager to the Owner & Business Development Director |
| LOK title | CEO / Head of Regional Office | unchanged |
| Hospitalija metrics | €2M Operating income · ▲25% Growth | €2M Revenue · From zero |
| New section `#ai-at-work` | — | "I don't just advise on AI. I build with it." — 3 groups, 16 apps (9 public links, checked 2026-12-13 for personal data: none found; timetable app not linked) |
| New section `#how-i-help` | — | "For owners and managers in any industry" — 3 cards, industry strip, "Book a 30-minute call" (no prices) |
| Menu / gamification (Q5) | 9 chapters | 11 chapters; new titles "The Builder" / "The Offer" are ACA proposals |
| Contact block | Open for Mandates · "Available now…" | Work with me · "I take on a small number of advisory clients…" |
| Contact "Area of Interest" | Executive Advisory · AI Strategy Consulting · Speaking Engagement · Other | Operations & AI advisory · AI Strategy Consulting · Speaking & workshops · Other |
| Portfolio header (K1) | World-Class Portfolio · "60+ real-world AI implementations…" | Portfolio · "60 AI solutions across 10+ industries: 20 web apps and 40 prompt solutions." Cards unchanged |
| `<title>` | Davor Mulalić — C-Level AI Leader \| CEO & Managing Director | Davor Mulalić — C-Level Leader across 10 industries, practical AI with measurable results |
| meta / og / twitter description | …€12M to €16M (+33%). Available now for CEO / COO / Chief AI mandates. | Mandate §6.6 description |
| og:image + alt | old image (Available now, €16M) | regenerated `public/og-image.png` with the new role line, counters and badge |
| Chatbot knowledge | — | includes "AI at work", "How I can help", "Work with me" (same data module) |

Technical fixes found while verifying:
- Counter "€3M → €12M" wrapped and showed only "€12M" → one line, smaller type (`MetricBar3D.tsx`).
- 11 menu items wrapped at 1280 px → full menu from 1280 px with tighter spacing, menu button below (`Navigation.tsx`).
- Trophy back faces scrolled (axe `scrollable-region-focusable`) → faces share one grid cell, card grows (`TrophyRoom.tsx`).

## Not changed (binding)
Gamification, Education entries, award wording, all AISBP figures/prices/PayPal links, colours, fonts, logo.
AISBP free chapter skipped (Q3). JSON-LD unchanged (part of postponed Stage 2).

## Evidence (local build, 2026-12-13)
- `tsc` 0 errors · `eslint` 0 errors · build OK · `deno check` chat-assistant, send-contact-email, submit-consultation OK · project-guard clean.
- Build output: 0 hits for every forbidden phrase in mandate §8; all required phrases present.
- axe-core WCAG 2 A/AA: 0 violations, light and dark.
- Console: only the expected local 404 for `/_vercel/insights` (exists only on Vercel).

## Release (only after the Director's explicit approval)
1. Merge `operator-positioning-v4` into `main` and push → Vercel deploys the site.
2. Immediately after the site is live, the Director runs (from `C:\Users\WIN11\personal-web-page`):
   ```
   npx supabase login
   npx supabase projects list
   npx supabase functions deploy send-contact-email --project-ref qixpdeqjrkvfurqhzvtc
   npx supabase functions deploy chat-assistant --project-ref qixpdeqjrkvfurqhzvtc
   ```
   (`projects list` must show `qixpdeqjrkvfurqhzvtc`; otherwise the wrong account is logged in.)
   Between steps 1 and 2 the contact form rejects the two renamed "Area of Interest" options — keep it short.

## Rollback
- Site: Vercel → Deployments → previous production deployment → ⋯ → Promote to Production; or `git revert` the merge and push.
- Functions: check out `116e623` and redeploy `send-contact-email` and `chat-assistant` with the commands above.
