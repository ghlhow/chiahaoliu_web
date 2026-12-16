/* ==========================================================================
   ChiaHao Liu Portfolio — Homepage Controller (index.html)
   Luminous 3D X-Ray Loupe Hero (5 Works) · 5-Category Expandable Pillar Rows
   ========================================================================== */

(function () {
  const { esc } = window.SiteUI;
  const { t, ui, getLang } = window.SiteI18n;

  let DATA = null;
  let loupeIdx = 0;
  let loupeRafId = null;

  /* ---------- Top Interactive 3D X-Ray Loupe Slides (8 Pixel-Aligned Pairs) ---------- */
  const LOUPE_SLIDES = [
    {
      id: "rome-3d-reconstruction",
      code: "01",
      short: { en: "Rome Colosseum", zh: "羅馬競技場" },
      title: { en: "Rome · The Colosseum (~80–315 AD)", zh: "羅馬 · 羅馬競技場（約西元 80–315 年）" },
      leftLabel: { en: "3D Reconstruction (Unity)", zh: "3D 即時重建（Unity）" },
      rightLabel: { en: "Ruins / Present Day", zh: "現存遺址" },
      left: "assets/works/rome-3d-reconstruction/web/colosseum_01_exterior_3d.jpg",
      right: "assets/works/rome-3d-reconstruction/web/colosseum_01_exterior_ruins.jpg"
    },
    {
      id: "herculaneum-3d-reconstruction",
      code: "02",
      short: { en: "Herculaneum AR", zh: "赫庫蘭尼姆 AR" },
      title: { en: "Herculaneum · House of the Stags (~79 AD)", zh: "赫庫蘭尼姆 · 牡鹿之家（約西元 79 年）" },
      leftLabel: { en: "3D Reconstruction (Unity)", zh: "3D 即時重建（Unity）" },
      rightLabel: { en: "Ruins / Archaeological Scan", zh: "考古遺址掃描" },
      left: "assets/works/herculaneum-3d-reconstruction/web/stags_02_garden_3d.jpg",
      right: "assets/works/herculaneum-3d-reconstruction/web/stags_02_garden_ruins.jpg"
    },
    {
      id: "pompeii-3d-reconstruction",
      code: "03",
      short: { en: "Pompeii Theatre", zh: "龐貝大劇院" },
      title: { en: "Pompeii · Large Theatre (Teatro Grande)", zh: "龐貝 · 大劇院（Teatro Grande）" },
      leftLabel: { en: "3D Reconstruction (Unity)", zh: "3D 即時重建（Unity）" },
      rightLabel: { en: "Ruins / Archaeological Scan", zh: "考古遺址掃描" },
      left: "assets/works/pompeii-3d-reconstruction/web/theatre_01_stage_front_3d.jpg",
      right: "assets/works/pompeii-3d-reconstruction/web/theatre_01_stage_front_ruins.jpg"
    },
    {
      id: "espresso-machine",
      code: "04",
      short: { en: "Espresso Machine", zh: "咖啡機配色" },
      title: { en: "Ascaso Espresso Machine · Multi-SKU", zh: "Ascaso 義式濃縮咖啡機 · 多配色" },
      leftLabel: { en: "Matte Charcoal", zh: "霧面炭黑 SKU" },
      rightLabel: { en: "Pistachio Green", zh: "開心果綠 SKU" },
      left: "assets/works/espresso-machine/web/color_black.jpg",
      right: "assets/works/espresso-machine/web/color_green.jpg"
    },
    {
      id: "my-ideal-gym",
      code: "05",
      short: { en: "My Ideal Gym", zh: "現代健身房" },
      title: { en: "My Ideal Gym Visualization", zh: "現代健身房空間視覺" },
      leftLabel: { en: "Final Render", zh: "最終實景算圖" },
      rightLabel: { en: "Twinmotion Clay", zh: "白模輪廓通道" },
      left: "assets/works/my-ideal-gym/web/gym_02_wide_cardio.jpg",
      right: "assets/works/my-ideal-gym/web/clay_01_cardio_zone.jpg"
    },
    {
      id: "cosmetic-bottle-viz",
      code: "06",
      short: { en: "Cosmetic Bottle", zh: "美妝精華瓶" },
      title: { en: "Cosmetic Bottle 3D Visualization", zh: "精品美妝精華瓶商業 3D" },
      leftLabel: { en: "Glass & Gold Lookdev", zh: "玻璃金屬精渲" },
      rightLabel: { en: "Studio Clay", zh: "展台純白模" },
      left: "assets/works/cosmetic-bottle-viz/web/beauty_03_plinth_shadow.jpg",
      right: "assets/works/cosmetic-bottle-viz/web/clay_01_plinth.jpg"
    },
    {
      id: "architecture-project-a10",
      code: "07",
      short: { en: "Project A10", zh: "建築 A10" },
      title: { en: "Architecture Visualization — Project A10", zh: "現代建築視覺 — Project A10" },
      leftLabel: { en: "Final Render", zh: "最終實景算圖" },
      rightLabel: { en: "Twinmotion Clay", zh: "白模輪廓通道" },
      left: "assets/works/architecture-project-a10/web/arch_08_street_wide.jpg",
      right: "assets/works/architecture-project-a10/web/clay_01_street.jpg"
    },
    {
      id: "toaster-3d-visualization",
      code: "08",
      short: { en: "Toaster CGI", zh: "烤麵包機" },
      title: { en: "Toaster 3D Visualization", zh: "烤麵包機商業 3D 視覺" },
      leftLabel: { en: "Anodized Lookdev", zh: "陽極金屬算圖" },
      rightLabel: { en: "Clay & Contour", zh: "白模線框通道" },
      left: "assets/works/toaster-viz/web/beauty_02_dual_pedestal.jpg",
      right: "assets/works/toaster-viz/web/clay_02_dual_pedestal.jpg"
    }
  ];

  function workHref(id) {
    const slug = encodeURIComponent(id);
    return window.location.protocol === "file:"
      ? `works/${slug}/index.html`
      : `works/${slug}/`;
  }

  async function loadData() {
    if (window.PORTFOLIO_DATA) return window.PORTFOLIO_DATA;
    try {
      const res = await fetch("projects.json");
      if (res.ok) return await res.json();
    } catch (_) {}
    throw new Error("Unable to load projects.json");
  }

  /* ---------- Top Interactive Horizontal Slide-Reveal Showcase ---------- */
  function renderLoupeHero() {
    const mount = document.getElementById("loupe-hero-mount");
    if (!mount) return;
    if (loupeRafId) {
      cancelAnimationFrame(loupeRafId);
      loupeRafId = null;
    }

    const zh = getLang() === "zh";
    const cur = LOUPE_SLIDES[loupeIdx] || LOUPE_SLIDES[0];
    const isVideo = cur.type === "video";
    const totalStr = String(LOUPE_SLIDES.length).padStart(2, "0");

    const hintText = isVideo
      ? (cur.videoSrc
          ? (zh ? "即時動態循環展示 · 切換頁籤瀏覽對比作品" : "REAL-TIME VIDEO LOOP · SWITCH TABS TO COMPARE")
          : (zh ? "即時影片展示 · 點擊播放或切換頁籤" : "REAL-TIME VIDEO SHOWCASE · PLAY OR SWITCH TABS"))
      : (zh ? "滑鼠左右滑過或拖曳即時對比" : "GLIDE OR DRAG HORIZONTALLY TO COMPARE");

    const stageMediaHtml = isVideo
      ? (cur.videoSrc
          ? `<video class="hero-reveal-video" src="${esc(cur.videoSrc)}" ${cur.poster ? `poster="${esc(cur.poster)}"` : ""} autoplay loop muted playsinline ${cur.controls === false ? "" : "controls"}></video>`
          : `<iframe class="hero-reveal-iframe" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(cur.youtubeId || "")}?autoplay=1&mute=1&loop=1&playlist=${encodeURIComponent(cur.youtubeId || "")}&playsinline=1&rel=0&modestbranding=1" title="${esc(t(cur.title))}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`)
      : `
          <img class="hero-reveal-img hero-reveal-right" src="${esc(cur.right)}" alt="${esc(t(cur.rightLabel))}" ${loupeIdx === 0 ? 'fetchpriority="high"' : ""} decoding="async" />
          <div class="hero-reveal-overlay" id="hero-reveal-overlay">
            <img class="hero-reveal-img hero-reveal-left" src="${esc(cur.left)}" alt="${esc(t(cur.leftLabel))}" ${loupeIdx === 0 ? 'fetchpriority="high"' : ""} decoding="async" />
          </div>

          <div class="hero-reveal-line" id="hero-reveal-line">
            <div class="hero-reveal-handle" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 6 3 12 9 18"></polyline>
                <polyline points="15 6 21 12 15 18"></polyline>
              </svg>
            </div>
          </div>

          <div class="hero-reveal-badge hero-reveal-badge--l mono">${esc(t(cur.leftLabel))}</div>
          <div class="hero-reveal-badge hero-reveal-badge--r mono">${esc(t(cur.rightLabel))}</div>
        `;

    mount.innerHTML = `
      <div class="loupe-hero-wrap">
        <div class="loupe-toolbar">
          <span class="loupe-hint mono">${hintText}</span>
          <div class="reveal-switcher" role="tablist" aria-label="Interactive Breakdown Selector">
            ${LOUPE_SLIDES.map((s, i) => `
              <button type="button" role="tab" aria-selected="${i === loupeIdx}" data-loupe-idx="${i}" class="reveal-pill ${i === loupeIdx ? "is-active" : ""}">
                ${s.type === "video" ? `<span class="reveal-pill-icon" aria-hidden="true">▶</span>` : ""}
                <span>${esc(t(s.short))}</span>
              </button>
            `).join("")}
          </div>
        </div>

        <div class="hero-reveal-stage ${isVideo ? "is-video" : ""}" id="hero-reveal-stage" ${isVideo ? "" : 'tabindex="0" role="slider" aria-label="Interactive 3D Breakdown Compare" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"'}>
          ${stageMediaHtml}
          ${isVideo && cur.badge ? `<div class="hero-reveal-badge hero-reveal-badge--l mono">${esc(t(cur.badge))}</div>` : ""}

          <div class="hero-reveal-footer ${isVideo ? "is-video-footer" : ""}">
            <div>
              <span class="mono hero-reveal-code">${cur.code} / ${totalStr}</span>
              <span class="hero-reveal-name">${esc(t(cur.title))}</span>
            </div>
            <a href="${workHref(cur.id)}" class="hero-reveal-cta mono">
              ${zh ? "檢視完整作品 →" : "Inspect Breakdown →"}
            </a>
          </div>
        </div>
      </div>
    `;

    mount.querySelectorAll("[data-loupe-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        loupeIdx = Number(btn.dataset.loupeIdx);
        renderLoupeHero();
      });
    });

    if (isVideo) return;

    const stage = mount.querySelector("#hero-reveal-stage");
    const overlay = mount.querySelector("#hero-reveal-overlay");
    const line = mount.querySelector("#hero-reveal-line");
    if (!stage || !overlay || !line) return;

    let currentPct = 50;
    let targetPct = 50;
    let userInteracting = false;
    let pointerDown = false;
    const startTs = performance.now();

    function applyPct(p) {
      const clamped = Math.max(2, Math.min(98, p));
      overlay.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
      line.style.left = `${clamped}%`;
      stage.setAttribute("aria-valuenow", String(Math.round(clamped)));
    }

    function pctFromX(clientX) {
      const rect = stage.getBoundingClientRect();
      return ((clientX - rect.left) / rect.width) * 100;
    }

    function tick(now) {
      if (!userInteracting) {
        const elapsed = (now - startTs) / 1000;
        targetPct = 50 + Math.sin(elapsed * 1.15) * 14;
      }
      currentPct += (targetPct - currentPct) * 0.16;
      applyPct(currentPct);
      loupeRafId = requestAnimationFrame(tick);
    }

    stage.addEventListener("pointermove", (e) => {
      if (e.target.closest("a")) return;
      if (e.pointerType === "mouse" || pointerDown) {
        userInteracting = true;
        targetPct = pctFromX(e.clientX);
      }
    });

    stage.addEventListener("pointerdown", (e) => {
      if (e.target.closest("a")) return;
      pointerDown = true;
      userInteracting = true;
      stage.setPointerCapture(e.pointerId);
      targetPct = pctFromX(e.clientX);
    });

    stage.addEventListener("pointerup", () => { pointerDown = false; });
    stage.addEventListener("pointercancel", () => { pointerDown = false; });

    stage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); userInteracting = true; targetPct = Math.max(4, targetPct - 5); }
      else if (e.key === "ArrowRight") { e.preventDefault(); userInteracting = true; targetPct = Math.min(96, targetPct + 5); }
    });

    applyPct(50);
    loupeRafId = requestAnimationFrame(tick);
  }

  /* ---------- 5-Category Quick-Jump Anchor Bar (No "All" Tab) ---------- */
  function renderCategoryJumpBar() {
    const mount = document.getElementById("cat-jump-bar");
    if (!mount || !DATA) return;

    const works = DATA.works || [];
    const cats = DATA.categories || [];

    mount.innerHTML = cats.map((c) => {
      const count = works.filter((w) => w.category === c.id).length;
      return `
        <a href="#cat-${esc(c.id)}" class="cat-tab">
          <span>${esc(t(c.short))}</span>
          <span class="cat-tab-count">${count}</span>
        </a>
      `;
    }).join("");
  }

  /* ---------- 5-Category Expandable Pillar Rows (Option C Architecture) ---------- */
  function renderCategoryRows() {
    const mount = document.getElementById("category-rows-mount");
    if (!mount || !DATA) return;

    const zh = getLang() === "zh";
    const works = DATA.works || [];
    const cats = DATA.categories || [];

    mount.innerHTML = cats.map((cat) => {
      const items = works.filter((w) => w.category === cat.id);
      const isDense = items.length >= 6;

      const stripsHtml = items.map((w) => {
        const isReady = w.status === "ready";
        const toolsLine = (w.tools || []).slice(0, 3).join(" · ");

        if (isReady) {
          const href = workHref(w.id);
          return `
            <div class="cat-strip" data-work-href="${href}" role="button" tabindex="0">
              <img src="${esc(w.cover)}" alt="${esc(t(w.title))}" class="pillar-img" loading="lazy" decoding="async" />
              <div class="pillar-scrim"></div>
              <div class="strip-content">
                <h3 class="strip-title">${esc(t(w.title))}</h3>
                ${toolsLine ? `<p class="strip-sub">${esc(toolsLine)}</p>` : ""}
                <div class="strip-actions">
                  <a href="${href}" class="pillar-btn pillar-btn--primary mono">
                    ${zh ? "檢視作品 →" : "View Work →"}
                  </a>
                </div>
              </div>
            </div>
          `;
        }

        // Architectural Blueprint strip for reserved Ancient Rome slots
        return `
          <div class="cat-strip cat-strip--soon">
            <div class="strip-blueprint-bg" aria-hidden="true"></div>
            <div class="strip-content">
              <div class="strip-eyebrow mono">${esc(ui("status_soon"))}</div>
              <h3 class="strip-title">${esc(t(w.title))}</h3>
              <p class="strip-sub">Unity · Mobile AR · ${zh ? "古羅馬歷史重建" : "Historical 3D Reconstruction"}</p>
            </div>
          </div>
        `;
      }).join("");

      return `
        <section id="cat-${esc(cat.id)}" class="cat-row-section scroll-anchor">
          <div class="cat-row-head">
            <h2 class="cat-row-title">${esc(t(cat.label))}</h2>
          </div>
          <div class="cat-strips ${isDense ? "cat-strips--dense" : ""}" data-strip-row="${esc(cat.id)}">
            ${stripsHtml}
          </div>
        </section>
      `;
    }).join("");

    // Bind silky hover (mouse) / tap-to-expand (iPad/touch) per row
    mount.querySelectorAll("[data-strip-row]").forEach((row) => {
      const strips = Array.from(row.querySelectorAll(".cat-strip"));

      strips.forEach((strip) => {
        strip.addEventListener("pointerenter", (e) => {
          if (e.pointerType !== "mouse") return;
          row.classList.add("has-hover");
          strips.forEach((el) => el.classList.toggle("is-expanded", el === strip));
        });

        strip.addEventListener("focusin", () => {
          if (!strip.matches(":focus-visible")) return;
          row.classList.add("has-hover");
          strips.forEach((el) => el.classList.toggle("is-expanded", el === strip));
        });

        strip.addEventListener("click", (e) => {
          if (e.target.closest("a")) return;
          const href = strip.dataset.workHref;
          const alreadyExpanded = strip.classList.contains("is-expanded");
          if (alreadyExpanded && href) {
            window.location.href = href;
            return;
          }
          row.classList.add("has-hover");
          strips.forEach((el) => el.classList.toggle("is-expanded", el === strip));
        });

        strip.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            const href = strip.dataset.workHref;
            if (href) {
              e.preventDefault();
              window.location.href = href;
            }
          }
        });
      });

      row.addEventListener("pointerleave", (e) => {
        if (e.pointerType !== "mouse") return;
        row.classList.remove("has-hover");
        strips.forEach((el) => el.classList.remove("is-expanded"));
      });
    });
  }

  function bindCopyEmail() {
    const copyBtn = document.getElementById("btn-copy-email");
    if (!copyBtn) return;
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("ghlhow@gmail.com");
        copyBtn.textContent = ui("contact_copied");
        setTimeout(() => { copyBtn.textContent = ui("contact_copy"); }, 1800);
      } catch (_) {}
    });
  }

  function renderAll() {
    window.SiteI18n.applyStatic();
    renderLoupeHero();
    renderCategoryJumpBar();
    renderCategoryRows();
  }

  async function init() {
    window.SiteTheme.renderHeader({ active: "home" });
    window.SiteTheme.renderFooter();
    DATA = await loadData();
    renderAll();
    bindCopyEmail();

    window.addEventListener("langchange", renderAll);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
