/* ==========================================================================
   ChiaHao Liu Portfolio — Reusable Interactive Modules
   Lightbox · Before/After Drag Slider · 4-SKU Configurator · Scroll-Spy
   ========================================================================== */

(function () {
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- Fullscreen Lightbox ---------- */
  const Lightbox = (() => {
    let items = [];
    let index = 0;
    let el, imgEl, capEl, countEl;

    function ensureDom() {
      if (el) return;
      el = document.createElement("div");
      el.className = "lightbox";
      el.id = "site-lightbox";
      el.innerHTML = `
        <div class="lightbox-inner">
          <div class="lightbox-bar">
            <span id="lb-caption" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"></span>
            <div class="lightbox-controls">
              <span id="lb-counter" style="opacity:0.65;"></span>
              <button type="button" class="lb-btn" id="lb-prev" aria-label="Previous">←</button>
              <button type="button" class="lb-btn" id="lb-next" aria-label="Next">→</button>
              <button type="button" class="lb-btn" id="lb-close">ESC ✕</button>
            </div>
          </div>
          <img id="lb-img" class="lightbox-img" src="" alt="" />
        </div>`;
      document.body.appendChild(el);

      imgEl = el.querySelector("#lb-img");
      capEl = el.querySelector("#lb-caption");
      countEl = el.querySelector("#lb-counter");

      el.querySelector("#lb-prev").addEventListener("click", () => step(-1));
      el.querySelector("#lb-next").addEventListener("click", () => step(1));
      el.querySelector("#lb-close").addEventListener("click", close);
      el.addEventListener("click", (e) => {
        if (e.target === el) close();
      });

      window.addEventListener("keydown", (e) => {
        if (!el.classList.contains("is-open")) return;
        if (e.key === "Escape") close();
        else if (e.key === "ArrowLeft") step(-1);
        else if (e.key === "ArrowRight") step(1);
      });
    }

    function render() {
      const cur = items[index];
      if (!cur) return;
      imgEl.src = cur.src;
      imgEl.alt = cur.label || "";
      capEl.textContent = cur.label || "";
      countEl.textContent = `${index + 1} / ${items.length}`;
    }

    function open(list, startIndex = 0) {
      ensureDom();
      items = list;
      index = Math.max(0, Math.min(startIndex, items.length - 1));
      render();
      el.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function step(delta) {
      if (!items.length) return;
      index = (index + delta + items.length) % items.length;
      render();
    }

    function close() {
      if (!el) return;
      el.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    return { open, close };
  })();

  /* ---------- Before / After Drag Slider ---------- */
  function attachDragBehavior(stage, overlay, divider, initialPct = 52) {
    let pct = initialPct;
    let dragging = false;

    function update(nextPct) {
      pct = Math.max(2, Math.min(98, nextPct));
      overlay.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      divider.style.left = `${pct}%`;
      stage.setAttribute("aria-valuenow", String(Math.round(pct)));
    }

    function pctFromClientX(clientX) {
      const r = stage.getBoundingClientRect();
      return ((clientX - r.left) / r.width) * 100;
    }

    stage.addEventListener("pointerdown", (e) => {
      dragging = true;
      stage.setPointerCapture(e.pointerId);
      update(pctFromClientX(e.clientX));
    });
    stage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      update(pctFromClientX(e.clientX));
    });
    stage.addEventListener("pointerup", () => { dragging = false; });
    stage.addEventListener("pointercancel", () => { dragging = false; });
    stage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); update(pct - 4); }
      else if (e.key === "ArrowRight") { e.preventDefault(); update(pct + 4); }
    });

    update(initialPct);
    return { update };
  }

  function renderDragSlider(mountEl, config) {
    const pairs = config.pairs || [];
    if (!pairs.length) return;
    let activeIdx = 0;

    const tabsHtml = pairs.length > 1
      ? `<div class="angle-tabs" style="margin-bottom:14px;">
          ${pairs.map((p, i) => `
            <button type="button" data-pair-idx="${i}" class="angle-btn ${i === 0 ? "is-active" : ""}">
              ${esc(window.SiteI18n.getLang() === "zh" && p.angleZh ? p.angleZh : window.SiteI18n.t(p.angle))}
            </button>`).join("")}
         </div>`
      : "";

    mountEl.innerHTML = `
      ${tabsHtml}
      <div class="compare-stage" tabindex="0" role="slider" aria-label="Before and After Comparison" aria-valuemin="0" aria-valuemax="100" aria-valuenow="52">
        <img class="cmp-right" src="${esc(pairs[0].right)}" alt="${esc(config.rightLabel)}" />
        <div class="compare-overlay">
          <img class="cmp-left" src="${esc(pairs[0].left)}" alt="${esc(config.leftLabel)}" />
        </div>
        <div class="compare-divider" style="left:52%;">
          <div class="compare-knob" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 6 3 12 9 18"></polyline>
              <polyline points="15 6 21 12 15 18"></polyline>
            </svg>
          </div>
        </div>
        <div class="compare-badge compare-badge--l">${esc(config.leftLabel)}</div>
        <div class="compare-badge compare-badge--r">${esc(config.rightLabel)}</div>
      </div>
      <p class="mono" style="font-size:0.74rem;color:var(--site-ink-dim);margin:10px 0 0;">
        ${esc(window.SiteI18n.ui("work_drag_hint"))}
      </p>
    `;

    const stage = mountEl.querySelector(".compare-stage");
    const overlay = mountEl.querySelector(".compare-overlay");
    const divider = mountEl.querySelector(".compare-divider");
    const imgLeft = mountEl.querySelector(".cmp-left");
    const imgRight = mountEl.querySelector(".cmp-right");

    attachDragBehavior(stage, overlay, divider, 52);

    mountEl.querySelectorAll("[data-pair-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeIdx = Number(btn.dataset.pairIdx);
        imgLeft.src = pairs[activeIdx].left;
        imgRight.src = pairs[activeIdx].right;
        mountEl.querySelectorAll("[data-pair-idx]").forEach((b) => {
          b.classList.toggle("is-active", Number(b.dataset.pairIdx) === activeIdx);
        });
      });
    });
  }

  /* ---------- Multi-SKU Colorway Studio Configurator (Espresso Machine) ---------- */
  function renderSkuConfigurator(mountEl, colorways) {
    if (!colorways || !colorways.length) return;
    let mode = "single"; // 'single' | 'split'
    let singleId = colorways[0].id;
    let leftId = colorways[0].id;
    let rightId = colorways[1] ? colorways[1].id : colorways[0].id;

    function skuName(sku) {
      return window.SiteI18n.getLang() === "zh" && sku.nameZh ? `${sku.nameZh} · ${sku.name}` : sku.name;
    }

    function draw() {
      const curSingle = colorways.find((c) => c.id === singleId) || colorways[0];
      const curLeft = colorways.find((c) => c.id === leftId) || colorways[0];
      const curRight = colorways.find((c) => c.id === rightId) || colorways[0];

      const modeControls = `
        <div class="angle-tabs">
          <button type="button" data-sku-mode="single" class="angle-btn ${mode === "single" ? "is-active" : ""}">
            ${esc(window.SiteI18n.ui("work_single_mode"))}
          </button>
          <button type="button" data-sku-mode="split" class="angle-btn ${mode === "split" ? "is-active" : ""}">
            ${esc(window.SiteI18n.ui("work_split_mode"))}
          </button>
        </div>`;

      let selectorHtml = "";
      let stageHtml = "";

      if (mode === "single") {
        selectorHtml = `
          <div class="sku-swatches">
            ${colorways.map((c) => `
              <button type="button" data-pick-single="${c.id}" class="sku-btn ${c.id === singleId ? "is-active" : ""}">
                <span class="sku-dot" style="background:${c.hex};"></span>
                <span>${esc(c.code)} · ${esc(skuName(c))}</span>
                <span style="opacity:0.55;">${esc(c.hex)}</span>
              </button>`).join("")}
          </div>`;

        stageHtml = `
          <div class="sku-stage">
            <img src="${esc(curSingle.src)}" alt="${esc(curSingle.name)}" />
            <div class="compare-badge compare-badge--l">${esc(curSingle.code)} · ${esc(skuName(curSingle))} (${esc(curSingle.hex)})</div>
          </div>`;
      } else {
        selectorHtml = `
          <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="mono" style="font-size:0.7rem;color:var(--site-ink-dim);text-transform:uppercase;">${esc(window.SiteI18n.ui("work_left_sku"))}:</span>
              ${colorways.map((c) => `
                <button type="button" data-pick-left="${c.id}" class="sku-btn ${c.id === leftId ? "is-active" : ""}" style="height:30px;padding:0 9px;">
                  <span class="sku-dot" style="background:${c.hex};"></span><span>${esc(window.SiteI18n.getLang() === "zh" && c.nameZh ? c.nameZh : c.name)}</span>
                </button>`).join("")}
            </div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="mono" style="font-size:0.7rem;color:var(--site-ink-dim);text-transform:uppercase;">${esc(window.SiteI18n.ui("work_right_sku"))}:</span>
              ${colorways.map((c) => `
                <button type="button" data-pick-right="${c.id}" class="sku-btn ${c.id === rightId ? "is-active" : ""}" style="height:30px;padding:0 9px;">
                  <span class="sku-dot" style="background:${c.hex};"></span><span>${esc(window.SiteI18n.getLang() === "zh" && c.nameZh ? c.nameZh : c.name)}</span>
                </button>`).join("")}
            </div>
          </div>`;

        stageHtml = `
          <div class="compare-stage" style="border-radius:0;border:0;box-shadow:none;" tabindex="0" role="slider" aria-label="Split Colorway Compare" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
            <img src="${esc(curRight.src)}" alt="${esc(curRight.name)}" />
            <div class="compare-overlay">
              <img src="${esc(curLeft.src)}" alt="${esc(curLeft.name)}" />
            </div>
            <div class="compare-divider" style="left:50%;">
              <div class="compare-knob" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="9 6 3 12 9 18"></polyline>
                  <polyline points="15 6 21 12 15 18"></polyline>
                </svg>
              </div>
            </div>
            <div class="compare-badge compare-badge--l">${esc(skuName(curLeft))}</div>
            <div class="compare-badge compare-badge--r">${esc(skuName(curRight))}</div>
          </div>`;
      }

      mountEl.innerHTML = `
        <div class="sku-panel">
          <div class="sku-toolbar">
            ${selectorHtml}
            ${modeControls}
          </div>
          ${stageHtml}
        </div>`;

      mountEl.querySelectorAll("[data-sku-mode]").forEach((btn) => {
        btn.addEventListener("click", () => { mode = btn.dataset.skuMode; draw(); });
      });
      mountEl.querySelectorAll("[data-pick-single]").forEach((btn) => {
        btn.addEventListener("click", () => { singleId = btn.dataset.pickSingle; draw(); });
      });
      mountEl.querySelectorAll("[data-pick-left]").forEach((btn) => {
        btn.addEventListener("click", () => { leftId = btn.dataset.pickLeft; draw(); });
      });
      mountEl.querySelectorAll("[data-pick-right]").forEach((btn) => {
        btn.addEventListener("click", () => { rightId = btn.dataset.pickRight; draw(); });
      });

      if (mode === "split") {
        const stage = mountEl.querySelector(".compare-stage");
        const overlay = mountEl.querySelector(".compare-overlay");
        const divider = mountEl.querySelector(".compare-divider");
        attachDragBehavior(stage, overlay, divider, 50);
      }
    }

    draw();
  }

  /* ---------- Sticky Chapter Scroll-Spy ---------- */
  function initScrollSpy(links) {
    if (!links || !links.length) return;
    const sections = links
      .map((a) => ({ a, el: document.getElementById(a.dataset.chapter) }))
      .filter((x) => x.el);

    function update() {
      const y = window.scrollY + 160;
      let activeId = sections[0]?.el.id;
      for (const s of sections) {
        if (s.el.offsetTop <= y) activeId = s.el.id;
      }
      sections.forEach((s) => s.a.classList.toggle("is-active", s.el.id === activeId));
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  window.SiteUI = { esc, Lightbox, renderDragSlider, renderSkuConfigurator, initScrollSpy };
})();
