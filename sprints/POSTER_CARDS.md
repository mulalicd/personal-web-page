# Poster cards (AI at work + Portfolio) — Director decisions 2026-12-13
Status: **LIVE 2026-12-13** — `bgt-card-pilot` fast-forwarded to main (801e5d5), Vercel success; production verified (no "Available now"/"€16M", cards in both themes, contact form, console clean). `chat-assistant` redeployed by the Director 2026-12-14; live chatbot answer checked (uses the new IDSS subtitles).
Decisions recorded in `CONSTITUTION.md` P-2.4 / P-3 (2026-12-13).

## Images — AI at work

### Public apps: black-and-white screenshot of the app's own public start page
Captured 2026-12-13 (headless Chrome, 1000×1000, no login, no interaction) and checked for personal data.
Stored in `public/ai-at-work/`.

| Card | File | Start page |
|---|---|---|
| The Leadership Matrix™ | leadership-matrix.webp | https://lm.ai-studio.wiki/ |
| BGT – Business Governance Tool | bgt.webp | https://bgt.ai-studio.wiki/ |
| Vibe-Coding Journal | vibe-coding-journal.webp | https://vbj.ai-studio.wiki/ |
| Clinical Predict AI | clinical-predict.webp | https://vitalguard-ai.vercel.app/ (sign-in page) |
| Competitions database | competitions.webp | https://idss123a.github.io/TAKMICENJA/ |
| Exam-preparation trainer | exam-trainer.webp | https://idss-ege-eksterna.vercel.app/ |
| Parent Guide 2026/27 | parent-guide.webp | https://parent-guide-murex.vercel.app/ — shows a pupil photo; approved for public use by the Director (consent confirmed), 2026-12-13 |
| Diver handbook (KVS Scuba) | diver-handbook.webp | https://kvsscubasarajevo-sketch.github.io/dive-handbook/ |

### Internal systems: free stock photo (black-and-white via CSS)
All from Unsplash, each page checked 2026-12-13: "Free to use under the Unsplash License"
(https://unsplash.com/license — commercial use allowed, attribution not required; Unsplash+ images excluded).
No people's faces; no children. Hot-linked from images.unsplash.com (same as the portfolio images).

| Card | Source page | Licence |
|---|---|---|
| HR & payroll moderation | https://unsplash.com/photos/a-calculator-sitting-on-top-of-a-pile-of-papers-741iShluYhk | Unsplash License |
| Financial dashboard | https://unsplash.com/photos/turned-on-black-and-grey-laptop-computer-mcSDtbWXUZU | Unsplash License |
| ISO 9001:2015 quality management system with audit trail | https://unsplash.com/photos/someone-is-checking-items-off-a-checklist-weJ7qyjHYwk | Unsplash License |
| Deadline management (CHRONOS) | https://unsplash.com/photos/a-calendar-with-red-push-buttons-pinned-to-it-bwOAixLG0uc | Unsplash License |
| Staff-cover (substitution) and timetabling systems | https://unsplash.com/photos/white-ceramic-mug-with-coffee-on-top-of-a-planner-aQfhbxailCs | Unsplash License |
| Monthly reporting systems | https://unsplash.com/photos/stack-of-papers-flat-lay-photography-tQQ4BwN_UFs | Unsplash License |
| Library / inventory with ISBN scan | https://unsplash.com/photos/brown-wooden-book-shelf-with-books-ux1iYpfnTqo | Unsplash License |

## Subtitles — IDSS cards (the problem each one solves)
Source: the app's own start page (public apps) or the Director's existing texts (internal systems:
the mandate v4.2 list). No numbers added.

| Card | Subtitle |
|---|---|
| HR & payroll moderation | Payroll and HR changes need a check before they are final. |
| Financial dashboard | Management needs one up-to-date view of the finances. |
| ISO 9001:2015 quality management system with audit trail | Quality records must stay traceable for ISO 9001:2015 audits. |
| Deadline management (CHRONOS) | Obligations and deadlines get missed when they are tracked in many places. |
| Staff-cover (substitution) and timetabling systems | When a teacher is absent, cover and timetables must be rearranged quickly. |
| Monthly reporting systems | Monthly reports from teachers to parents and from specialists to the director take too long to compile. |
| Library / inventory with ISBN scan | Books and inventory are hard to track without scanning their ISBN. |
| Competitions database | Teachers need one overview of who can enter which competition, the conditions and the deadlines. |
| Exam-preparation trainer | Students need exam practice based only on the official exam catalogues. |
| Parent Guide 2026/27 | Parents need the school's rules, contacts, calendar and procedures in one searchable guide. |

## Unused code — deleted
- `src/components/FloatingCard.tsx` (Director approved): no importer left after Stage B (grep: 0 usages).

## Unused code — candidates (Director 2026-12-13: delete 1–5 — DONE; keep 6–8)
Found with `knip@5` (entries: src/main.tsx, api/*.ts, supabase/functions/*/index.ts and tests) plus
grep for every asset. knip found **no unused files and no unused dependencies**.

| # | Candidate | Proof | Recommendation |
|---|---|---|---|
| 1 | `src/components/ui/sonner.tsx` + `<Sonner />` in `src/App.tsx` | the Sonner toaster is mounted but nothing calls sonner's `toast` (all toasts use `@/hooks/use-toast`) | delete |
| 2 | dependency `sonner` | only imported by `ui/sonner.tsx` | delete with #1 |
| 3 | dependency `next-themes` | only imported by `ui/sonner.tsx` (the site uses its own `useTheme`) | delete with #1 |
| 4 | `design/og-image.svg` | 0 references; old OG source with "Available now" and "€16M" (superseded 2026-12-13) | delete |
| 5 | `export { functionsBaseUrl, isBackendConfigured }` in `src/integrations/supabase/client.ts` | every importer of client.ts imports only `supabase`; the values come from `config.ts` | delete the re-export line |
| 6 | `Constants` in `src/integrations/supabase/types.ts` | 0 uses | keep — file is generated by the Supabase CLI |
| 7 | unused parts of shadcn UI files (Card*, Select*, Dialog*, Tooltip*, AlertTitle, ToastAction, badgeVariants, buttonVariants, reducer) | knip "unused exports" | keep — standard library files |
| 8 | 9 exported helpers used only inside their own file (nameSchema, optionalNameSchema, idempotencyKeySchema, PREFERRED_GEMINI_MODELS, discoverGeminiModels, MetricBar3D, …) and 32 exported types | each is used in its own file (grep count ≥ 2) | keep — only the `export` keyword is redundant |

Not candidates: `public/favicon.ico`, `public/robots.txt` (requested by browsers/crawlers by convention);
the 3 "unlisted dependencies" knip reports are Deno `npm:` imports resolved by `supabase/functions/deno.json`.
