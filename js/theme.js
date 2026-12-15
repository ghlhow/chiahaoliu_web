/* ==========================================================================
   ChiaHao Liu Portfolio — 6-Palette Theme Switcher & Shared Header / Footer
   ========================================================================== */

(function () {
  const THEME_KEY = "chl_theme";
  const DEFAULT_THEME = "graphite-charcoal";
  const BASE = window.SITE_BASE || "";

  const THEMES = [
    { id: "graphite-charcoal", swatch: "#080C0E", border: "#FECEA8", en: "Dark", zh: "深色" },
    { id: "light", swatch: "#F4F2ED", border: "#999", en: "Light", zh: "淺色" }
  ];

  function getTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    return THEMES.some((th) => th.id === saved) ? saved : DEFAULT_THEME;
  }

  function setTheme(themeId) {
    const valid = THEMES.some((th) => th.id === themeId) ? themeId : DEFAULT_THEME;
    document.documentElement.setAttribute("data-theme", valid);
    localStorage.setItem(THEME_KEY, valid);
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.setTheme === valid);
    });
  }

  // Apply saved theme immediately to avoid flash
  setTheme(getTheme());

  function renderHeader(options = {}) {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;
    const active = options.active || "home";
    const crumb = options.crumb || "";
    const lang = window.SiteI18n.getLang();
    const curTheme = getTheme();

    const themeButtons = THEMES.map((th) => {
      const borderStyle = th.border ? `border:1px solid ${th.border};` : "";
      const label = lang === "zh" ? th.zh : th.en;
      return `
        <button type="button" data-set-theme="${th.id}" class="theme-opt ${curTheme === th.id ? "is-active" : ""}" title="${th.en} / ${th.zh}">
          <span class="theme-swatch" style="background:${th.swatch};${borderStyle}"></span>
          <span class="theme-label">${label}</span>
        </button>`;
    }).join("");

    mount.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <div class="brand-group">
            <a href="${BASE}index.html" class="brand-link">
              <span class="brand-dot" aria-hidden="true"></span>
              <span>ChiaHao Liu</span>
            </a>
            ${crumb ? `<span class="brand-crumb" id="header-crumb">${crumb}</span>` : ""}
          </div>

          <nav class="nav-links" aria-label="Primary Navigation">
            <a href="${BASE}index.html#sec-works" class="${active === "home" || active === "work" ? "is-active" : ""}" data-i18n="nav_works"></a>
            <a href="${BASE}resume.html" class="${active === "resume" ? "is-active" : ""}" data-i18n="nav_resume"></a>
            <a href="${BASE}index.html#sec-contact" data-i18n="nav_contact"></a>
          </nav>

          <div class="header-controls no-scrollbar">
            <div class="lang-toggle" role="group" aria-label="Language">
              <button type="button" data-set-lang="en" class="lang-btn ${lang === "en" ? "is-active" : ""}">EN</button>
              <button type="button" data-set-lang="zh" class="lang-btn ${lang === "zh" ? "is-active" : ""}">繁中</button>
            </div>
            <div class="theme-switcher" role="group" aria-label="Color Theme">
              ${themeButtons}
            </div>
          </div>
        </div>
        <div id="chapter-nav-slot"></div>
      </header>
    `;

    mount.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.addEventListener("click", () => setTheme(btn.dataset.setTheme));
    });
    mount.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SiteI18n.setLang(btn.dataset.setLang);
        updateThemeLabels();
      });
    });

    // Keep Works / Contact active underline synced on homepage scroll & click
    if (active === "home") {
      const worksLink = mount.querySelector('.nav-links a[href*="#sec-works"]');
      const contactLink = mount.querySelector('.nav-links a[href*="#sec-contact"]');
      const contactSec = document.getElementById("sec-contact");

      const setHomeNav = (which) => {
        if (worksLink) worksLink.classList.toggle("is-active", which === "works");
        if (contactLink) contactLink.classList.toggle("is-active", which === "contact");
      };

      const syncHomeNav = () => {
        if (window.location.hash === "#sec-contact") {
          setHomeNav("contact");
          return;
        }
        if (contactSec) {
          const rect = contactSec.getBoundingClientRect();
          const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
          if (rect.top <= window.innerHeight * 0.45 || nearBottom) {
            setHomeNav("contact");
            return;
          }
        }
        setHomeNav("works");
      };

      if (contactLink) contactLink.addEventListener("click", () => setHomeNav("contact"));
      if (worksLink) worksLink.addEventListener("click", () => setHomeNav("works"));
      window.addEventListener("hashchange", syncHomeNav);
      window.addEventListener("scroll", syncHomeNav, { passive: true });
      syncHomeNav();
    }

    window.SiteI18n.applyStatic(mount);
  }

  function updateThemeLabels() {
    const lang = window.SiteI18n.getLang();
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      const th = THEMES.find((x) => x.id === btn.dataset.setTheme);
      const lbl = btn.querySelector(".theme-label");
      if (th && lbl) lbl.textContent = lang === "zh" ? th.zh : th.en;
    });
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-inner">
          <div class="mono" data-i18n="footer_copy"></div>
          <div class="footer-links mono">
            <a href="mailto:ghlhow@gmail.com">ghlhow@gmail.com</a>
            <a href="https://www.linkedin.com/in/chiahaoliu" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="https://ghlhow.artstation.com" target="_blank" rel="noopener noreferrer">ArtStation ↗</a>
            <a href="${BASE}resume.html" data-i18n="nav_resume"></a>
          </div>
        </div>
      </footer>
    `;
    window.SiteI18n.applyStatic(mount);
  }

  window.SiteTheme = { getTheme, setTheme, renderHeader, renderFooter, THEMES };
})();
