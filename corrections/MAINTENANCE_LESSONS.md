# Maintenance — Lessons (after project close)

### 2026-11-20 — Whole backend offline: Supabase project paused
- Symptom (Director): chatbot "Connection failed", CV request "Could not reach
  the server". Cause: `qixpdeqjrkvfurqhzvtc.supabase.co` returned NXDOMAIN on
  public DNS (1.1.1.1, 8.8.8.8) while another project of the same account
  resolved — the free-plan project was paused after 7 days without activity.
  The site had no monitor, so nobody was told.
  → Every free-tier backend needs (1) an automatic keep-alive and (2) an
  end-to-end health check that alerts a human. Added Vercel cron
  `/api/keepalive` (daily DB read) and GitHub Actions `site-health.yml`
  (daily DB read + real chatbot answer; a failed run emails the owner).
- Director requirement: the chatbot must keep working when Google retires a
  model. GeminiProvider now tries Google-maintained aliases first
  (`gemini-flash-latest`, `gemini-flash-lite-latest`, override via secret
  `GEMINI_MODELS`), then lists the models the key can use today
  (`GET /v1beta/models`) and falls back to the newest stable Flash models.
- Gotcha: browser error texts said "check your internet" for a server-side
  outage — misleading to visitors. Now they say the service is unreachable.

- Root cause of the pause despite a keep-alive: the Director's own workflow
  `keepalive.yml` (every 3 days) called `GET /rest/v1/` — the OpenAPI root,
  which rejects publishable/anon keys ("Only the service_role API key can be
  used for this endpoint"). No query reached Postgres, and `curl` without
  `--fail` exited 0, so every run was GREEN while doing nothing.
  → A keep-alive must (1) run a real table query and (2) fail loudly on any
  non-200. Verified live 2026-11-20: Vercel `/api/keepalive` → 200 from the
  DB; `site-health.yml` → DB 200 + real chatbot answer.

## Commander Improvement Candidates
- E-12: "`curl` without `--fail` returns exit 0 on HTTP 4xx/5xx — a scheduled
  check built on it is always green. Check the status code explicitly."
- A-8 / E-12: "Supabase free plan pauses after 7 days of inactivity — ship a
  keep-alive and a daily end-to-end health check with every Supabase project."

### 2026-11-20 — Commander v1.8.0 review
- The upgrade check found this project violates the new E-24: the Vercel
  catch-all rewrite also serves `index.html` for `/assets/*`, so a visitor
  with the site open during a release gets HTML for a lazy chunk. Proposed,
  not applied (COMMANDER_UPGRADE_v1.8.0_PROPOSAL.md).
- Commander v1.8.0 itself has uneven version stamps and a CLAUDE.md template
  that omits seven 🔴 rules — reported to the Director, not fixed unasked.

### 2026-11-20 — Self-healing chatbot deployed
- chat-assistant redeployed with model discovery; live answers in EN and BS OK.
- A live "all models retired" simulation (temporary GEMINI_MODELS secret on
  production) was blocked by the permission classifier — correctly: it would
  have broken production for a minute. Replaced by a Deno unit test with a
  fake Google API (`_shared/ai/gemini-provider.test.ts`): preferred aliases
  404 → newest stable Flash model answers, previews skipped. → Prove
  failure-path behaviour with a mocked dependency, never by breaking prod.

### 2026-11-20 — CV request "not working" + chatbot 15–60 s
- CV: two requests today reached request-cv (rate_limits rows 20:21, 20:26)
  but created nothing — both addresses already had an APPROVED request, and
  the function silently returned `received` without any email. A returning
  visitor never got the CV again. Fix: an approved address gets its personal
  link again (shared `_shared/cv-email.ts`, idempotency per request per day);
  the public response stays uniform (no enumeration). → "Uniform response"
  must never mean "silently do nothing".
- Read-only evidence came from `npx supabase db query --linked` (masked
  emails) — the CLI can query the linked project; no MCP permission needed.
- Chatbot: first byte after 15.6 s and 58 s, then the whole answer at once —
  the model "thinks" before writing. Fix (not yet deployed, awaits "objavi"):
  `thinkingConfig.thinkingLevel = "minimal"` with automatic retry without it
  on 400, 20 s header timeout per model, `Server-Timing` header (model + ms)
  so latency is measurable from outside.
- Deployed 2026-11-20 ("objavi"). Live measurement, 4 questions: every
  answer came from `gemini-flash-lite-latest` in 0.42–0.55 s; two requests
  still took 20.5–23.5 s in total because `gemini-flash-latest` did not
  return headers within the 20 s timeout before the fallback answered; two
  took 0.5 s (flash-latest failed fast). Server-Timing made this visible.
  → Proposed to the Director: lite first (PDL-005 change), not done unasked.
- Director chose "lite prvi" (2026-11-20). First deploy attempt failed: Supabase CLI login expired again within ~1 hour (401) — 4th time in this project.
- Deployed lite-first after re-login. Live, 6 questions (EN/BS/DE): full answer in 0.8–3.7 s (first incl. cold start), model start 0.45–0.99 s; every answer from gemini-flash-lite-latest. Before the fixes: 16–58 s.

### 2026-11-20 — Session close
- The Director asked for "the Google Drive URL" of his CV; the CV was never on
  Google Drive (private Supabase Storage bucket `cv`, verified via
  storage.objects). → Correct a wrong premise with the verified location
  instead of inventing a URL.
- After the Director closed the session, a docs-only push was refused by the
  permission classifier; this entry stays uncommitted locally until the next
  approved push.

### 2026-12-12 — Chatbot down since 2026-11-29: Gemini key refused
- Symptom (Director, 2026-12-12): "The assistant is temporarily unavailable".
  Live: chat-assistant 503 `AI_REJECTED_PERMISSION_DENIED` in 0.9 s; DB 200.
  `site-health.yml` failed EVERY day since 2026-11-29 (14 runs) — the alert
  worked, but the email went to the GitHub account that last edited the
  workflow, not to the Director, so nobody acted for two weeks.
  → An alert is only as good as its recipient: verify who actually receives
  it, and send it to the owner directly.
- Code gap: a 401/403 on one key returned immediately — the other keys and
  models were never tried. Now a refused key is skipped and the next key is
  used (Deno test added). Google's short reason is logged (key-shaped tokens
  stripped), because the bare enum could not say WHY the key was refused.
