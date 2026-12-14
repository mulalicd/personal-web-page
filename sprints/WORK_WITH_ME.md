# "How I can help" page (/work-with-me) — Director brief 2026-12-14
Status: **implemented on local branch `work-with-me`** — not merged, not deployed.
Decisions recorded in `CONSTITUTION.md` P-3 (2026-12-14).

## Source
Design lab `lab.html` (made with Gemini, supplied by the Director), **Variant 2 "Photon flow" only**.
Brand tokens in the lab were checked against `src/index.css`: all colours match the site's
light/dark tokens; the crimson #e0173f is the poster-card crimson (now the CSS token `--crimson`).
Texts were checked against `src/content/profile.ts` (`howIHelp`, `industries`): identical.
The lab file was moved out of the repository when the page was done.

## What changed
- New page `src/pages/WorkWithMe.tsx` with the site's own menu, logo, theme switch, chatbot.
- Background `src/components/work-with-me/` (three.js, lazy chunk ~3.5 kB gzip):
  light flows from each industry chip through a step card to the "Book a 30-minute call" button.
  Hovering a step or a chip brightens its paths.
- Menu and footer "How I help" link to the page (`ChapterLink`); from the page, the other
  menu items go back to their home sections (`/#section`).
- Home "How I can help" section is now a teaser: heading, text, step titles, CTA, link.
- Booking: the existing `ConsultationDialog` flow (source `work_with_me`).

## Deviations from the lab (and why)
- **No bloom post-processing.** The lab uses `EffectComposer` + `UnrealBloomPass` (dark theme).
  Those are part of the existing `three` package (`three/examples/jsm/...`, no new npm
  dependency), but add ~4 full-screen passes per frame and extra code. Replaced by a soft halo
  layer of the same photons. Can be added for desktop dark theme on request.
- No footer on this page, so the page is exactly one screen on desktop/laptop.
- Step-number tile in dark theme sits on the page background (lab: muted surface) —
  the lab's combination is 4.23:1, below WCAG AA.

## Unrelated fixes carried in (needed for axe 0 on the home page)
Pre-existing contrast failures, also on production, found when axe was run in a headless
browser that renders everything: amber counter "500+" (2.13:1), green counter "34+" on phones,
trophy "Source ·" labels (3.97:1). Fixed with darker text tokens on the light theme only
(`--accent-amber-text`, `--rarity-*-text`, `--accent-strong`).

- Industry chips sit in a fixed 2-column grid on every screen size (lab: free wrap on
  phones), so the row count never changes when the web font swaps in (no layout shift).
- Footer is not shown on this page; on phones the CTA keeps clear of the chat button.

## Site-wide addition: metric-matched fallback fonts
`src/index.css` + `tailwind.config.ts`: "Inter Fallback" and "Oswald Fallback" (local Arial
scaled to the web fonts' measured widths). Text keeps its line breaks while Inter/Oswald
load. Measured effect (Lighthouse mobile, 5 runs, local build): /work-with-me CLS 0.198 → 0.007.

## Verification (local production build, 2026-12-14)
- One screen: scrollHeight = innerHeight at 1280×720, 1366×768, 1440×900, 1536×864,
  1920×1080, 2560×1440. 1024×768: 94 px scroll. Phone 390×844: ~300 px scroll (stacked layout).
- axe-core (headless Chrome, every section scrolled): 0 violations on `/` and
  `/work-with-me`, light and dark, 1280×720, 1920×1080, 390×844.
- WebGL draw calls per second: 0 off-screen, 0 in a hidden tab, 0 under reduced motion.
- Console: no errors (only the local 404 for `/_vercel/insights`).
- Lighthouse mobile performance, median of 5: home before (main) 53 → after 64;
  /work-with-me 90 (LCP 1.2 s, CLS 0.007).

## Production (2026-12-14)
Director approved; main 3c982d9 pushed, live on https://mulalic.ai-studio.wiki/work-with-me
within ~40 s. Verified live: axe 0 on `/` and `/work-with-me` (light/dark, 1280×720 and
390×844); no scroll at 1280×720 and 1920×1080; animation 0 draws off-screen and in a hidden
tab; console clean; CTA opens "Book a Consultation"; menu links to the page.

## Follow-up: home section matches the page (2026-12-14, Director: option 1)
Director: the menu link and the home section looked like two different designs. The home
section now renders the same `HowIHelpLayout` as the page (hero, industries, steps, CTA,
link "How I can help →"), without the photon flow. One component, so the two cannot drift.
Checks (local build): axe 0 on `/` and `/work-with-me`, light/dark, 1280×720 and 390×844;
page still one screen at 1280×720 and 1920×1080; home Lighthouse mobile 63–64 (unchanged).
Production: Director approved; main 6899151 pushed and live. Verified live: home section in
the page layout (screenshot), axe 0 on `/` and `/work-with-me` (light/dark, 1280×720 and
390×844), console clean, animation paused off-screen and in hidden tabs.
