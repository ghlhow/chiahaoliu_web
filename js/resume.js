/* ==========================================================================
   ChiaHao Liu Portfolio — Bilingual Printable Resume Controller (resume.html)
   Migrated from Chia_Hao_Liu_Resume.pdf (phone redacted on public HTML)
   ========================================================================== */

(function () {
  const { esc } = window.SiteUI;
  const { t, ui } = window.SiteI18n;

  const RESUME = {
    headline: {
      en: "3D Environment / Prop Artist · Art Direction · Game & Real-Time Applications",
      zh: "3D 環境／道具美術師 · 美術指導 · 遊戲與即時互動應用"
    },
    location: {
      en: "Charleston, SC · Eligible to work in the U.S.",
      zh: "美國南卡羅來納州查爾斯頓（Charleston, SC）· 具備美國合法工作資格"
    },
    summary: {
      en: "Versatile 3D Artist with 15+ years of experience specializing in environment art, prop creation, and set dressing for games and real-time applications. Highly proficient across the full 3D pipeline—from modeling and texturing to lighting and engine integration (Unity & Unreal Engine). Known for strong visual judgment, production efficiency, and collaborative leadership. Experienced in both hands-on asset creation and art direction.",
      zh: "擁有超過 15 年業界資歷的全方位 3D 美術師，專精遊戲與即時互動應用的環境美術、硬表面道具製作與場景佈置。熟悉完整 3D 生產管線——涵蓋建模、貼圖材質、燈光氛圍營造到即時引擎整合（Unity & Unreal Engine），兼具高精度實作能力與跨部門美術指導的領導經驗。"
    },
    skillGroups: [
      {
        title: { en: "3D Art & Production", zh: "3D 美術與製作管線" },
        items: {
          en: [
            "Environment & Prop Modeling (Hard-Surface / Stylized / Realistic)",
            "Set Dressing, Lighting & Visual Polish",
            "PBR Texturing & Procedural Material Creation",
            "High-Poly to Low-Poly Workflow & Normal Baking",
            "UV Layout, Trim Sheets & Mobile Optimization",
            "Art Direction & Visual Consistency"
          ],
          zh: [
            "環境場景與道具建模（硬表面／風格化／寫實）",
            "場景佈置、燈光氛圍調校與視覺精修",
            "PBR 物理貼圖與程序化材質生成器開發",
            "高模雕刻轉低模與法線烘焙流程（High-to-Low Poly）",
            "UV 佈局、Trim Sheet 與行動端效能優化",
            "美術風格指導（Art Direction）與品質控管"
          ]
        }
      },
      {
        title: { en: "Engines & Software Toolchain", zh: "即時引擎與軟體工具鏈" },
        items: {
          en: [
            "Real-Time Engines: Unity, Unreal Engine, Twinmotion",
            "Modeling & Sculpting: Autodesk Maya, Blender, ZBrush",
            "Materials & Lookdev: Substance 3D Painter, Substance 3D Designer",
            "Compositing & 3D Presentation: Adobe After Effects, Sketchfab",
            "Communication: Bilingual in English & Mandarin Chinese (game localization support)"
          ],
          zh: [
            "即時引擎：Unity、Unreal Engine、Twinmotion",
            "建模與雕刻：Autodesk Maya、Blender、ZBrush",
            "材質與外觀開發：Substance 3D Painter、Substance 3D Designer",
            "合成與 3D 展示：Adobe After Effects、Sketchfab",
            "雙語溝通：中英雙語與遊戲在地化協作支援"
          ]
        }
      }
    ],
    experience: [
      {
        period: "Mar 2025 – Present",
        company: { en: "Histoury Inc. — Remote", zh: "Histoury Inc. — 遠端" },
        role: { en: "3D Artist", zh: "3D 美術師（3D Artist）" },
        bullets: {
          en: [
            "Hands-on production of mobile AR environments and props focused on historical reconstruction of ancient Rome, Herculaneum, and Pompeii.",
            "Modeling and optimizing modular environment assets within strict mobile performance budgets.",
            "Creating efficient trim sheets, texture bakes, and UV layouts tailored for AR workflows.",
            "Implementing assets in Unity, placing NPCs with existing animations, and managing scene layout.",
            "Actively balancing visual fidelity, draw calls, and memory constraints for mobile devices."
          ],
          zh: [
            "實作古羅馬（Rome、Herculaneum 與 Pompeii）歷史重建題材之行動端 AR 環境與建築道具。",
            "在嚴格的行動端效能預算內，設計並優化模組化環境建築資產。",
            "針對 AR 工作流程製作高效 Trim Sheet、法線與貼圖烘焙及 UV 佈局。",
            "在 Unity 中整合資產、配置既有動畫 NPC 並管理整體場景配置。",
            "持續在視覺擬真度、Draw Call 與行動裝置記憶體限制之間取得最佳平衡。"
          ]
        }
      },
      {
        period: "Jan 2022 – Nov 2024",
        company: { en: "Weston Game Lab / University of Chicago", zh: "芝加哥大學 Weston Game Lab" },
        role: { en: "Contract 3D Artist / Visual Effects & Art Direction", zh: "合約 3D 美術師／視覺特效與美術風格指導" },
        bullets: {
          en: [
            "Led art direction and set visual style standards across multiple game and interactive projects.",
            "Defined environment look, lighting mood, and visual consistency for real-time experiences.",
            "Directed visual effects production using Unreal Engine and Maya.",
            "Reviewed and guided 3D assets to ensure quality, performance, and style alignment.",
            "Collaborated with designers, engineers, and artists to streamline pipelines and improve production efficiency."
          ],
          zh: [
            "主導多款遊戲與互動體驗專案的美術風格方向，並制定視覺品質標準。",
            "制定即時互動場景的視覺基調、燈光氛圍與風格一致性。",
            "運用 Unreal Engine 與 Maya 統籌視覺特效製作。",
            "審核並指導 3D 資產製作，確保畫質、效能與美術風格完全對齊。",
            "與企劃、工程師及美術團隊緊密協作，優化管線並提升製作效率。"
          ]
        }
      },
      {
        period: "Jun 2022 – Jul 2024",
        company: { en: "YOU42 — Charleston, SC", zh: "YOU42 — 美國南卡查爾斯頓" },
        role: { en: "Visual Effects & Art Direction", zh: "視覺特效與美術風格指導" },
        bullets: {
          en: [
            "Directed visual effects and animation using Unreal Engine, Maya, and ZBrush.",
            "Guided 3D art direction and visual style, ensuring stylistic consistency across projects.",
            "Developed advanced visual effects techniques to elevate project quality.",
            "Collaborated closely with cross-disciplinary teams to improve efficiency and meet production deadlines."
          ],
          zh: [
            "使用 Unreal Engine、Maya 與 ZBrush 統籌視覺特效與動畫製作。",
            "主導 3D 美術風格方向，維繫跨專案的整體視覺風格一致性。",
            "研發進階視覺特效技術以全面提升成品品質。",
            "與跨領域團隊密切配合，確保高效率交付並如期達成里程碑。"
          ]
        }
      },
      {
        period: "Oct 2015 – May 2022",
        company: { en: "Yu Yin International — Charleston, SC", zh: "Yu Yin International — 美國南卡查爾斯頓" },
        role: { en: "Marketing / Advertising Director", zh: "行銷與廣告總監" },
        bullets: {
          en: [
            "Developed and executed brand and visual strategies across marketing and advertising campaigns.",
            "Led overall visual direction for media, digital, and promotional content.",
            "Managed creative production pipelines and ensured consistent visual standards.",
            "Bridged creative vision with business goals through cross-team collaboration."
          ],
          zh: [
            "規劃並執行跨媒體行銷與廣告專案之品牌與視覺策略。",
            "主導數位媒體與商業宣傳內容的整體視覺方向。",
            "管理創意製作流程並維持一致的品牌視覺標準。",
            "透過跨部門協作將創意願景精準轉化為具體的商業成果。"
          ]
        }
      },
      {
        period: "Feb 2009 – Feb 2017",
        company: { en: "Kiz Studios (now YOU42) — Charleston, SC", zh: "Kiz Studios（現 YOU42）— 美國南卡查爾斯頓" },
        role: { en: "Lead Environment Artist / 3D Modeler", zh: "首席環境美術師／3D 模型師" },
        bullets: {
          en: [
            "Led environment and prop production for multiple game projects from early development through release.",
            "Created game-ready low-poly assets and high-poly sculpts in ZBrush for normal map baking.",
            "Executed full asset pipeline: modeling, UV layout, texturing, and optimization.",
            "Converted high-poly assets to optimized low-poly meshes suitable for real-time engines.",
            "Supported animators and developers with production-ready assets and technical solutions.",
            "Helped define and maintain the studio's visual style and quality standards across projects.",
            "Provided Mandarin translation and localization support for game content when needed."
          ],
          zh: [
            "帶領多款遊戲專案自前期原型到正式發行的環境與道具製作管線。",
            "製作遊戲可用低模資產與 ZBrush 高模雕刻，並完成法線貼圖烘焙。",
            "執行建模、UV 拆分、貼圖繪製與效能優化等完整資產流程。",
            "將高精度模型轉換為符合即時引擎規範的優化拓撲低模。",
            "提供動畫師與程式開發團隊生產級資產與技術支援。",
            "協助建立並維護工作室跨專案的視覺風格與品質標準。",
            "視專案需求提供中文翻譯與遊戲內容在地化支援。"
          ]
        }
      }
    ],
    education: {
      degree: { en: "Master of Arts — Animation", zh: "藝術碩士（M.A.）— 動畫系" },
      school: { en: "Savannah College of Art and Design (SCAD), Savannah, GA", zh: "薩凡納藝術設計學院（SCAD），美國喬治亞州" },
      period: "Sep 2005 – Jun 2008"
    },
    additional: {
      en: [
        "Strong understanding of both artistic and technical constraints in real-time projects.",
        "Bilingual (English & Mandarin Chinese).",
        "Eligible to work in the U.S."
      ],
      zh: [
        "深諳即時互動專案在藝術表現與技術效能限制之間的平衡。",
        "具備中英雙語溝通能力（English & Mandarin Chinese）。",
        "具備美國合法工作資格（Eligible to work in the U.S.）。"
      ]
    }
  };

  function renderResume() {
    const mount = document.getElementById("resume-mount");
    if (!mount) return;
    const lang = window.SiteI18n.getLang();

    mount.innerHTML = `
      <div class="sec-header sec-header--row" style="margin-bottom:32px;">
        <div>
          <p class="sec-kicker">${esc(ui("resume_kicker"))}</p>
          <h1 class="sec-title" style="font-size:clamp(2rem,4vw,2.8rem);">ChiaHao Liu</h1>
          <p class="sec-sub" style="margin-top:6px;color:var(--site-ink);font-weight:500;">${esc(t(RESUME.headline))}</p>
          <div class="mono" style="margin-top:10px;font-size:0.78rem;color:var(--site-ink-muted);display:flex;flex-wrap:wrap;gap:14px;">
            <span>${esc(t(RESUME.location))}</span>
            <span>·</span>
            <a href="mailto:ghlhow@gmail.com" style="color:var(--site-accent);">ghlhow@gmail.com</a>
            <span>·</span>
            <a href="https://www.linkedin.com/in/chiahaoliu" target="_blank" rel="noopener noreferrer">linkedin.com/in/chiahaoliu ↗</a>
            <span>·</span>
            <a href="https://ghlhow.artstation.com" target="_blank" rel="noopener noreferrer">artstation.com/ghlhow ↗</a>
          </div>
        </div>
        <div class="no-print" style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="button" id="btn-print-resume" class="btn btn-primary btn-sm">${esc(ui("resume_print"))}</button>
          <a href="assets/docs/Chia_Hao_Liu_Resume.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${esc(ui("resume_download"))}</a>
        </div>
      </div>

      <section style="margin-bottom:44px;">
        <h2 class="sec-kicker" style="margin-bottom:12px;">01 / ${esc(ui("resume_summary_title"))}</h2>
        <div class="surface-card" style="padding:22px 24px;font-size:0.95rem;color:var(--site-ink-muted);line-height:1.75;">
          ${esc(t(RESUME.summary))}
        </div>
      </section>

      <section style="margin-bottom:44px;">
        <h2 class="sec-kicker" style="margin-bottom:12px;">02 / ${esc(ui("resume_skills_title"))}</h2>
        <div class="resume-skills-grid">
          ${RESUME.skillGroups.map((g) => `
            <div class="cap-card" style="padding:22px 24px;">
              <h3 style="margin:0;font-size:1rem;font-weight:600;">${esc(t(g.title))}</h3>
              <ul class="cap-list" style="margin-top:14px;gap:8px;">
                ${g.items[lang].map((it) => `<li style="font-size:0.86rem;"><span class="cap-bullet"></span><span>${esc(it)}</span></li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
      </section>

      <section style="margin-bottom:44px;">
        <h2 class="sec-kicker" style="margin-bottom:12px;">03 / ${esc(ui("resume_exp_title"))}</h2>
        <div class="timeline-list">
          ${RESUME.experience.map((exp) => `
            <article class="timeline-item">
              <div>
                <div class="timeline-period">${esc(exp.period)}</div>
                <div class="timeline-org">${esc(t(exp.company))}</div>
              </div>
              <div>
                <h3 class="timeline-role">${esc(t(exp.role))}</h3>
                <ul class="timeline-bullets">
                  ${exp.bullets[lang].map((b) => `<li>${esc(b)}</li>`).join("")}
                </ul>
              </div>
            </article>
          `).join("")}
        </div>
      </section>

      <section style="margin-bottom:44px;">
        <h2 class="sec-kicker" style="margin-bottom:12px;">04 / ${esc(ui("resume_edu_title"))}</h2>
        <article class="timeline-item">
          <div>
            <div class="timeline-period">${esc(RESUME.education.period)}</div>
            <div class="timeline-org">Savannah, GA</div>
          </div>
          <div>
            <h3 class="timeline-role">${esc(t(RESUME.education.degree))}</h3>
            <p style="margin:6px 0 0;font-size:0.9rem;color:var(--site-ink-muted);">${esc(t(RESUME.education.school))}</p>
          </div>
        </article>
      </section>

      <section>
        <h2 class="sec-kicker" style="margin-bottom:12px;">05 / ${esc(ui("resume_add_title"))}</h2>
        <div class="surface-card" style="padding:20px 24px;">
          <ul class="cap-list" style="margin:0;gap:8px;">
            ${RESUME.additional[lang].map((it) => `<li style="font-size:0.88rem;"><span class="cap-bullet"></span><span>${esc(it)}</span></li>`).join("")}
          </ul>
        </div>
      </section>
    `;

    const printBtn = document.getElementById("btn-print-resume");
    if (printBtn) printBtn.addEventListener("click", () => window.print());
  }

  function init() {
    window.SiteTheme.renderHeader({ active: "resume", crumb: "/ Resume" });
    window.SiteTheme.renderFooter();
    renderResume();
    window.addEventListener("langchange", renderResume);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