- Fix needs the Director: a new Gemini key in Supabase secrets (only he
  handles keys); a second key from another Google project as backup.
- 2026-12-12 deploy: first attempt returned 403 "account does not have the
  necessary privileges" — the Director had logged the CLI into his IDSS
  Supabase account (orgs IDSS123/idsssarajevo), which cannot see
  qixpdeqjrkvfurqhzvtc. → After every `supabase login`, confirm the project
  ref appears in `supabase projects list` before deploying.
- Deployed key fallback; GEMINI_API_KEY_1 + _2 present; live EN/BS/DE answers
  in 1.0–3.2 s; site-health run green.

### 2026-12-12 — Direct alert + Commander v1.10.0 review
- site-health.yml now emails the Director via Resend on failure (repo secret
  RESEND_API_KEY, entered by the Director) with a `test_alert` input to prove
  the path end to end. Normal run verified green (alert step skipped).
- Commander v1.10.0 repeats the v1.6/v1.8.0 drift (uneven stamps, template
  missing new 🔴 rules) — third time; proposed a CI check instead of another
  manual fix (COMMANDER_UPGRADE_v1.10.0_PROPOSAL.md, awaiting approval).
- Correction (Director, 2026-12-12): my Resend-key instructions omitted the
  step that matters — binding the key to the sending DOMAIN (ai-studio.wiki).
  First key: "domain is not verified". After the Director bound the domain:
  "associated domain is not verified" → the key lives in a Resend account or
  team where the domain is not verified (the site's working key is in another
  one). C-12 breach: the omitted option was not named. → For any provider
  key, name the account/team, the permission AND the resource it is bound
  to, and how to see that resource is "Verified" before creating the key.
- Root cause of the Resend 400: the account `mulalic71` holds a STALE copy of
  ai-studio.wiki (its DKIM ends `…Sem0Q3MEHjQIDAQAB` — the record deleted in
  September; SPF in the old amazonses format), while DNS and the site use the
  newer registration in another Resend account. Proven by comparing the
  dashboard DKIM value with the live DNS TXT. Key recreated in the right
  account → test alert: Resend 200; normal run green, alert step skipped.
  → When a provider says "domain not verified" but production mail works,
  compare the dashboard records with live DNS before touching DNS.
- Commander v1.10.1 executed ("odobri oba"): drift check proven by a negative
  test (broken copy → 2 errors, exit 1) and green on GitHub CI; project
  pinned to v1.10.1.

### 2026-12-13 — Operator positioning v4, Stage 1
- Stage 0 surfaced 6 conflicts between the owner's mandate and the project
  constitution (frozen portfolio, recorded "Available now"/€16M decisions,
  untraceable new numbers, rolled-back prerender) plus 6 gaps inside the
  mandate (25+ vs 29+, a PDF rule pointing to nothing, chip list, booking
  flow, chapters, 190 vs 197). All were resolved by the Director in one
  message and recorded in P-3 before any code change. → Mandates from the
  owner still go through the constitution; ask once, record, then build.
- The mandate's acceptance grep (§8) cannot see text inside images: the OG
  image still said "Available now" and "€16M". → Acceptance checks must list
  raster assets that carry text.
