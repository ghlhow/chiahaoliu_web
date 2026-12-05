/* ==========================================================================
   ChiaHao Liu Portfolio — Homepage Controller (index.html)
   Spotlight · Dual-Lens + 5-Category Filter · Capabilities · Experience · Contact
   ========================================================================== */

(function () {
  const { esc } = window.SiteUI;
  const { t, ui } = window.SiteI18n;

  let DATA = null;
  let activeLens = "selected"; // 'selected' | 'studio' | 'commercial' | 'all'
  let activeCat = "all";       // 'all' | 'environments' | 'hard-surface' | 'commercial' | 'materials' | 'characters'

  const EXPERIENCE_SNAPSHOT = [
    {
      period: "Mar 2025 – Present",
      org: { en: "Histoury Inc. — Remote", zh: "Histoury Inc. — 遠端" },
      role: { en: "3D Generalist · Ancient Rome Mobile AR", zh: "3D 全才美術 · 古羅馬行動 AR 歷史重建" },
      summary: {
        en: "Hands-on production of mobile AR environments and props reconstructing ancient Rome, Herculaneum & Pompeii in Unity—modular assets, trim sheets, baked lighting, and strict mobile draw-call budgets.",
        zh: "負責古羅馬（Rome、Herculaneum 與 Pompeii）行動端 AR 歷史環境與道具製作，於 Unity 實作模組化建築套件、Trim Sheet、貼圖烘焙與嚴格的行動端效能與記憶體優化。"
      }
    },
    {
      period: "Jan 2022 – Nov 2024",
      org: { en: "Weston Game Lab / University of Chicago", zh: "芝加哥大學 Weston Game Lab" },
      role: { en: "Contract 3D Artist · Visual Effects & Art Director", zh: "合約 3D 美術 · 視覺特效與美術指導" },
      summary: {
        en: "Led art direction, environment lookdev, lighting mood, VFX pipelines (Unreal Engine, Maya, ZBrush), and stylized character production across interactive game projects.",
        zh: "主導多款互動遊戲之美術風格規範、環境燈光氛圍、即時 VFX（Unreal Engine、Maya、ZBrush）與風格化角色資產管線。"
      }
    },
    {
      period: "Jun 2022 – Jul 2024",
      org: { en: "YOU42 — Charleston, SC", zh: "YOU42 — 美國南卡查爾斯頓" },
      role: { en: "Visual Effects & Art Director", zh: "視覺特效與美術總監" },
      summary: {
        en: "Directed 3D art direction, visual effects, and animation pipelines using Unreal Engine, Maya, and ZBrush across multi-disciplinary teams.",
        zh: "統籌 3D 美術指導、動畫與視覺特效管線（Unreal Engine、Maya、ZBrush），確保跨團隊風格一致與如期交付。"
      }
    },
    {
      period: "Feb 2009 – Feb 2017",
      org: { en: "YOU42 / Kiz Studios — Charleston, SC", zh: "YOU42 / Kiz Studios — 美國南卡查爾斯頓" },
      role: { en: "Lead Environment Artist / 3D Modeler", zh: "首席環境美術師 / 3D 模型師" },
      summary: {
        en: "Led environment and prop production from pre-production through shipped game releases (including Might & Mayhem), spanning high-poly ZBrush sculpts to optimized low-poly game meshes.",
        zh: "主導多款商業遊戲（含《Might & Mayhem》）自前期到發行的環境與道具管線，涵蓋 ZBrush 高模雕刻、法線烘焙與即時引擎低模優化。"
      }
    }
  ];

  async function loadData() {
    try {
      const res = await fetch("projects.json");
      if (res.ok) return await res.json();
    } catch (_) {
      // Fallback for file:// browsing
    }
    if (window.PORTFOLIO_DATA) return window.PORTFOLIO_DATA;
    throw new Error("Unable to load projects.json");
  }

  function renderSpotlight() {
    const mount = document.getElementById("spotlight-mount");
    if (!mount || !DATA) return;

    const primary = DATA.works.find((w) => w.spotlight === "primary") || DATA.works[0];
    const sec1 = DATA.works.find((w) => w.spotlight === "secondary-1");
    const sec2 = DATA.works.find((w) => w.spotlight === "secondary-2");

    const primaryHtml = `
      <article class="blueprint-card">
        <div class="blueprint-top">
          <span class="status-pill"><span class="status-dot"></span><span>${esc(ui("spot_badge_prod"))}</span></span>
          <span class="mono" style="font-size:0.74rem;color:var(--site-ink-dim);">01–03 / ROME · HERCULANEUM · POMPEII</span>
        </div>

        <div class="blueprint-body">
          <p class="mono" style="font-size:0.74rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--site-accent);margin:0 0 8px;">
            ${esc(t(primary.categoryLabel))}
          </p>
          <h3 style="margin:0;font-size:clamp(1.45rem,2.5vw,2.05rem);font-weight:600;letter-spacing:-0.025em;line-height:1.15;">
            ${esc(t(primary.title))}
          </h3>
          <p style="margin:12px 0 0;font-size:0.92rem;color:var(--site-ink-muted);max-width:560px;line-height:1.65;">
            ${esc(t(primary.summary))}
          </p>

          <div class="blueprint-specs">
            <div>
              <div class="meta-label">${window.SiteI18n.getLang() === "zh" ? "三大歷史章節" : "3 Major Chapters"}</div>
              <div class="meta-value">Rome · Herculaneum · Pompeii</div>
            </div>
            <div>
              <div class="meta-label">${window.SiteI18n.getLang() === "zh" ? "場景結構" : "Scene Structure"}</div>
              <div class="meta-value">${window.SiteI18n.getLang() === "zh" ? "每大項含多個歷史地標" : "Multiple Locations Each"}</div>
            </div>
            <div>
              <div class="meta-label">${window.SiteI18n.getLang() === "zh" ? "目標引擎" : "Target Engine"}</div>
              <div class="meta-value">Unity · Mobile AR</div>
            </div>
          </div>

          <div style="margin-top:20px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
            <div class="work-tools" style="padding-top:0;margin-top:0;">
              ${primary.tools.map((tool) => `<span class="tool-chip">${esc(tool)}</span>`).join("")}
            </div>
            <span class="mono" style="font-size:0.74rem;color:var(--site-accent);">${esc(ui("spot_cta_soon"))}</span>
          </div>
        </div>
      </article>
    `;

    function sideCard(w) {
      if (!w) return "";
      return `
        <a href="work.html?id=${encodeURIComponent(w.id)}" class="spot-card">
          <img src="${esc(w.cover)}" alt="${esc(t(w.title))}" loading="lazy" />
          <div class="spot-scrim"></div>
          <div class="spot-content">
            <div class="mono" style="font-size:0.7rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--site-hero-accent);margin-bottom:4px;">
              ${esc(t(w.categoryLabel))}
            </div>
            <div style="font-size:1.25rem;font-weight:600;letter-spacing:-0.02em;">${esc(t(w.title))}</div>
            <div style="margin-top:8px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${(w.badges || []).slice(0, 2).map((b) => `<span class="work-badge">${esc(t(b))}</span>`).join("")}
              </div>
              <span class="mono" style="font-size:0.74rem;color:var(--site-hero-accent);">${esc(ui("spot_cta_open"))}</span>
            </div>
          </div>
        </a>
      `;
    }

    mount.innerHTML = `
      <div class="spotlight-grid">
        ${primaryHtml}
        <div class="spotlight-side">
          ${sideCard(sec1)}
          ${sideCard(sec2)}
        </div>
      </div>
    `;
  }

  function matchesLens(item, lens) {
    if (lens === "selected") return item.status === "ready" || item.status === "coming-soon" || item.tier === "flagship" || item.featured;
    if (lens === "studio") return item.track === "studio" || item.track === "both";
    if (lens === "commercial") return item.track === "commercial" || item.track === "both";
    return true;
  }

  function renderFilters() {
    const lensMount = document.getElementById("lens-bar");
    const catMount = document.getElementById("cat-bar");
    if (!lensMount || !catMount || !DATA) return;

    const allCombined = [...DATA.works, ...(DATA.migrationQueue || [])];
    const lenses = [
      { id: "selected", label: ui("lens_selected"), count: DATA.works.length },
      { id: "studio", label: ui("lens_studio"), count: allCombined.filter((w) => matchesLens(w, "studio")).length },
      { id: "commercial", label: ui("lens_commercial"), count: allCombined.filter((w) => matchesLens(w, "commercial")).length },
      { id: "all", label: ui("lens_all"), count: allCombined.length }
    ];

    lensMount.innerHTML = lenses.map((l) => `
      <button type="button" data-lens="${l.id}" class="lens-btn ${activeLens === l.id ? "is-active" : ""}">
        <span>${esc(l.label)}</span>
        <span class="mono pill-count">(${l.count})</span>
      </button>
    `).join("");

    lensMount.querySelectorAll("[data-lens]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeLens = btn.dataset.lens;
        renderFilters();
        renderGallery();
      });
    });

    const poolForCounts = activeLens === "selected"
      ? DATA.works
      : allCombined.filter((w) => matchesLens(w, activeLens));

    const catButtons = [
      { id: "all", code: "00", label: ui("cat_all"), count: poolForCounts.length },
      ...DATA.categories.map((c) => ({
        id: c.id,
        code: c.code,
        label: t(c.short),
        count: poolForCounts.filter((w) => w.category === c.id).length
      }))
    ];

    catMount.innerHTML = catButtons.map((c) => `
      <button type="button" data-cat="${c.id}" class="cat-pill ${activeCat === c.id ? "is-active" : ""}">
        ${c.id !== "all" ? `<span style="opacity:0.6;">${esc(c.code)}</span>` : ""}
        <span>${esc(c.label)}</span>
        <span class="pill-count">${c.count}</span>
      </button>
    `).join("");

    catMount.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        renderFilters();
        renderGallery();
      });
    });
  }

  function renderGallery() {
    const grid = document.getElementById("work-grid");
    const queueWrap = document.getElementById("queue-mount");
    if (!grid || !queueWrap || !DATA) return;

    const visibleWorks = DATA.works.filter((w) => {
      const okLens = matchesLens(w, activeLens);
      const okCat = activeCat === "all" || w.category === activeCat;
      return okLens && okCat;
    });

    if (!visibleWorks.length) {
      grid.innerHTML = `
        <div class="surface-card" style="grid-column:1 / -1;padding:28px;text-align:center;color:var(--site-ink-muted);font-size:0.9rem;">
          ${esc(ui("empty_works"))}
        </div>`;
    } else {
      grid.innerHTML = visibleWorks.map((w) => {
        const isReady = w.status === "ready";
        const tagOpen = isReady
          ? `<a href="work.html?id=${encodeURIComponent(w.id)}" class="work-card">`
          : `<article class="work-card work-card--placeholder">`;
        const tagClose = isReady ? `</a>` : `</article>`;

        const thumbHtml = isReady
          ? `<div class="work-thumb">
              <img src="${esc(w.cover)}" alt="${esc(t(w.title))}" loading="lazy" />
              <div class="work-badges">
                ${(w.badges || []).slice(0, 3).map((b) => `<span class="work-badge">${esc(t(b))}</span>`).join("")}
              </div>
             </div>`
          : `<div class="work-thumb work-thumb--blueprint">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span class="status-pill"><span class="status-dot"></span><span>${esc(ui("status_soon"))}</span></span>
                <span class="mono" style="font-size:0.7rem;color:var(--site-ink-dim);">WORK ${esc(w.code)}</span>
              </div>
              <div>
                <div class="mono" style="font-size:0.72rem;color:var(--site-accent);margin-bottom:4px;">RESERVED FLAGSHIP SLOT</div>
                <div style="font-size:0.86rem;color:var(--site-ink-muted);">${esc(t(w.subtitle))}</div>
              </div>
             </div>`;

        return `
          ${tagOpen}
            ${thumbHtml}
            <div class="work-card-body">
              <div class="work-card-meta">
                <span>${esc(t(w.categoryLabel))}</span>
                <span style="color:var(--site-ink-dim);">${esc(w.code)}</span>
              </div>
              <h3 class="work-card-title">${esc(t(w.title))}</h3>
              <p class="work-card-sub">${esc(t(w.summary))}</p>
              <div class="work-tools">
                ${(w.tools || []).slice(0, 4).map((tool) => `<span class="tool-chip">${esc(tool)}</span>`).join("")}
              </div>
            </div>
          ${tagClose}
        `;
      }).join("");
    }

    // Show archive migration roadmap when viewing All Works, a specific non-selected lens, or categories 01/03/04/05
    const showQueue = activeLens !== "selected" || activeCat === "materials" || activeCat === "characters" || activeCat === "environments" || activeCat === "commercial";
    const queueItems = (DATA.migrationQueue || []).filter((item) => {
      const okLens = activeLens === "selected" ? true : matchesLens(item, activeLens);
      const okCat = activeCat === "all" || item.category === activeCat;
      return okLens && okCat;
    });

    if (showQueue && queueItems.length) {
      queueWrap.innerHTML = `
        <div class="queue-panel">
          <div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:10px;">
            <div>
              <div class="mono" style="font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--site-accent);">${esc(ui("status_queue"))} (${queueItems.length})</div>
              <h3 style="margin:4px 0 0;font-size:1.1rem;font-weight:600;">${esc(ui("queue_heading"))}</h3>
              <p style="margin:4px 0 0;font-size:0.84rem;color:var(--site-ink-muted);">${esc(ui("queue_sub"))}</p>
            </div>
          </div>
          <div class="queue-grid">
            ${queueItems.map((q) => {
              const cat = DATA.categories.find((c) => c.id === q.category);
              return `
                <div class="queue-row">
                  <div>
                    <div class="mono" style="font-size:0.68rem;color:var(--site-accent);text-transform:uppercase;">
                      ${cat ? `${esc(cat.code)} ${esc(t(cat.short))}` : ""} · ${esc(q.tier)}
                    </div>
                    <div class="queue-title">${esc(t(q.title))}</div>
                    <div class="queue-note">${esc(t(q.note))}</div>
                  </div>
                  <div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:flex-end;max-width:190px;">
                    ${(q.tools || []).slice(0, 2).map((tl) => `<span class="tool-chip">${esc(tl)}</span>`).join("")}
                  </div>
                </div>`;
            }).join("")}
          </div>
        </div>
      `;
    } else {
      queueWrap.innerHTML = "";
    }
  }

  function renderCapabilities() {
    const mount = document.getElementById("cap-mount");
    if (!mount) return;
    const studioItems = ui("cap_studio_items");
    const commItems = ui("cap_comm_items");

    mount.innerHTML = `
      <div class="cap-grid">
        <article class="cap-card">
          <div class="mono" style="font-size:0.72rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--site-accent);">
            ${esc(ui("cap_studio_tag"))}
          </div>
          <h3 style="margin:8px 0 0;font-size:1.25rem;font-weight:600;">${esc(ui("cap_studio_title"))}</h3>
          <ul class="cap-list">
            ${studioItems.map((txt) => `<li><span class="cap-bullet"></span><span>${esc(txt)}</span></li>`).join("")}
          </ul>
        </article>

        <article class="cap-card">
          <div class="mono" style="font-size:0.72rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--site-accent);">
            ${esc(ui("cap_comm_tag"))}
          </div>
          <h3 style="margin:8px 0 0;font-size:1.25rem;font-weight:600;">${esc(ui("cap_comm_title"))}</h3>
          <ul class="cap-list">
            ${commItems.map((txt) => `<li><span class="cap-bullet"></span><span>${esc(txt)}</span></li>`).join("")}
          </ul>
        </article>
      </div>
    `;
  }

  function renderExperience() {
    const mount = document.getElementById("exp-mount");
    if (!mount) return;
    mount.innerHTML = `
      <div class="timeline-list">
        ${EXPERIENCE_SNAPSHOT.map((item) => `
          <article class="timeline-item">
            <div>
              <div class="timeline-period">${esc(item.period)}</div>
              <div class="timeline-org">${esc(t(item.org))}</div>
            </div>
            <div>
              <h3 class="timeline-role">${esc(t(item.role))}</h3>
              <p style="margin:8px 0 0;font-size:0.88rem;color:var(--site-ink-muted);line-height:1.6;">
                ${esc(t(item.summary))}
              </p>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function bindHeroTrackButtons() {
    document.querySelectorAll("[data-jump-lens]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeLens = btn.dataset.jumpLens;
        activeCat = "all";
        renderFilters();
        renderGallery();
        const target = document.getElementById("sec-works");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function bindContactForm() {
    const copyBtn = document.getElementById("btn-copy-email");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText("ghlhow@gmail.com");
          const prev = copyBtn.textContent;
          copyBtn.textContent = ui("contact_copied");
          setTimeout(() => { copyBtn.textContent = ui("contact_copy"); }, 1800);
        } catch (_) {}
      });
    }

    const form = document.getElementById("contact-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = form.querySelector("#f-name").value.trim();
        const email = form.querySelector("#f-email").value.trim();
        const track = form.querySelector("#f-track").value;
        const msg = form.querySelector("#f-msg").value.trim();
        const subject = encodeURIComponent(`[Portfolio Inquiry - ${track}] from ${name || "Visitor"}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTrack: ${track}\n\n${msg}`);
        window.location.href = `mailto:ghlhow@gmail.com?subject=${subject}&body=${body}`;
      });
    }
  }

  function renderAll() {
    window.SiteI18n.applyStatic();
    renderSpotlight();
    renderFilters();
    renderGallery();
    renderCapabilities();
    renderExperience();
  }

  async function init() {
    window.SiteTheme.renderHeader({ active: "home" });
    window.SiteTheme.renderFooter();
    DATA = await loadData();
    renderAll();
    bindHeroTrackButtons();
    bindContactForm();

    window.addEventListener("langchange", renderAll);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
