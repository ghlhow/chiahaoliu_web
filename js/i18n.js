/* ==========================================================================
   ChiaHao Liu Portfolio — Bilingual i18n Manager (EN default / 繁體中文)
   ========================================================================== */

(function () {
  const STORAGE_KEY = "chl_lang";
  const DEFAULT_LANG = "en";

  const UI = {
    en: {
      nav_works: "Works",
      nav_capabilities: "Capabilities",
      nav_resume: "Resume",
      nav_contact: "Contact",

      hero_eyebrow: "Senior 3D Artist · 10+ Years Experience · Game, Real-Time AR & Commercial CGI",
      hero_title: "Environments, Hard-Surface & Commercial 3D",
      hero_desc: "10+ years across game production, historical 3D reconstruction (Rome, Herculaneum & Pompeii AR), procedural Substance Designer tools, and studio-grade commercial product CGI.",
      hero_cta_works: "Explore Selected Works",
      hero_cta_studio: "Game & Real-Time Track",
      hero_cta_commercial: "Commercial CGI Track",
      hero_cta_resume: "Resume / CV",

      cred_exp_label: "Industry Experience",
      cred_exp_val: "10+ Years · Senior & Lead",
      cred_studios_label: "Studios & Organizations",
      cred_studios_val: "Histoury · UChicago · YOU42 · Kiz",
      cred_edu_label: "Education",
      cred_edu_val: "M.A. Animation, SCAD",
      cred_stack_label: "Core Pipeline",
      cred_stack_val: "Maya · ZBrush · Substance · UE · Unity",

      spot_kicker: "01 / Flagship Spotlight",
      spot_title: "Current Focus & Signature Pillars",
      spot_sub: "Bridging large-scale historical 3D reconstruction for real-time AR with AAA hard-surface modeling and commercial product visualization.",
      spot_badge_prod: "In Production · Reserved Flagship Slot",
      spot_cta_soon: "Breakdowns & Ruins-vs-Reconstruction Sliders Coming Soon",
      spot_cta_open: "Inspect Showcase →",

      gal_kicker: "02 / Dual-Lens Portfolio Gallery",
      gal_title: "Selected Works & Discipline Archive",
      gal_sub: "Switch between audience tracks or browse across all five core disciplines. Every project card highlights its interactive breakdown features.",
      lens_selected: "Selected Works",
      lens_studio: "Game, AR & Real-Time",
      lens_commercial: "Commercial CGI & ArchViz",
      lens_all: "All Works & Archive",
      cat_all: "All Categories",
      status_ready: "Interactive Showcase",
      status_soon: "Coming Soon",
      status_queue: "Migrating from Archive",
      queue_heading: "Archive Migration Roadmap",
      queue_sub: "Additional verified works from chiahaoliu.com scheduled for asset optimization and interactive showcase assembly.",
      empty_works: "No ready showcases in this filter yet — see the scheduled migration roadmap below.",

      cap_kicker: "03 / Dual-Track Capabilities",
      cap_title: "Built for Game Studios & Commercial Brands",
      cap_sub: "Structured pipelines tailored to real-time engine constraints on one hand and high-impact commercial product lookdev on the other.",
      cap_studio_tag: "Track 01 · AAA Game, Film & Real-Time AR",
      cap_studio_title: "Environment, Hard-Surface & Procedural Pipelines",
      cap_studio_items: [
        "Historical 3D reconstruction & modular architecture with trim sheets, baked lighting, and mobile AR draw-call budgets (Unity / Unreal Engine).",
        "Production hard-surface vehicles, weapons, and hero props in Autodesk Maya Sub-D, Blender, and ZBrush with clean game-ready topology and UVs.",
        "Custom procedural Substance 3D Designer (.SBSAR) generators for rapid non-destructive variation across environments and vehicles.",
        "10+ years of Art Direction, Lead Environment Artist oversight, lighting mood calibration, and cross-disciplinary pipeline leadership."
      ],
      cap_comm_tag: "Track 02 · Consumer Brands & Design Agencies",
      cap_comm_title: "Commercial Product CGI & Architectural Visualization",
      cap_comm_items: [
        "Photorealistic studio lookdev for industrial appliances, electronics, cosmetics, and furniture with macro material fidelity.",
        "Interactive multi-colorway / multi-SKU web configurators and split-screen visual comparisons for marketing & e-commerce campaigns.",
        "Real-time architectural exterior & interior visualization in Twinmotion and Unreal Engine Path Tracing.",
        "Live-action 3D camera tracking and VFX compositing in Adobe After Effects."
      ],

      exp_kicker: "04 / Career Snapshot",
      exp_title: "Industry Experience & Leadership",
      exp_sub: "Hands-on production craftsmanship paired with Art Direction and Lead Environment experience.",
      exp_full_btn: "View Full Printable Resume →",

      contact_kicker: "05 / Contact & Inquiries",
      contact_title: "Available for Senior Roles & Commercial CGI Commissions",
      contact_sub: "Open to Senior/Lead 3D Artist opportunities (Game, AR/VR, Film) and commercial 3D product or architectural visualization projects.",
      contact_direct: "Direct Channels",
      contact_copy: "Copy Email",
      contact_copied: "Copied!",
      contact_form_title: "Project / Role Inquiry",
      form_name: "Your Name",
      form_email: "Email Address",
      form_track: "Inquiry Type",
      form_track_studio: "Game / Real-Time / AR Studio Opportunity",
      form_track_comm: "Commercial Product CGI / ArchViz Commission",
      form_track_other: "General Collaboration / Other",
      form_msg: "Message",
      form_send: "Open Email Draft →",
      form_hint: "Opens your mail client pre-addressed to ghlhow@gmail.com (Formspree backend can be connected upon launch).",

      work_back: "← All Works",
      work_prev: "Previous Work",
      work_next: "Next Work",
      work_watch_yt: "Watch on YouTube ↗",
      work_open_sf: "Open on Sketchfab ↗",
      work_drag_hint: "Drag horizontally or use ← / → arrow keys to compare",
      work_single_mode: "Single SKU View",
      work_split_mode: "Split Compare Mode",
      work_left_sku: "Left SKU",
      work_right_sku: "Right SKU",
      work_click_zoom: "Click any render to inspect fullscreen",
      work_not_found: "Project not found. Return to the homepage gallery.",

      resume_kicker: "Curriculum Vitae",
      resume_print: "Print / Save PDF",
      resume_download: "Download Original PDF ↗",
      resume_summary_title: "Professional Summary",
      resume_skills_title: "Core Skills & Toolchain",
      resume_exp_title: "Professional Experience",
      resume_edu_title: "Education & Eligibility",

      footer_copy: "© 2026 ChiaHao Liu · Senior 3D Artist"
    },

    zh: {
      nav_works: "作品集",
      nav_capabilities: "專業能力",
      nav_resume: "履歷",
      nav_contact: "聯絡合作",

      hero_eyebrow: "資深 3D 美術師 · 10+ 年業界經驗 · 遊戲、即時 AR 與商業 CGI",
      hero_title: "環境場景、硬表面與商業 3D 視覺",
      hero_desc: "擁有超過 10 年遊戲與即時互動製作經驗，涵蓋古羅馬（Rome、Herculaneum 與 Pompeii）即時 AR 歷史 3D 重建、硬表面載具建模、Substance 3D Designer 程序化材質工具，以及影棚級商業產品視覺。",
      hero_cta_works: "瀏覽精選代表作",
      hero_cta_studio: "遊戲與即時引擎軌道",
      hero_cta_commercial: "商業 CGI 視覺軌道",
      hero_cta_resume: "查看完整履歷",

      cred_exp_label: "業界年資",
      cred_exp_val: "10+ 年 · 資深與主美經歷",
      cred_studios_label: "合作工作室與機構",
      cred_studios_val: "Histoury · 芝加哥大學 · YOU42 · Kiz",
      cred_edu_label: "學歷背景",
      cred_edu_val: "SCAD 動畫藝術碩士 (M.A.)",
      cred_stack_label: "核心工具鏈",
      cred_stack_val: "Maya · ZBrush · Substance · UE · Unity",

      spot_kicker: "01 / 旗艦焦點展區",
      spot_title: "最新主軸與代表支柱",
      spot_sub: "串聯最新古羅馬即時 AR 歷史 3D 重建、AAA 級硬表面載具管線，以及高質感商業產品視覺。",
      spot_badge_prod: "製作籌備中 · 旗艦預留展位",
      spot_cta_soon: "完整模組拆解與「遺址 ↔ 復原」拖拽對比即將上線",
      spot_cta_open: "檢視完整作品頁 →",

      gal_kicker: "02 / 雙軌作品畫廊",
      gal_title: "精選作品與五大類索引",
      gal_sub: "可依受眾視角快速分流，或按五大專業領域精準篩選；每張作品卡皆標示其互動拆解亮點。",
      lens_selected: "精選代表作",
      lens_studio: "遊戲、AR 與即時引擎",
      lens_commercial: "商業產品與空間 CGI",
      lens_all: "全部作品與歸檔",
      cat_all: "全部分類",
      status_ready: "互動展示頁已就緒",
      status_soon: "籌備中",
      status_queue: "舊站遷移排程中",
      queue_heading: "舊站作品遷移與歸檔清單",
      queue_sub: "以下為 chiahaoliu.com 盤點收錄之既有作品，將分批完成高清壓縮與互動展示頁組裝。",
      empty_works: "此篩選分類之正式互動頁正陸續遷移中，詳見下方排程清單。",

      cap_kicker: "03 / 雙軌專業能力",
      cap_title: "兼顧遊戲工作室管線與商業品牌視覺",
      cap_sub: "一面深耕即時引擎效能與模組化場景標準，一面提供商業廣告級物理質感與互動展示方案。",
      cap_studio_tag: "軌道 01 · 遊戲、影視與即時 AR 工作室",
      cap_studio_title: "環境場景、硬表面資產與程序化管線",
      cap_studio_items: [
        "古羅馬歷史建築 3D 重建與模組化場景製作，精通 Trim Sheet、燈光烘焙與 Unity / Unreal 行動端效能預算控管。",
        "使用 Autodesk Maya Sub-D、Blender 與 ZBrush 打造遊戲級載具、硬表面道具與乾淨拓撲布線／UV 拆分。",
        "開發客製化 Substance 3D Designer（.SBSAR）參數化材質工具，大幅提升大場景與多塗裝資產迭代效率。",
        "具備 10+ 年 Art Direction、Lead Environment Artist 與跨部門管線協作領導經驗。"
      ],
      cap_comm_tag: "軌道 02 · 消費品牌與工業設計團隊",
      cap_comm_title: "商業產品 3D CGI 與建築空間表現",
      cap_comm_items: [
        "專精家電、消費電子、美妝與家具之影棚級物理材質調校（Lookdev）與微距工業細節表現。",
        "提供網頁端多配色／多 SKU 互動切換器與雙色同框對比模組，直接賦能產品行銷與電商頁面。",
        "運用 Twinmotion 與 Unreal Engine 路徑追蹤（Path Tracing）製作高寫實室內外建築空間視覺。",
        "支援 Adobe After Effects 實拍鏡頭 3D 追蹤與商業 VFX 合成。"
      ],

      exp_kicker: "04 / 職涯摘要",
      exp_title: "業界實戰與領導履歷",
      exp_sub: "結合一線高精度資產製作與跨團隊美術指導經驗。",
      exp_full_btn: "檢視完整可列印履歷 →",

      contact_kicker: "05 / 聯絡與合作洽詢",
      contact_title: "歡迎工作室資深職缺與商業 CGI 專案邀約",
      contact_sub: "開放洽談遊戲／AR／即時互動資深 3D 美術職位（全職或合約），以及商業產品與建築空間 3D 視覺委託。",
      contact_direct: "直接聯絡方式",
      contact_copy: "複製信箱",
      contact_copied: "已複製！",
      contact_form_title: "專案／職缺洽詢表單",
      form_name: "您的姓名",
      form_email: "聯絡信箱",
      form_track: "洽詢類型",
      form_track_studio: "遊戲／即時引擎／AR 工作室職缺合作",
      form_track_comm: "商業產品 CGI／建築空間視覺委託",
      form_track_other: "一般交流或其他合作",
      form_msg: "需求說明",
      form_send: "開啟寄信草稿 →",
      form_hint: "點擊後將自動帶入內容並開啟寄送至 ghlhow@gmail.com 之郵件（上線後可一鍵串接 Formspree 免後端表單）。",

      work_back: "← 返回作品集",
      work_prev: "上一個作品",
      work_next: "下一個作品",
      work_watch_yt: "於 YouTube 觀看 ↗",
      work_open_sf: "於 Sketchfab 開啟 ↗",
      work_drag_hint: "水平拖曳滑塊，或使用鍵盤 ← / → 方向鍵進行對比",
      work_single_mode: "單色高清模式",
      work_split_mode: "雙色並排對比",
      work_left_sku: "左側配色",
      work_right_sku: "右側配色",
      work_click_zoom: "點擊任意渲染圖可全螢幕高畫質檢視",
      work_not_found: "找不到對應作品，請返回首頁作品畫廊。",

      resume_kicker: "個人履歷",
      resume_print: "列印 / 另存 PDF",
      resume_download: "下載原始 PDF 履歷 ↗",
      resume_summary_title: "專業簡介",
      resume_skills_title: "核心專長與工具鏈",
      resume_exp_title: "專業工作經歷",
      resume_edu_title: "學歷與工作資格",

      footer_copy: "© 2026 ChiaHao Liu · 資深 3D 美術師"
    }
  };

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "zh" || saved === "en" ? saved : DEFAULT_LANG;
  }

  function setLang(lang) {
    const next = lang === "zh" ? "zh" : "en";
    localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next === "zh" ? "zh-Hant" : "en";
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.setLang === next);
    });
    applyStatic();
    window.dispatchEvent(new CustomEvent("langchange", { detail: { lang: next } }));
  }

  function t(val) {
    if (val == null) return "";
    if (typeof val === "string") return val;
    const lang = getLang();
    return val[lang] ?? val.en ?? "";
  }

  function ui(key) {
    const lang = getLang();
    return (UI[lang] && UI[lang][key]) ?? UI.en[key] ?? key;
  }

  function applyStatic(root = document) {
    root.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const val = ui(key);
      if (typeof val === "string") el.textContent = val;
    });
    root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      const val = ui(key);
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });
  }

  window.SiteI18n = { getLang, setLang, t, ui, applyStatic };
})();
