# ChiaHao Liu Portfolio — Workspace Rules (`d:\chiahaoliu_web`)

These rules apply automatically to every conversation in this workspace. Always read `WEBSITE_SPEC.md` and `projects.json` before modifying site content or adding works.

## 1. Locked Design, Theme & Language Standards
- **Aesthetic**: Minimalist dark-gallery / Marmoset Toolbag / Braun-Leica editorial precision (`1px` hairlines, tabular-nums monospace indices, clean framing). Never use cheap blue/purple gradients, neon glow borders, or particle backgrounds.
- **Themes (Locked to 2)**: Default is **`warm-bronze`** (`#0B0C0F` / `#13151B` / accent `#CFA87C`); switcher in header only offers **`Bronze` (`warm-bronze`)** and **`Light` (`light`)**. Do not re-add the earlier 6-theme switcher unless explicitly requested.
- **Bilingual (`EN` + `繁體中文`)**: Default language is **English (`en`)**. Chinese UI, copy, titles, summaries, and chapter labels MUST be written in **Traditional Chinese (`繁體中文`)** — never Simplified Chinese on the website.
- **Zero External Dev Dependencies & Zero Base64**: Pure native HTML5 + CSS (`css/tokens.css`, `css/site.css`) + Vanilla JS (`js/`). Never embed `data:image/` Base64 into production HTML/JS, and never reference `gstatic.com/antigravity/web/dev/tailwindcss.min.js`.
- **Contact & Privacy**:
  - Public links: `ghlhow@gmail.com`, `https://www.linkedin.com/in/chiahaoliu`, `https://ghlhow.artstation.com`.
  - **NEVER** display the artist's phone number on any public HTML page (`index.html`, `resume.html`, `work.html`). The phone number stays only inside `assets/docs/Chia_Hao_Liu_Resume.pdf`.

## 2. Locked 5-Category Taxonomy & Dual-Track Architecture
Every project has **1 primary category** (no duplicate URLs) and a `track` (`studio`, `commercial`, or `both`):
1. `environments` — **01 Environments & Reconstruction**: Flagship slots `01 Rome`, `02 Herculaneum`, `03 Pompeii` (each containing multiple historical locations, built in Unity for mobile AR) + real-time UE scenes.
2. `hard-surface` — **02 Hard Surface & Vehicles**: `M370 Tank`, `COCO Taxi`, `Helmet - X` (rendered directly in Substance 3D Painter), `SUZUKI-巨力`, and queued works (`CONQUEROR-V8` next, `X33 JET`, `Drone-Z`, `Sci-Fi Military Box`).
3. `commercial` — **03 Commercial CGI & ArchViz**: `Ascaso Espresso Machine` (configurator locked to 3 pixel-aligned SKUs: Matte Charcoal / Pistachio Green / Butter Yellow; Sky Blue lives in `detailRenders`), `Toaster 3D Visualization`, and queued product/ArchViz works (`Cosmetic Bottle`, `Architecture Project A10`, `My Ideal GYM`, `Lounge Room`, `Corner for Relax`, `Restaurant Table Sets`).
4. `materials` — **04 Procedural Materials & Lookdev**: Substance Designer generators (`Tire Tread Pattern Generator`, `Old Brick Wall`, `Metal Sheet with Wood Board`) and SP studies.
5. `characters` — **05 Characters & Studio Work**: `Alvar — Cave Guardian`, `Warrior M54`, `Kiz Studios (Might & Mayhem)` (curated selection), and merged `Weston Game Lab — Stylized Character Suite` (combining `Director`, `Agent11`, and `X`).

## 3. Standard Workflow When Adding or Migrating a Work
1. **Asset Optimization**: Save verified, deduplicated, Web-optimized `.jpg` files into `assets/works/<slug>/web/`. Visually distinguish Clay vs. Wireframe passes before labeling.
2. **Data Update (`projects.json`)**:
   - Move the work from `migrationQueue` into `works` with `status: "ready"`, sequential `code`, bilingual `en` & `zh` (Traditional Chinese) fields, accurate `tools`, 4-item `metadata`, `badges`, `track`, `tier`, and image arrays.
   - **Always regenerate `js/projects-data.js`** (`window.PORTFOLIO_DATA = <projects.json>;`) immediately after editing `projects.json` so offline `file://` double-clicking stays 100% synced.
3. **Showcase Page (`js/work.js`)**:
   - Follow the **Zero-Hidden-Tabs Vertical Editorial Flow**: Sticky Chapter Jump Bar, Full-bleed Hero with **Uniform Hero Software Tags** on the right, 4-column Executive Metadata Strip, and vertical chapters.
   - Reuse shared widgets from `js/components.js` (`SiteUI.Lightbox`, `SiteUI.renderDragSlider`, `SiteUI.renderSkuConfigurator`, `SiteUI.initScrollSpy`), `youtube-nocookie.com` embeds with YouTube fallback links, and Sketchfab embeds when applicable.
4. **Verification**:
   - Validate `projects.json` syntax and confirm all referenced `assets/...` files exist (0 missing).
   - Preview locally via `preview.ps1` (`http://localhost:8088/`) and verify 0 console errors, 0 broken images, both `EN` and `繁中`, and both `Bronze` and `Light` themes.
