# Design Atelier

A static, no-build web app (vanilla JS, `python3 -m http.server 8080`). Run it from this folder.

## Rule book (mandatory)

Before building or changing any screen, component or copy, read [rules/README.md](rules/README.md) and the rules it lists. They apply to every change.

The non-negotiable one: **check every UI change on all three devices, laptop (1440×900), iPad (820×1180) and phone (390×844, plus 360×640), before calling it done.** Use `rules/tools/check-devices.sh "<path>" <name>` and look at each screenshot. In the hand-off, say what you checked on each device. If you could not check one, say so; never claim a check that was not done.

Other rules that bite most often: nothing clipped or hidden (headings especially), a phone screen with one job fits without scrolling, less text (rule 06), onboarding stays at 4 steps or fewer (rule 07).

**Design system sync (rule 12):** any visual change to the app is made in `design-system/` too, in the same change, and the hand-off says what was updated.

New rules are added to `rules/`. Keep the index in `rules/README.md` in step.

## Project notes

- **Phone preview without pushing:** `rules/tools/mobile-preview.sh` prints a link (`http://<mac-ip>:8080/...`) that opens the working folder on a phone on the same Wi-Fi. Save a file, reload on the phone. The service worker does not run on that address, so there is no stale cache.

- Lesson data lives in `data/`; per-lesson level and priority for paths in `data/paths.js`.
- **Today's news** is edited by hand in `data/news.js` (how-to at the top of the file), drawings in `data/news-art.js`, photos in `img/news/` (free licence only; the credit must stay). Check with `node data/validate-news.js`. On phones the "All" stories show as arch tiles that open full screen (`nvOpen`); each needs a one-word `short`. Nothing updates it automatically; when the newest story is over 3 days old the heading says "Latest in design".
- When assets change, bump the cache name in `sw.js` and the build label in Settings (`js/app.js`).
- Dev hooks: `?ob=N` jumps the onboarding to slide N; `?card=N` (and `&pick=0|1`) jumps a card lesson to card N; `?nosw` skips the service worker; `?theme=light|dark` forces a theme; `?seed=N` skips onboarding with days 1..N-1 passed (for screenshots).
- Card lessons live in `data/cards.js` and `data/cards-NN-NN.js` (all 90 days). Writers follow `data/CARDS-BRIEF.md`; check with `node data/validate-cards.js` and `node rules/tools/audit-cards.mjs`. See rule 10.
- **Design exploration:** `explore/` is a separate page (`/explore/`) that loads the real app in iframes and restyles it with injected "skins" (`explore/skins.js`). Not shipped to users. `?demo` (added to `js/app.js`) keeps all state in sessionStorage so previews never touch real saved progress; use `?demo&seed=N` instead of bare `?seed=N` anywhere the app runs in a browser you use for real. Earlier from-scratch rounds are archived in `explore/archive-from-scratch/`.
- **Design A is the live design.** `css/proto-a.css` (scoped under `html.protoA`, class added in `js/app.js`) holds the colours, buttons, headline font (Bricolage Grotesque, bundled in `fonts/bg-*.ttf`) and screens (`vToday()` is the Today screen: news carousel, then the journey box). `?proto=0` shows the previous design for comparison. Roles: neutral surfaces, orange only on the main button, current node and progress, topic colour only as pastel tints. Every hue is a light/dark pair (rule 13): use `--h-*`, `--art-*`, `--panel-*`, never a hex.