- Verification found three defects the build could not: the "€3M → €12M"
  counter wrapped and showed only "€12M" (fixed-height row), 11 menu items
  wrapped at 1280 px, and longer trophy back faces became scrollable
  (axe scrollable-region-focusable). → Screenshot every changed component at
  1024/1280/1440/390 px and run axe in both themes before reporting.
- Public links were checked by reading the rendered pages AND the embedded
  data (competition database: only organisers' contacts; parent guide: only
  institutional emails/phones across all 25 sections).
- 2026-12-13 release ("odobravam"): branch fast-forwarded to main (71fd907),
  Vercel success; production checked live — new title, 11 sections, new
  badge/buttons/form options, new OG image, 0 forbidden phrases in HTML and
  bundle, no console errors. Chapter titles "The Builder"/"The Offer" went
  live as proposed (approval covered the screenshots that showed them).
  Supabase function redeploys are left to the Director by his instruction.
- Director deployed send-contact-email and chat-assistant (projects list
  showed qixpdeqjrkvfurqhzvtc first — the wrong-account check worked). Live
  test without sending email: new options pass the enum (error is only
  "Message is required"), the old "Executive Advisory" is rejected; chatbot
  answers EN/BS from the new "How I can help" / "AI at work" data.
- Correction (Director, "gdje je prva komanda???"): "it is on your clipboard"
  is not an instruction for a non-coder — always print the exact command text
  next to any clipboard hint (C-12).

### 2026-12-13 — BGT spotlight card pilot (local branch bgt-card-pilot)
- A square card inside an equal-height grid stretched its row neighbours to
  its height (empty white cards). Fix: the spotlight spans two rows so the
  neighbours form a 2×2 block; a group with a spotlight stays at 3 columns
  (4 columns left holes at 1920 px).
- A fixed rem headline wrapped to three lines on narrower 4-column cards;
  sizing it in container units (cqw, container-type inline-size) keeps both
  lines on one line at every card width.
- The reference image arrived after the first build — the request said
  "attached" but nothing was attached. → When a referenced attachment is
  missing, say so up front and work from the text, then re-align.
- Condensed headline needed a display face: Oswald 600 added to the existing
  non-blocking Google Fonts link (only used by the spotlight card).

### 2026-12-13 — Poster cards, Stage A
- Portfolio data (20 apps + 40 prompts) moved from PortfolioSection.tsx into
  profile.ts; proven identical by evaluating both versions and comparing
  JSON (identical: true) — a move of frozen texts needs a byte-level check,
  not eyeballing.
- "Built with" was verified per app from the live site (bundle markers:
  _next/static, react-dom, supabase createClient; header Server: Vercel).
  Nothing about AI providers could be seen in the bundles, so none is listed.
- A full-bleed photo under the side-portrait overlay (solid navy from the
  left) became invisible; full-bleed images now get a light navy tint and
  only the bottom gradient.
- The existing portfolio cards are clickable <div>s (not keyboard
  reachable); the poster card is a real <button>. Stage B fixes this for all.

### 2026-12-13 — Poster cards, Stage B (all cards)
- A Parent Guide start page shows a child's photo. Whether stock or a real
  pupil is unknowable from the page, so it was not used; the guide's opened
  text view (welcome letter) was captured instead and reported.
- CDP capture script hung: the WebSocket opened during a sleep before the
  "open" listener existed. → Check readyState before awaiting "open".
- axe gave false contrast failures when the theme was toggled by flipping the
  class at runtime (colours mid-transition, white card backgrounds) and on
  elements caught mid fade-in. → Run axe on a fresh page load per theme,
  after scrolling, twice; only failures that repeat are real. One real,
  pre-existing failure was found that way: the Volunteering "Active" badge
  (2.64:1, light) → accent-strong token.
