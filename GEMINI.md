# ChiaHao Liu Portfolio — Workspace Rules (`d:\chiahaoliu_web`)

These rules apply automatically to every conversation in this workspace. Always read `WEBSITE_SPEC.md` and `projects.json` before modifying site content or adding works.

## 1. Locked Design, Theme & Language Standards
- **Aesthetic**: Minimalist dark-gallery / Marmoset Toolbag / Braun-Leica editorial precision (`1px` hairlines, tabular-nums monospace indices, clean framing). Never use cheap blue/purple gradients, neon glow borders, or particle backgrounds.
- **Themes (Locked to 2)**: Default is **`graphite-charcoal`** (Deep Obsidian `#080C0E` / `#10181C` / accent `#FECEA8` / hero-accent `#1AD1B9`); switcher in header only offers **`Dark` / `深色` (`graphite-charcoal`)** and **`Light` / `淺色` (`light`)**. Do not re-add the earlier multi-theme switcher unless explicitly requested.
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
3. **Showcase Page (`js/work.js`) & Homepage Hero (`js/home.js`)**:
   - Follow the **Zero-Hidden-Tabs Vertical Editorial Flow**: Sticky Chapter Jump Bar, Full-bleed Hero with **Uniform Hero Software Tags** on the right, 4-column Executive Metadata Strip, and vertical chapters.
   - Reuse shared widgets from `js/components.js` (`SiteUI.Lightbox`, `SiteUI.renderDragSlider`, `SiteUI.renderSkuConfigurator`, `SiteUI.initScrollSpy`), `youtube-nocookie.com` embeds with YouTube fallback links, and Sketchfab embeds when applicable.
   - **Homepage Hero Switcher (`LOUPE_SLIDES` in `js/home.js`)**: Supports mixed slide types in the same switcher — `type: "slider"` (default, horizontal drag-split comparison) and `type: "video"` (using `videoSrc` for silent-loop local MP4/WebM or `youtubeId` for YouTube embed).
4. **Verification**:
   - Validate `projects.json` syntax and confirm all referenced `assets/...` files exist (0 missing).
   - Preview locally via `preview.ps1` (`http://localhost:8088/`) and verify 0 console errors, 0 broken images, both `EN` and `繁中`, and both `Dark` and `Light` themes.

## 4. Historical 3D Reconstruction Standard (Histoury Inc. / Portyl App)
Applies to flagship slots `01 Rome`, `02 Herculaneum`, and `03 Pompeii` (reference benchmark: coworker Olga Rudi's ArtStation showcase for Portyl / Histoury Inc.):

- **Studio & Product Attribution**: Attribute work to the **Portyl** app by **Histoury Inc.** (`https://histoury.com/`), clearly framed as real-time **Mobile XR / AR** production in **Unity**.
- **Multi-Location Structure**: Each city flagship page groups multiple historical sites/locations via the **Sticky Chapter Jump Bar** (e.g., `01 Location A · 02 Location B · ...`). Include site name, historical era (e.g., `~79 AD`), and core pipeline role in headings/subtitles.
- **Required Editorial & Credibility Beats (Bilingual `EN` + `繁體中文`)**:
  1. **Mobile Performance & Lighting Budget**: Explicitly state real-time mobile constraints (e.g., target `30 FPS`, baked lightmap budget such as `1× 1K lightmap`, modular trim sheets) so Art Directors evaluate work under mobile XR budgets rather than offline CGI standards.
  2. **Specific AR Production Workflows**: Highlight real-world pipeline tasks such as **matching architectural proportions with archaeological scan scenes** (`Matching proportions with scan scene`), modular trim construction, and Unity in-engine setup (lighting, particles, set dressing).
  3. **Explicit Personal Ownership**: Provide concise bullet points per location stating exactly what ChiaHao was responsible for.
  4. **Transparent Team & Shared Asset Disclaimer**: Clearly note which supporting elements came from teammates or marketplace packs (e.g., generic props, foliage, or specific statues/columns/trims) — essential AAA/studio etiquette that strengthens credibility.
  5. **Raw In-Engine Authenticity**: Note when renders are captured directly from the Unity editor with **no AI or external post-processing**.
  6. **Restored Historical Highlights**: Call out key reconstructed monuments, artworks, or artifacts in each site for storytelling depth.
- **Metadata Strip & Visual Presentation**:
  - **4-Column Executive Metadata Strip**: Standardize around `Product / Studio` (`Portyl App · Histoury Inc.`), `Platform & Budget` (`Mobile XR · 30 FPS`), `Engine & Lighting` (`Unity · Baked Lightmaps`), and `My Role`.
  - **Rhythm & Interactivity**: Alternate Unity beauty shots with corresponding **PBR Material / Hero Prop Breakdowns** (Lit / Albedo / Roughness / Normal). Whenever same-camera pairs exist, upgrade static splits to interactive `SiteUI.renderDragSlider` comparisons (**Ruins / Scan ↔ 3D Reconstruction**, or **Final Lit ↔ Breakdown**).
  - **Automated Diagonal PBR Breakdown Compositing**: When the user provides same-camera, same-resolution render passes (2–5 passes, e.g., `Lit`, `Albedo/BaseColor`, `Specular/Roughness`, `Normal`, `Wireframe`), batch-composite them via Python (`Pillow`/`numpy`) into Olga-style diagonal multi-pass breakdown sheets with consistent angle and crisp hairline dividers — exporting both Web-optimized `.jpg` (`assets/works/<slug>/web/`) and high-res originals (for ArtStation) while keeping the source passes available for interactive drag sliders.
- **New-Conversation Intake Checklist**: Whenever a new conversation begins building `Rome`, `Herculaneum`, or `Pompeii`, confirm with the user before writing copy: (1) list of locations & historical eras, (2) exact personal responsibilities vs. team/marketplace assets per location, (3) actual engine/mobile specs (FPS, lightmap size, etc.), and (4) whether images are raw Unity captures and whether scan/ruins-to-reconstruction slider pairs are available.