- Long names (e.g. "ISO 9001:2015 quality management system with audit
  trail") broke a fixed headline size; the size is now computed from the
  longest line (headlineFontSize), capped at 11cqw.
- "Built with" verified per live app from bundle markers and Server header;
  GitHub Pages apps show only "GitHub Pages" (no framework marker visible).

### 2026-12-13 — IDSS card refinements + unused-code audit
- Director approved the pupil photo on the Parent Guide start page (consent
  confirmed); the earlier caution was right to ask, not to decide.
- Stock photos: each Unsplash page was opened to confirm "Free to use under
  the Unsplash License"; Unsplash+ results were excluded; source pages are
  stored in profile.ts (poster.photo.source) and in sprints/POSTER_CARDS.md.
- The in-app browser pane is hidden, so lazy images never load there and
  report as "broken"; the second method (headless screenshots + direct HTTP
  fetch of every image URL) showed all 15 images load (200).
- knip found no unused files or dependencies, but a manual trace found a
  mounted-but-never-called Sonner toaster (plus its two dependencies) — a
  tool's "used" can mean "imported", not "doing anything".
- 2026-12-13 pre-publish axe over ALL sections (About, Experience,
  References included) caught a regression of my own: shrinking the
  "€3M → €12M" counter to 16 px made it normal-size text, so the purple
  needed 4.5:1 (had 4.01:1). Fixed by keeping 20 px bold (large text) and a
  wider column. → Earlier axe runs scrolled only the changed sections; run
  axe over every section before a release.
- Unused-code cleanup (approved): Sonner toaster + ui/sonner.tsx, packages
  sonner and next-themes, design/og-image.svg, dead re-export in
  supabase/client.ts.
- 2026-12-13 release: 801e5d5 live, Vercel success; live checks: 0 'Available now'/'€16M' in HTML and bundle, 4 views screenshotted, 0 console errors on production (desktop/mobile, light/dark). chat-assistant redeploy left to the Director.
- 2026-12-14 Director redeployed chat-assistant (correct account, qixpdeqjrkvfurqhzvtc linked); live POST answered with the new Monthly reporting / Library subtitles (HTTP 200, streamed).

### 2026-12-14 — /work-with-me (branch work-with-me; pilot kept on work-with-me-pilot)
- RULE VIOLATION (mine, C-13): earlier "axe 0, light theme" on the home page
  was measured in the hidden in-app browser pane, where counters and trophy
  backs never finished rendering. Headless Chrome found real contrast
  failures that are also on production (amber "500+" 2.13:1, trophy
  "Source ·" 3.97:1, green "34+" on phones). → Run axe only in a headless
  Chrome that scrolls every section; never trust axe from a hidden pane.
- `active` is a reserved word in GLSL (pilot shader failed silently). The CDP
  script logged only Log/exception events → also capture console.error.
- Lighthouse mobile: a three.js background started on idle pushed LCP from
  ~1 s to ~9 s (the web-font repaint of the LCP text landed after the scene
  build). Start it after load + document.fonts.ready + delay. A lazy route
  chunk added another hop before the LCP text → the page is imported eagerly,
  only the three.js part stays lazy.
- Course correction by the Director: three generated variants replaced by
  the Director's own design lab (Variant 2). Build from the owner's design
  when one exists.
- No ffmpeg: recordings = CDP screencast frames replayed into a canvas and
  recorded with MediaRecorder (WebM). Pause proof = count WebGL draw calls,
  not requestAnimationFrame calls.

### 2026-12-14 — Home teaser looked unlike the page (Director correction)
- I styled the home "teaser" in the home page's style while the menu link
  opened the new page in the lab style: the same offer in two designs.
  → When one offer appears in two places, render it from ONE shared
  component; a teaser is a smaller version of the same look, not a new design.

### 2026-12-14 — KRAJ review: E-15 violated on /work-with-me (found by me)
- RULE VIOLATION (E-15 rule 1): every Lighthouse number reported for
  /work-with-me (home 53 → 64, page 90, CLS 0.198 → 0.007) was measured on
  the local `vite preview` build (127.0.0.1:4173), not on HTTPS production,
  and page/home runs were batched, not interleaved. The rule exists since
  v1.6 and came from THIS project. The numbers are indicative only; they
  were reported to the Director as results. → Before reporting any speed
  figure, re-read E-15; measure production before AND after (or the HTTPS
  preview vs production, interleaved).
- Also found while reviewing: the "test tooling that lies" gotcha (E-12,
  v1.6, from this project) recurred twice in December (hidden-pane image
  "broken" report 12-13, hidden-pane axe false pass 12-14). An E-12 bullet is
  not enough — proposed as a C-13 / automation change in KRAJ.

### 2026-12-14 — Same bar chart twice on the home page (Director catch)
- The hero chart (added 2026-12-13, Operator positioning v4) and the About
  chart (Sprint 01) used the same component, same colour order, and shared
  25+ and 35+. Nobody compared the new section with the existing ones.
  → When adding a visual, screenshot it next to every existing instance of
  the same component on the page. Fix (option 1): About shows only its two
  unique figures as stat cards (shared ACCENT_TEXT/ACCENT_BG tokens).

### 2026-12-14 — D.I.K. title corrected by the Director
- Mandate v4 (2026-12-13) set "… to the Owner & Business Development
  Director"; the Director now wants "CEO / COO — Assistant General Manager
  to the Owner", matching the Xylon line. Recorded in CONSTITUTION P-3.
  → A title change is shown to the Director as the rendered card, not only
  as a table row in a sprint note.

### 2026-12-14 — About figures removed entirely (Director)
- The stat cards (option 1) were still read as "the second chart"; the
  Director's screenshot also showed the old cached bars. Director: delete the
  lower chart completely. About now shows no figures; aboutMetrics stays only
  as chatbot knowledge. → When the owner says "remove", offer removal as an
  option instead of only redesigns.
