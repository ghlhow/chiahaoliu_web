/* ==========================================================================
   ChiaHao Liu Portfolio — Data-Driven Work Showcase Renderer (work.html)
   Renders all approved interactive showcases from projects.json
   ========================================================================== */

(function () {
  const { esc, Lightbox, renderDragSlider, renderSkuConfigurator, initScrollSpy } = window.SiteUI;
  const { t, ui, getLang } = window.SiteI18n;

  const BASE = window.SITE_BASE || "";
  let DATA = null;
  let WORK = null;

  function assetUrl(p) {
    if (!p) return "";
    if (/^(https?:)?\/\//i.test(p) || p.startsWith("data:") || (BASE && p.startsWith(BASE))) return p;
    return BASE + p;
  }

  function workHref(id) {
    const slug = encodeURIComponent(id);
    return window.location.protocol === "file:"
      ? `${BASE}works/${slug}/index.html`
      : `${BASE}works/${slug}/`;
  }

  async function loadData() {
    if (window.PORTFOLIO_DATA) return window.PORTFOLIO_DATA;
    try {
      const res = await fetch(`${BASE}projects.json`);
      if (res.ok) return await res.json();
    } catch (_) {}
    throw new Error("Unable to load projects.json");
  }

  function buildChapters(work) {
    const zh = getLang() === "zh";
    const chapters = [];

    // Multi-Location Historical 3D Reconstruction (Rome / Herculaneum / Pompeii)
    if (Array.isArray(work.locations) && work.locations.length > 0) {
      work.locations.forEach((loc) => {
        chapters.push({
          id: loc.id,
          nav: `${loc.code} ${t(loc.title).replace(/\s*\(.*?\)\s*/g, "").trim()}`,
          kicker: `${loc.code} / ${t(loc.era)}`,
          title: t(loc.title),
          sub: t(loc.summary),
          type: "location",
          location: loc
        });
      });
      return chapters;
    }

    // Respect the approved showcase narrative order for each project!
    if (work.id === "m370-tank") {
      chapters.push({
        id: "sec-unreal",
        nav: zh ? "01 Unreal 實景 (8)" : "01 Unreal Renders (8)",
        kicker: zh ? "01 / Unreal Engine 即時引擎場景" : "01 / Real-Time Unreal Engine Environment",
        title: zh ? "森林與前哨站即時燈光算圖" : "Forest & Outpost Real-Time Renders",
        sub: zh ? "在 Unreal Engine 中搭建自訂森林與軍事哨站場景，測試多時段光照與雙迷彩塗裝表現。" : "Custom forest and forward outpost environment assembled in Unreal Engine to validate PBR materials across multiple lighting conditions.",
        type: "gallery",
        items: work.unrealRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-compare",
        nav: zh ? "02 迷彩對比 (3)" : "02 Camo Compare (3)",
        kicker: zh ? "02 / 互動式 SBSAR 迷彩切換對比" : "02 / Interactive Procedural SBSAR Compare",
        title: zh ? "數碼迷彩 ↔ 叢林迷彩 同機位拖拽對比" : "Digital Camo vs. Woodland Camo Slider",
        sub: zh ? "拖曳中間滑塊即時檢視 Substance Designer 程序化生成器在三個影棚機位的無損換膚效果。" : "Drag horizontally to compare Digital Camo and Woodland Camo generated from the same custom Substance Designer SBSAR across three camera angles.",
        type: "compare",
        compare: work.studioCompare
      });
      chapters.push({
        id: "sec-videos",
        nav: zh ? "03 影片示範 (2)" : "03 Videos (2)",
        kicker: zh ? "03 / 轉台與程序化工具實機演示" : "03 / Turntable & SBSAR Tool Breakdown",
        title: zh ? "360° 影棚轉台與 SBSAR 迷彩即時示範" : "360° Turntable & SBSAR Camo Workflow",
        sub: zh ? "包含整車影棚轉台與 Substance Designer 匯入 Painter 實時調整迷彩參數的操作錄影。" : "Full 360° studio turnaround and live demonstration of the custom SBSAR camouflage generator inside Substance 3D Painter.",
        type: "videos",
        items: work.videos
      });
      chapters.push({
        id: "sec-graphs",
        nav: zh ? "04 節點圖 (2)" : "04 Designer Graphs (2)",
        kicker: zh ? "04 / Substance 3D Designer 節點網路" : "04 / Substance 3D Designer Node Graphs",
        title: zh ? "程序化迷彩材質生成器架構" : "Procedural Camouflage Material Graphs",
        sub: zh ? "完整呈現數碼與叢林迷彩之程序化節點架構與參數暴露設計。" : "Full procedural node networks powering both Digital and Woodland camouflage generators.",
        type: "gallery",
        items: work.substanceGraphs,
        cols: 2
      });
      chapters.push({
        id: "sec-wireframes",
        nav: zh ? "05 拓撲線框 (4)" : "05 Wireframes (4)",
        kicker: zh ? "05 / Maya 硬表面拓撲拆解" : "05 / Maya Hard-Surface Topology",
        title: zh ? "履帶、飛彈發射架與裝甲車體布線" : "Tracks, Missile Launcher & Hull Wireframes",
        sub: zh ? "呈現乾淨的遊戲級硬表面布線密度與機械結構分件。" : "Clean production wireframe distribution across tracked suspension, turret assemblies, and armored plating.",
        type: "gallery",
        items: work.wireframes,
        cols: 2
      });
      return chapters;
    }

    if (work.id === "coco-taxi") {
      chapters.push({
        id: "sec-videos",
        nav: zh ? "01 實拍與 UE 影片 (2)" : "01 VFX & UE Videos (2)",
        kicker: zh ? "01 / 動態影像與實拍合成" : "01 / Motion & Live-Action Compositing",
        title: zh ? "After Effects 實拍追蹤合成與 UE 城市漫遊" : "Live-Action VFX & Unreal Engine Showcase",
        sub: zh ? "兩部動態作品分別展示實拍街景 3D 追蹤合成（After Effects）與自建城市即時環境（Unreal Engine）。" : "Two motion pieces demonstrating both commercial live-action integration (After Effects) and real-time urban environment presentation (Unreal Engine).",
        type: "videos",
        items: work.videos
      });
      chapters.push({
        id: "sec-3d",
        nav: zh ? "02 3D 即時模型" : "02 3D Sketchfab Viewer",
        kicker: zh ? "02 / Sketchfab 即時 3D 互動檢視" : "02 / Interactive Real-Time 3D Inspection",
        title: zh ? "360° 自由旋轉檢視 PBR 資產" : "Real-Time Sketchfab 3D Model Viewer",
        sub: zh ? "可直接在頁面內拖曳旋轉、縮放檢視車體比例、漆面磨損與內裝座椅細節。" : "Orbit, pan, and zoom directly in the browser to inspect real-time PBR shading, silhouettes, and interior details.",
        type: "sketchfab",
        sketchfab: work.sketchfab
      });
      chapters.push({
        id: "sec-unreal",
        nav: zh ? "03 UE 街景 (8)" : "03 Unreal Engine (8)",
        kicker: zh ? "03 / Unreal Engine 城市街景大片" : "03 / Unreal Engine Urban Environment",
        title: zh ? "夕陽街角與城市佈光構圖" : "Golden-Hour Street & Lighting Stills",
        sub: zh ? "自建復古磚牆街景、停車計時器與夕陽逆光氛圍。" : "Custom brick-street urban staging with golden-hour lighting, parking meters, and wide establishing shots.",
        type: "gallery",
        items: work.unrealRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-studio",
        nav: zh ? "04 影棚算圖 (6)" : "04 Studio Renders (6)",
        kicker: zh ? "04 / 純淨影棚多角度 Lookdev" : "04 / Studio Multi-Angle Lookdev",
        title: zh ? "全方位車身漆面與格紋細節" : "Clean Studio Turnaround Stills",
        sub: zh ? "無環境干擾之標準影棚燈光，檢視粉彩漆面與金屬磨損質感。" : "Neutral studio lighting highlighting pastel checkered livery, paint wear, and interior seat materials.",
        type: "gallery",
        items: work.studioRenders,
        cols: 3,
        aspect: "75"
      });
      chapters.push({
        id: "sec-substance",
        nav: zh ? "05 材質歷程 (4)" : "05 Substance Process (4)",
        kicker: zh ? "05 / Substance 3D Painter 製作遞進" : "05 / Substance 3D Painter Progression",
        title: zh ? "線框拓撲 → 白模 AO 烘焙 → PBR 完成態" : "Wireframe → Clay AO Bake → Final PBR",
        sub: zh ? "完整還原從拓撲結構、烘焙貼圖到最終 PBR 質感完成的四階段演進。" : "Four-stage lookdev breakdown from wireframe topology and AO clay bake to finished PBR texturing.",
        type: "gallery",
        items: work.substanceProcess,
        cols: 2
      });
      return chapters;
    }

    if (work.id === "espresso-machine") {
      chapters.push({
        id: "sec-colorways",
        nav: zh ? "01 三色 SKU 配置 (3)" : "01 Colorway Configurator (3)",
        kicker: zh ? "01 / 商業多配色互動配置器" : "01 / Interactive Multi-Colorway Studio",
        title: zh ? "三款同機位影棚 SKU 切換與雙色對比" : "3-Colorway Studio Configurator & Split Compare",
        sub: zh ? "支援「單色高清檢視」與「雙色拖曳對比」兩種互動模式，像素精準對齊 Matte Charcoal、Pistachio Green 與 Butter Yellow 三款配色。" : "Switch seamlessly between Single SKU view and Split Compare drag mode across three pixel-aligned studio colorways: Matte Charcoal, Pistachio Green, and Butter Yellow.",
        type: "sku",
        colorways: work.colorways
      });
      chapters.push({
        id: "sec-video",
        nav: zh ? "02 UE 實景短片" : "02 Unreal Engine Video",
        kicker: zh ? "02 / Unreal Engine 室內實景展示" : "02 / Unreal Engine Interior Motion",
        title: zh ? "即時光影廚房檯面產品短片" : "Real-Time Kitchen Countertop Showcase",
        sub: zh ? "在 Unreal Engine 室內環境中呈現金屬反射、自然窗光與產品商業運鏡。" : "Real-time interior presentation capturing brushed chrome reflections and ambient kitchen lighting.",
        type: "videos",
        items: work.videos
      });
      chapters.push({
        id: "sec-details",
        nav: zh ? "03 微距與影棚渲染 (8)" : "03 Macro & Studio (8)",
        kicker: zh ? "03 / 商業微距與多角度影棚渲染" : "03 / Macro Industrial Details & Studio Angles",
        title: zh ? "撥桿、壓力錶、胡桃木把手、天空藍與半透水箱" : "Switches, Pressure Gauge, Sky Blue Edition & Water Tank",
        sub: zh ? "放大檢視拉絲不鏽鋼、胡桃木握把、拉花咖啡、天空藍特仕機身與背部半透明水箱折射細節。" : "High-magnification lookdev across brushed steel toggles, walnut portafilter grain, the Sky Blue studio angle, and rear translucent reservoir.",
        type: "gallery",
        items: work.detailRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-substance",
        nav: zh ? "04 材質與線框 (3)" : "04 Substance & Wireframe (3)",
        kicker: zh ? "04 / 材質視口與 Sub-D 拓撲" : "04 / Substance Viewport & Topology",
        title: zh ? "Substance Painter 視口與正背線框" : "PBR Viewport & Front/Rear Wireframes",
        sub: zh ? "檢視平滑硬表面布線密度與材質分層。" : "Clean Sub-D mesh flow and PBR material inspection.",
        type: "gallery",
        items: work.substanceProcess,
        cols: 3
      });
      return chapters;
    }

    if (work.id === "helmet-x") {
      chapters.push({
        id: "sec-beauty",
        nav: zh ? "01 PBR 精渲 (9)" : "01 PBR Beauty Renders (9)",
        kicker: zh ? "01 / PBR 多角度影棚精渲" : "01 / PBR Multi-Angle Beauty Matrix",
        title: zh ? "戰損金屬漆面與發光目鏡九宮格精渲" : "Weathered Armor & Emissive Visor Stills",
        sub: zh ? "涵蓋正面、側面 725 編號、頂部光學感測器、背面裝甲與戲劇光影特寫。" : "Complete 3×3 turnaround capturing worn metallic plating, 725 stencil markings, optical crown sensor, and rear armor shell.",
        type: "gallery",
        items: work.beautyRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-painter",
        nav: zh ? "02 Substance Painter 視口 (1)" : "02 Painter Viewport (1)",
        kicker: zh ? "02 / Substance 3D Painter 4K 視口" : "02 / Substance 3D Painter Viewport",
        title: zh ? "即時材質圖層與自發光檢視" : "PBR Layer Stack & Emissive Lookdev",
        sub: zh ? "展示實際材質製作視口下的高光、粗糙度與發光目鏡校色。" : "Direct Substance 3D Painter viewport capture showcasing metallic roughness breakup and emissive visor glow.",
        type: "gallery",
        items: work.substanceViewport,
        cols: 1
      });
      chapters.push({
        id: "sec-sculpt",
        nav: zh ? "03 ZBrush 白模 (5)" : "03 ZBrush Sculpt (5)",
        kicker: zh ? "03 / ZBrush 硬表面高模雕刻" : "03 / ZBrush Hard-Surface Sculpt Passes",
        title: zh ? "純白模裝甲分件與硬表面倒角檢視" : "Unshaded High-Poly Clay Sculpt",
        sub: zh ? "剝離貼圖干擾，直接檢視複雜曲面裝甲切口與精密機械倒角。" : "Pure unshaded clay passes highlighting crisp panel cuts, mechanical bevels, and complex surface transitions.",
        type: "gallery",
        items: work.sculptRenders,
        cols: 3
      });
      return chapters;
    }

    if (work.id === "suzuki-juli") {
      chapters.push({
        id: "sec-video",
        nav: zh ? "01 轉台影片" : "01 Turntable Video",
        kicker: zh ? "01 / 360° 轉台動態展示" : "01 / Motion Showcase",
        title: zh ? "360° 影棚轉台展示" : "360° Turntable Presentation",
        sub: zh ? "完整呈現電鍍反光、油箱曲面、引擎散熱片與經典街車比例。" : "Full studio turnaround highlighting chrome reflections, tank contours, engine block cooling fins, and classic proportions.",
        type: "videos",
        items: work.videos
      });
      chapters.push({
        id: "sec-studio",
        nav: zh ? "02 影棚渲染與四色陣容 (9)" : "02 Studio & Colorways (9)",
        kicker: zh ? "02 / Maya 原生材質影棚算圖" : "02 / Maya Studio Renders",
        title: zh ? "四色車隊全陣容與珍珠銀特仕版" : "Colorway Lineup & Pearl Silver Edition",
        sub: zh ? "所有電鍍金屬、烤漆油箱、輪胎橡膠與儀表玻璃皆以 Maya 原生材質球調校輸出。" : "All metallic chrome, lacquered tank paint, rubber tread, and glass instrument materials authored directly with native Maya shaders.",
        type: "gallery-lineup",
        lineup: work.studioRenders.slice(0, 2),
        items: work.studioRenders.slice(2)
      });
      chapters.push({
        id: "sec-wirefull",
        nav: zh ? "03 整車白模 (6)" : "03 Full-Bike Clay (6)",
        kicker: zh ? "03 / 整車中性白模檢視" : "03 / Full-Vehicle Clay Model",
        title: zh ? "Maya 整車多角度白模渲染" : "Maya Full-Bike Clay Renders",
        sub: zh ? "中性白模展示整車輪廓比例、曲面連續性與機械體塊分布。" : "Unshaded neutral clay views showcasing clean silhouette proportions, surfacing continuity, and mechanical massing.",
        type: "gallery",
        items: work.clayFull,
        cols: 3
      });
      chapters.push({
        id: "sec-wiredet",
        nav: zh ? "04 卡線微距 (13)" : "04 Wireframe Close-Ups (13)",
        kicker: zh ? "04 / 硬核 Sub-D 機械卡線工藝" : "04 / Mechanical Sub-D Craftsmanship",
        title: zh ? "引擎、避震、鋼絲輪與儀表線框特寫" : "Engine, Suspension & Cockpit Wireframe Close-Ups",
        sub: zh ? "高精度 Sub-D 卡線完整刻畫氣冷散熱片、立體油箱銘牌、輻條輪框、雙後避震、傳動鏈條與雙排氣管。" : "High-precision Sub-D modeling across air-cooled cylinder fins, embossed tank badging, spoked wheels, rear twin shocks, drive chain, and dual mufflers.",
        type: "gallery",
        items: work.wireDetails,
        cols: 3
      });
      return chapters;
    }

    if (work.id === "toaster-3d-visualization") {
      chapters.push({
        id: "sec-compare",
        nav: zh ? "01 最終 / 白模對比 (3)" : "01 Final vs. Clay (3)",
        kicker: zh ? "01 / 燈光與材質拆解對比" : "01 / Lighting & Lookdev Breakdown",
        title: zh ? "Twinmotion 最終算圖 ↔ 白模輪廓互動對比" : "Final Render vs. Twinmotion Clay & Contour",
        sub: zh ? "拖曳滑塊在三個機位即時對比陽極鈷藍金屬與發熱絲最終畫面與 Twinmotion 白模線框通道。" : "Drag the divider to compare final anodized metallic shading and emissive heating coils against clean Twinmotion clay-contour geometry across three camera angles.",
        type: "compare",
        compare: work.clayCompare
      });
      chapters.push({
        id: "sec-gallery",
        nav: zh ? "02 商業大片 (7)" : "02 Campaign Visuals (7)",
        kicker: zh ? "02 / 商業廣告級主視覺" : "02 / Commercial Campaign Key Visuals",
        title: zh ? "發熱絲微距特寫與建築幾何展台構圖" : "Glowing Coils Macro & Architectural Plinth Staging",
        sub: zh ? "涵蓋發熱絲與旋鈕微距、高低錯落雙機展台與寬幅商業廣告主視覺。" : "Full commercial product set featuring macro heating elements, dual-plinth architectural compositions, and wide campaign visuals.",
        type: "gallery",
        items: work.beautyRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-clay",
        nav: zh ? "03 白模輪廓 (3)" : "03 Clay & Contour (3)",
        kicker: zh ? "03 / Twinmotion 幾何體塊檢視" : "03 / Twinmotion Clay & Contour Passes",
        title: zh ? "白模與輪廓線結構通道" : "Neutral Clay & Contour Renders",
        sub: zh ? "剝離色彩與材質，呈現俐落的工業造型與建築投影幾何關係。" : "Clean industrial massing and hard architectural shadow geometry stripped of surface shading.",
        type: "gallery",
        items: work.clayRenders,
        cols: 3
      });
      return chapters;
    }

    if (work.id === "conqueror-v8") {
      chapters.push({
        id: "sec-video",
        nav: zh ? "01 展示影片" : "01 Showcase Video",
        kicker: zh ? "01 / 動態影像展示" : "01 / Motion Showcase",
        title: zh ? "CONQUEROR-V8 動態實機展示" : "CONQUEROR-V8 Vehicle Showcase",
        sub: zh ? "全方位呈現硬派越野裝甲車體比例、燈組發光細節與金屬塗裝反光。" : "Dynamic presentation highlighting armored expedition proportions, emissive lighting accents, and PBR surface lookdev.",
        type: "videos",
        items: work.videos
      });
      chapters.push({
        id: "sec-unreal",
        nav: zh ? "02 Unreal 算圖 (9)" : "02 Unreal Renders (9)",
        kicker: zh ? "02 / Unreal Engine 即時影棚渲染" : "02 / Unreal Engine Stage Renders",
        title: zh ? "Unreal Engine 多角度即時燈光展示" : "Unreal Engine Real-Time Stage Stills",
        sub: zh ? "在 Unreal Engine 影棚場景中以高解析度輸出，涵蓋前後 3/4、輪拱微距、側邊爬梯與車尾雙開門細節。" : "High-resolution Unreal Engine renders across hero 3/4 views, wheel-arch V8 emblem macro, side ladder, and dual rear doors.",
        type: "gallery",
        items: work.unrealRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-studio",
        nav: zh ? "03 暗調影棚 (9)" : "03 Dark Studio (9)",
        kicker: zh ? "03 / Substance PBR 暗調影棚 Lookdev" : "03 / Dark Studio PBR Lookdev",
        title: zh ? "暗調影棚渲染與車燈發光質感檢視" : "Dark Studio Turnaround & Emissive Accents",
        sub: zh ? "低調暗灰漸層背景突顯白色裝甲漆面、LED 頭尾燈與車體裝備模組之材質對比。" : "Low-key charcoal studio turntable emphasizing crisp white armor plating, illuminated LED optics, and exterior expedition gear.",
        type: "gallery",
        items: work.studioRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-clay",
        nav: zh ? "04 Blender 白模 (11)" : "04 Blender Clay (11)",
        kicker: zh ? "04 / Blender 硬表面白模檢視" : "04 / Blender Hard-Surface Clay Passes",
        title: zh ? "全角度裝甲分件、車頂貨架與底盤結構白模" : "Multi-Angle Armored Body, Roof Rack & Chassis Clay",
        sub: zh ? "剝離貼圖干擾，完整檢視 G63 與越野露營車融合之硬表面倒角、懸吊輪胎與底盤排氣配置。" : "Unshaded Blender clay passes isolating crisp panel bevels, roof rack geometry, ladder hardware, and underbody exhaust layout.",
        type: "gallery",
        items: work.clayRenders,
        cols: 3,
        aspect: "75"
      });
      chapters.push({
        id: "sec-wireframes",
        nav: zh ? "05 線框拓撲 (2)" : "05 Wireframes (2)",
        kicker: zh ? "05 / Blender 網格拓撲拆解" : "05 / Blender Topology Wireframes",
        title: zh ? "前後 3/4 硬表面拓撲布線" : "Front & Rear 3/4 Wireframe Topology",
        sub: zh ? "展示車體鈑金、輪胎胎紋與裝備外掛件之乾淨結構布線。" : "Clean hard-surface edge flow across armored body panels, off-road treads, and exterior utility attachments.",
        type: "gallery",
        items: work.wireframes,
        cols: 2,
        aspect: "75"
      });
      return chapters;
    }

    if (work.id === "x33-jet") {
      chapters.push({
        id: "sec-3d",
        nav: zh ? "01 3D 即時模型" : "01 3D Sketchfab Viewer",
        kicker: zh ? "01 / Sketchfab 即時 3D 互動檢視" : "01 / Interactive Real-Time 3D Inspection",
        title: zh ? "360° 自由旋轉檢視 X33 低模 PBR 資產" : "Real-Time Sketchfab 3D Model Viewer",
        sub: zh ? "可直接在頁面內拖曳旋轉、縮放檢視機體造型、緋紅戰損塗裝與引擎推進器細節。" : "Orbit, pan, and zoom directly in the browser to inspect the game-ready low-poly geometry and Substance PBR texturing.",
        type: "sketchfab",
        sketchfab: work.sketchfab
      });
      chapters.push({
        id: "sec-unreal",
        nav: zh ? "02 Unreal 實景 (4)" : "02 Unreal Renders (4)",
        kicker: zh ? "02 / Unreal Engine 峽谷飛行實景" : "02 / Unreal Engine Canyon Environment",
        title: zh ? "Unreal Engine 即時飛行算圖" : "Unreal Engine Real-Time Flight Stills",
        sub: zh ? "在 Unreal Engine 峽谷場景中展示機身金屬反光、座艙玻璃質感與飛行剪影。" : "Real-time flight shots inside a canyon environment highlighting silhouette readability, canopy reflections, and weathered red paint.",
        type: "gallery",
        items: work.unrealRenders,
        cols: 2
      });
      chapters.push({
        id: "sec-blueprints",
        nav: zh ? "03 線稿三視圖 (2)" : "03 Blueprint Sheets (2)",
        kicker: zh ? "03 / 多角度線稿設定圖" : "03 / Multi-Angle Line-Art Turnarounds",
        title: zh ? "機體正、背、側面與俯仰線稿設定" : "Orthographic & Silhouette Blueprint Sheets",
        sub: zh ? "清晰呈現雙前翼砲管、機翼弧度與尾噴口結構比例。" : "Clean orthographic line-art sheets showcasing twin nose cannons, swept wing arcs, and thruster assembly.",
        type: "gallery",
        items: work.blueprintSheets,
        cols: 2
      });
      chapters.push({
        id: "sec-wireframes",
        nav: zh ? "04 低模線框 (5)" : "04 Low-Poly Wireframes (5)",
        kicker: zh ? "04 / Maya 遊戲級低模拓撲" : "04 / Maya Low-Poly Retopology",
        title: zh ? "整機與推進器、機砲微距拓撲布線" : "Full-Ship & Detail Wireframe Breakdown",
        sub: zh ? "從 ZBrush 高模在 Maya 中精簡重建的遊戲級布線，兼顧流線曲面與即時效能。" : "Production-ready Maya retopology converted from the ZBrush sculpt, balancing smooth curvature with tight polygon budgets.",
        type: "gallery",
        items: work.wireframes,
        cols: 3
      });
      return chapters;
    }

    if (work.id === "drone-z") {
      chapters.push({
        id: "sec-3d",
        nav: zh ? "01 3D 即時模型" : "01 3D Sketchfab Viewer",
        kicker: zh ? "01 / Sketchfab 即時 3D 互動檢視" : "01 / Interactive Real-Time 3D Inspection",
        title: zh ? "360° 檢視極簡低模與 PBR 貼圖表現" : "Real-Time Sketchfab 3D Model Viewer",
        sub: zh ? "旋轉檢視如何以極少多邊形結合高精度 Substance 貼圖，撐起完整科幻機械細節。" : "Inspect how a minimal-polygon silhouette pairs with detailed normal and roughness maps authored in Substance 3D Painter.",
        type: "sketchfab",
        sketchfab: work.sketchfab
      });
      chapters.push({
        id: "sec-unreal",
        nav: zh ? "02 Unreal 飛行 (10)" : "02 Unreal Flight (10)",
        kicker: zh ? "02 / Unreal Engine 山谷飛行實景" : "02 / Unreal Engine Alpine Flight Renders",
        title: zh ? "Unreal Engine 即時飛行與推進器火焰展示" : "Real-Time Mountain Patrol & Thruster Stills",
        sub: zh ? "在 Unreal Engine 針葉山谷環境中捕捉多角度高速盤旋、俯衝與推進器噴焰效果。" : "Ten real-time Unreal Engine renders capturing low-altitude canyon maneuvers, sunlit specular highlights, and active thruster flames.",
        type: "gallery",
        items: work.unrealRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-painter",
        nav: zh ? "03 Substance Painter 視口 (2)" : "03 Substance Viewport (2)",
        kicker: zh ? "03 / Substance 3D Painter 細節繪製" : "03 / Substance 3D Painter Lookdev",
        title: zh ? "法線裝甲接縫、發光鏡頭與磨損圖層" : "Normal Paneling, Emissive Optics & Layer Stack",
        sub: zh ? "所有裝甲切線、螺絲鉚釘、刮痕磨損與發光感測器皆在 Substance 3D Painter 貼圖階段完成。" : "Direct viewport captures showing how paneling seams, fasteners, edge wear, and emissive optics are driven entirely through PBR maps.",
        type: "gallery",
        items: work.substanceViewport,
        cols: 2
      });
      chapters.push({
        id: "sec-wireframes",
        nav: zh ? "04 低模線框 (2)" : "04 Low-Poly Wireframes (2)",
        kicker: zh ? "04 / Maya 極簡低模拓撲" : "04 / Maya Minimum-Poly Wireframes",
        title: zh ? "極低面數機體網格結構" : "Ultra-Efficient Low-Poly Mesh Topology",
        sub: zh ? "精準控制多邊形預算，將幾何集中於核心剪影輪廓。" : "Disciplined polygon allocation keeping every edge dedicated to the primary silhouette.",
        type: "gallery",
        items: work.wireframes,
        cols: 2,
        aspect: "75"
      });
      return chapters;
    }

    if (work.id === "cosmetic-bottle-viz") {
      chapters.push({
        id: "sec-campaign",
        nav: zh ? "01 商業主視覺 (7)" : "01 Campaign Visuals (7)",
        kicker: zh ? "01 / 精品美妝商業影棚渲染大片" : "01 / Luxury Beauty Campaign Key Visuals",
        title: zh ? "琥珀玻璃折射、拉絲金蓋與幾何展台光影" : "Tinted Glass Refraction, Brushed Gold Cap & Studio Plinths",
        sub: zh ? "透過精細色溫與硬朗幾何陰影調校，呈現奢華護膚精華瓶之玻璃通透度、滴管層次與金屬高光。" : "Studio-calibrated lighting and architectural plinth staging highlighting amber glass depth, internal dropper geometry, and brushed champagne-gold reflections.",
        type: "gallery",
        items: work.beautyRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-breakdown",
        nav: zh ? "02 白模與拓撲 (3)" : "02 Clay & Wireframe (3)",
        kicker: zh ? "02 / Twinmotion 白模與 Maya 拓撲" : "02 / Twinmotion Clay & Maya Topology",
        title: zh ? "展台幾何輪廓與瓶身 Sub-D 布線" : "Stage Clay Passes & Sub-D Bottle Wireframe",
        sub: zh ? "展示極簡建築展台白模通道以及瓶身與滴管頭之乾淨圓滑布線結構。" : "Clean architectural stage clay contours paired with production Sub-D topology of the bottle and dropper cap.",
        type: "gallery",
        items: work.breakdownRenders,
        cols: 3
      });
      return chapters;
    }

    if (work.id === "architecture-project-a10") {
      chapters.push({
        id: "sec-compare",
        nav: zh ? "01 最終 / 白模對比" : "01 Final vs. Clay",
        kicker: zh ? "01 / 建築光影與材質互動對比" : "01 / Lighting & Material Breakdown",
        title: zh ? "Twinmotion 最終算圖 ↔ 白模輪廓互動對比" : "Final Render vs. Twinmotion Clay & Contour",
        sub: zh ? "左右拖曳滑塊，同機位檢視街道視角下從純白模量體到完整秋日日光、植栽與建築材質的轉換。" : "Drag horizontally to compare the street-level architectural render against its clean Twinmotion clay-contour massing pass.",
        type: "compare",
        compare: work.clayCompare
      });
      chapters.push({
        id: "sec-exterior",
        nav: zh ? "02 建築外觀 (9)" : "02 Exterior Stills (9)",
        kicker: zh ? "02 / 現代懸挑住宅多視角表現" : "02 / Modern Cantilevered Residence Stills",
        title: zh ? "立面、懸挑玻璃盒、屋頂露台與鳥瞰視角" : "Facade, Cantilevered Suite, Roof Deck & Aerial Views",
        sub: zh ? "完整呈現清水模、木格柵、大片玻璃窗與秋日森林景觀在不同角度下的光影層次。" : "Full exterior architectural study spanning front elevations, cantilevered glazing, rooftop pergola, driveway approach, and aerial framing.",
        type: "gallery",
        items: work.beautyRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-clay",
        nav: zh ? "03 白模量體 (3)" : "03 Site Clay Passes (3)",
        kicker: zh ? "03 / Twinmotion 建築與地形白模" : "03 / Twinmotion Clay & Contour Passes",
        title: zh ? "基地高程、建築體塊與景觀配置通道" : "Site Massing, Elevation & Landscape Contours",
        sub: zh ? "剝離色彩與材質，清晰呈現階梯式擋土牆、雙車道動線與整體林地配置。" : "Unshaded architectural clay passes emphasizing terraced retaining walls, dual driveway flow, and site-wide tree placement.",
        type: "gallery",
        items: work.clayRenders,
        cols: 3
      });
      return chapters;
    }

    if (work.id === "my-ideal-gym") {
      chapters.push({
        id: "sec-interior",
        nav: zh ? "01 室內空間 (9)" : "01 Interior Stills (9)",
        kicker: zh ? "01 / Twinmotion 精品健身空間視覺" : "01 / Modern Fitness Interior Visualization",
        title: zh ? "自然落地窗光、重訓區與線性燈帶氛圍" : "Sunlit Cardio Bay, Strength Zone & Linear LED Mood",
        sub: zh ? "九個室內視角完整展示橡木地板反光、深灰霧面牆體、有氧飛輪與深蹲架動線規劃。" : "Nine interior camera angles capturing warm oak reflections, matte charcoal walls, natural daylight, and cohesive cardio and strength zoning.",
        type: "gallery",
        items: work.beautyRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-clay",
        nav: zh ? "02 白模與結構 (4)" : "02 Clay & Structure (4)",
        kicker: zh ? "02 / Twinmotion 室內外白模輪廓" : "02 / Twinmotion Clay & Contour Breakdown",
        title: zh ? "室內動線白模與建築量體外觀" : "Interior Layout Contours & Exterior Building Shell",
        sub: zh ? "檢視室內器材排布比例、天花樑柱與外部建築量體及周邊植栽環境。" : "Clean contour passes illustrating equipment spacing, ceiling beam alignment, and the surrounding exterior building massing.",
        type: "gallery",
        items: work.clayRenders,
        cols: 2
      });
      return chapters;
    }

    if (work.id === "lounge-room") {
      chapters.push({
        id: "sec-renders",
        nav: zh ? "01 路徑追蹤精渲 (10)" : "01 Path-Traced Stills (10)",
        kicker: zh ? "01 / Unreal Engine Path Tracing 室內算圖" : "01 / Unreal Engine Path-Traced Interior",
        title: zh ? "清水模、人字木牆與咖啡吧台光影氛圍" : "Concrete, Chevron Wood & Coffee Bar Lighting Study",
        sub: zh ? "十組多視角與微距靜幀，展現路徑追蹤下的真實軟陰影、皮革高光、拉花微距與反射層次。" : "Ten physically accurate path-traced stills showcasing soft area-light falloff, leather sheen, brass floor inlays, and macro tabletop details.",
        type: "gallery",
        items: work.beautyRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-editor",
        nav: zh ? "02 燈光佈局視口 (4)" : "02 Light-Rig Viewports (4)",
        kicker: zh ? "02 / Unreal Editor 燈光架設與剖面檢視" : "02 / Unreal Editor Lighting Setup",
        title: zh ? "多光源配置與建築剖面遮光結構" : "Multi-Source Light Rig & Architectural Cutaway",
        sub: zh ? "公開 Unreal Editor 實機視口，展示頂燈、軌道投射燈與外部遮光擋板配置。" : "Direct Unreal Editor captures revealing overhead softboxes, track spotlights, and exterior light blockers driving the interior mood.",
        type: "gallery",
        items: work.editorViewports,
        cols: 2
      });
      return chapters;
    }

    if (work.id === "corner-for-relax") {
      chapters.push({
        id: "sec-studio",
        nav: zh ? "01 家具影棚渲染 (6)" : "01 Studio Renders (6)",
        kicker: zh ? "01 / 世紀中期現代風格家具影棚渲染" : "01 / Mid-Century Furniture Studio Lookdev",
        title: zh ? "雙人沙發、胡桃木邊櫃與編織布紋微距" : "Loveseat, Walnut Nightstand & Woven Textile Macro",
        sub: zh ? "純淨無縫影棚渲染呈現粗呢編織纖維、刺繡抱枕、實木背板與黃銅把手細節。" : "Clean cyclorama studio renders highlighting tactile bouclé weave, embroidered cushions, walnut grain, and brass hardware.",
        type: "gallery",
        items: work.studioRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-wireframes",
        nav: zh ? "02 線框拓撲 (2)" : "02 Wireframes (2)",
        kicker: zh ? "02 / Blender 家具模型拓撲拆解" : "02 / Blender Furniture Sub-D Topology",
        title: zh ? "沙發抱枕皺褶與實木框架布線" : "Cushion Folds & Timber Frame Wireframes",
        sub: zh ? "呈現抱枕自然布料起伏、圓錐木腳與邊櫃抽屜之乾淨結構布線。" : "Clean production wireframe distribution across sculpted cushion folds, tapered legs, and nightstand joinery.",
        type: "gallery",
        items: work.wireframes,
        cols: 2,
        aspect: "75"
      });
      return chapters;
    }

    if (work.id === "restaurant-table-sets") {
      chapters.push({
        id: "sec-3d",
        nav: zh ? "01 3D 即時模型" : "01 3D Sketchfab Viewer",
        kicker: zh ? "01 / Sketchfab 即時 3D 互動檢視" : "01 / Interactive Real-Time 3D Inspection",
        title: zh ? "360° 自由檢視美式餐廳卡座與餐具道具" : "Real-Time Sketchfab 3D Model Viewer",
        sub: zh ? "可直接拖曳旋轉縮放，近距離檢視皮革沙發、雕花木隔屏與桌面咖啡甜甜圈細節。" : "Orbit and zoom directly in the browser to inspect the leather diner booths, carved wood divider, and tabletop tableware props.",
        type: "sketchfab",
        sketchfab: work.sketchfab
      });
      chapters.push({
        id: "sec-renders",
        nav: zh ? "02 道具算圖 (9)" : "02 Prop Renders (9)",
        kicker: zh ? "02 / 室內卡座與餐具多角度 Lookdev" : "02 / Diner Booth & Tableware Lookdev",
        title: zh ? "整體卡座陳設與桌面餐具微距特寫" : "Full Booth Ensemble & Tabletop Macro Stills",
        sub: zh ? "涵蓋整體卡座配置、背部木雕隔屏以及咖啡杯、甜甜圈、刀叉與木紋磨損之微距鏡頭。" : "Nine renders spanning full booth compositions, carved rear paneling, and macro tabletop studies of weathered timber, ceramics, and pastries.",
        type: "gallery",
        items: work.studioRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-painter",
        nav: zh ? "03 Substance Painter 視口 (2)" : "03 Substance Viewport (2)",
        kicker: zh ? "03 / Substance 3D Painter 材質視口" : "03 / Substance 3D Painter Lookdev",
        title: zh ? "PBR 材質圖層與做舊木紋調校" : "PBR Layer Stack & Surface Wear",
        sub: zh ? "檢視皮革粗糙度、桌面刮痕與金屬吊燈在 Substance 3D Painter 中的即時表現。" : "Direct Substance 3D Painter viewport captures displaying leather roughness variation, timber wear, and metallic fixtures.",
        type: "gallery",
        items: work.substanceViewport,
        cols: 2
      });
      chapters.push({
        id: "sec-wireframes",
        nav: zh ? "04 拓撲線框 (3)" : "04 Wireframes (3)",
        kicker: zh ? "04 / Maya 資產拓撲布線" : "04 / Maya Prop Topology",
        title: zh ? "卡座結構、餐具群組與背板線框" : "Booth Assembly, Tableware & Partition Wireframes",
        sub: zh ? "展示主體家具與高密度餐具道具的乾淨遊戲／視覺化級布線。" : "Clean Maya wireframe topology across diner seating, hanging lamps, and small-scale tabletop props.",
        type: "gallery",
        items: work.wireframes,
        cols: 3,
        aspect: "75"
      });
      return chapters;
    }

    if (work.id === "alvar-caveguardian") {
      chapters.push({
        id: "sec-video",
        nav: zh ? "01 展示影片" : "01 UE Cinematic",
        kicker: zh ? "01 / Unreal Engine 即時動態展示" : "01 / Real-Time Unreal Engine Motion",
        title: zh ? "洞穴守護者即時引擎運鏡影片" : "Cave Guardian Real-Time Showcase Video",
        sub: zh ? "在 Unreal Engine 洞穴場景中呈現即時光影、漂浮孢子氛圍與角色氣場。" : "Real-time Unreal Engine presentation capturing volumetric shafts, bioluminescent cave atmosphere, and character presence.",
        type: "videos",
        items: work.videos
      });
      chapters.push({
        id: "sec-unreal",
        nav: zh ? "02 UE 洞穴精渲 (8)" : "02 Unreal Renders (8)",
        kicker: zh ? "02 / Unreal Engine 洞穴佈景與燈光" : "02 / Unreal Engine Cavern Lighting",
        title: zh ? "體積光與洞穴守護者氛圍大片" : "Atmospheric Cavern & Rim-Light Stills",
        sub: zh ? "結合精選商城地形道具進行關卡佈置與燈光調校，烘托 Alvar 守護洞穴的戲劇張力。" : "Level dressing and moody volumetric lighting assembled in Unreal Engine to frame Alvar within his subterranean domain.",
        type: "gallery",
        items: work.unrealRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-studio",
        nav: zh ? "03 角色影棚渲染 (7)" : "03 Character Lookdev (7)",
        kicker: zh ? "03 / 角色多角度影棚 Lookdev" : "03 / Character Turnaround & Close-Ups",
        title: zh ? "頭盔、皮膚紋理、臂刃與長矛特寫" : "Armor, Skin Shading & Weapon Turnarounds",
        sub: zh ? "純淨背景檢視角狀頭盔、部落刺青、金屬戰損與武器比例。" : "Neutral studio lighting isolating horned helmet details, anatomical skin shading, gauntlets, and spear proportions.",
        type: "gallery",
        items: work.studioRenders,
        cols: 3,
        aspect: "75"
      });
      chapters.push({
        id: "sec-painter",
        nav: zh ? "04 Substance Painter 視口 (2)" : "04 Painter Viewport (2)",
        kicker: zh ? "04 / Substance 3D Painter PBR 視口" : "04 / Substance 3D Painter Viewport",
        title: zh ? "正背材質圖層與高光粗糙度檢視" : "Front & Rear PBR Layer Stack",
        sub: zh ? "呈現角色本體與長矛之實際貼圖製作視口。" : "Direct Substance 3D Painter viewport captures showing skin, leather, and weathered metal lookdev.",
        type: "gallery",
        items: work.substanceViewport,
        cols: 2
      });
      chapters.push({
        id: "sec-sculpt",
        nav: zh ? "05 ZBrush 白模 (5)" : "05 ZBrush Sculpt (5)",
        kicker: zh ? "05 / ZBrush 原創高模雕刻" : "05 / ZBrush High-Poly Sculpt",
        title: zh ? "純白模肌肉解剖與裝甲體塊" : "Unshaded Anatomy & Armor Sculpt",
        sub: zh ? "完整呈現原創角色在 ZBrush 階段的肌肉結構、頭角輪廓與長矛造型。" : "High-poly ZBrush sculpt passes demonstrating anatomical forms, silhouette balance, and gear design.",
        type: "gallery",
        items: work.sculptRenders,
        cols: 3,
        aspect: "75"
      });
      return chapters;
    }

    if (work.id === "warrior-m54") {
      chapters.push({
        id: "sec-beauty",
        nav: zh ? "01 精渲畫廊 (6)" : "01 Beauty Renders (6)",
        kicker: zh ? "01 / Substance 3D Painter 直接算圖" : "01 / Substance 3D Painter Direct Renders",
        title: zh ? "外星戰士精雕金漆裝甲半身像" : "Ornate Alien Warrior Bust — Multi-Angle Stills",
        sub: zh ? "在 Substance 3D Painter 中完成全流程貼圖與影棚算圖，細膩展現皮膚皺摺、金屬舊化與繁複金飾浮雕。" : "Textured and rendered entirely inside Substance 3D Painter, highlighting weathered alien skin, tarnished gold filigree, and layered armor plating.",
        type: "gallery",
        items: work.beautyRenders,
        cols: 3,
        aspect: "75"
      });
      chapters.push({
        id: "sec-painter",
        nav: zh ? "02 Substance Painter 視口 (2)" : "02 Painter Viewport (2)",
        kicker: zh ? "02 / Substance 3D Painter 實時視口" : "02 / Substance 3D Painter Viewport",
        title: zh ? "PBR 材質球與燈光調校視口" : "PBR Material Stack & Viewport Lookdev",
        sub: zh ? "展示實際材質圖層結構與實時算圖視口效果。" : "Live Substance 3D Painter viewport captures inspecting metallic roughness breakup and lighting response.",
        type: "gallery",
        items: work.substanceViewport,
        cols: 2
      });
      chapters.push({
        id: "sec-sculpt",
        nav: zh ? "03 ZBrush 高模 (4)" : "03 ZBrush Sculpt (4)",
        kicker: zh ? "03 / ZBrush 高精度細節雕刻" : "03 / ZBrush High-Poly Sculpt",
        title: zh ? "頭盔浮雕紋飾與面部生物細節" : "Engraved Filigree & Organic Sculpt Passes",
        sub: zh ? "純白模近距離檢視頭冠雕花、肩甲紋理與頭骨背刺結構。" : "Unshaded ZBrush sculpt views revealing intricate armor relief carvings, cranial ridges, and fine skin folds.",
        type: "gallery",
        items: work.sculptRenders,
        cols: 2
      });
      chapters.push({
        id: "sec-wireframes",
        nav: zh ? "04 優化拓撲 (2)" : "04 Wireframes (2)",
        kicker: zh ? "04 / 優化低模拓撲布線" : "04 / Optimized Mesh Topology",
        title: zh ? "精簡重拓撲結構檢視" : "Optimized Low-Poly Wireframe Passes",
        sub: zh ? "展示高模烘焙後兼顧輪廓精度與效能的優化網格布線。" : "Clean, production-optimized wireframe topology retaining sharp armor silhouettes for PBR baking.",
        type: "gallery",
        items: work.wireframes,
        cols: 2
      });
      return chapters;
    }

    if (work.id === "kiz-studios-might-mayhem") {
      chapters.push({
        id: "sec-trailer",
        nav: zh ? "01 遊戲預告片" : "01 Game Trailer",
        kicker: zh ? "01 / 已發行手機遊戲官方預告" : "01 / Shipped Mobile Game Trailer",
        title: zh ? "《Might & Mayhem》官方宣傳影片" : "Might & Mayhem — Official Trailer",
        sub: zh ? "Kiz Studios 發行之風格化奇幻手機遊戲實機宣傳預告。" : "Official trailer for Kiz Studios’ shipped stylized mobile title Might & Mayhem.",
        type: "videos",
        items: work.videos
      });
      chapters.push({
        id: "sec-characters",
        nav: zh ? "02 角色與怪物 (15)" : "02 Characters & Creatures (15)",
        kicker: zh ? "02 / 風格化低模角色與奇幻怪物" : "02 / Stylized Low-Poly Characters & Creatures",
        title: zh ? "英雄、Boss、機甲與奇幻生物精選" : "Heroes, Bosses, Mechs & Fantasy Creatures",
        sub: zh ? "嚴格遵守行動端面數預算與手繪風格化比例，負責本區所有 3D 角色與怪物模型建置。" : "Curated selection of stylized characters, multi-tier evolutions, and creatures modeled under strict mobile polygon budgets.",
        type: "gallery",
        items: work.characterRenders,
        cols: 3,
        aspect: "75"
      });
      chapters.push({
        id: "sec-props",
        nav: zh ? "03 載具與建築 (9)" : "03 Vehicles & Props (9)",
        kicker: zh ? "03 / 風格化載具、建築與道具組" : "03 / Stylized Vehicles, Buildings & Props",
        title: zh ? "復古雙翼機、油罐車、營地建築與實驗室道具" : "Vintage Biplane, Tanker Truck, Structures & Lab Props",
        sub: zh ? "涵蓋多題材風格化載具、奇幻營帳建築與科幻實驗室道具資產。" : "Stylized production vehicles, fantasy camp structures, and sci-fi prop packs built for mobile real-time engines.",
        type: "gallery",
        items: work.propRenders,
        cols: 3,
        aspect: "75"
      });
      chapters.push({
        id: "sec-breakdowns",
        nav: zh ? "04 線框與原畫 (12)" : "04 Wireframes & Concepts (12)",
        kicker: zh ? "04 / 低模拓撲線框與工作室原畫對照" : "04 / Low-Poly Wireframes & Concept Sheets",
        title: zh ? "手遊級低模布線、白模與官方設定稿" : "Mobile Topology Wireframes, Clay & Studio Concepts",
        sub: zh ? "展示極致精簡且輪廓俐落的遊戲拓撲布線，並附上 Kiz Studios 專案原畫設定稿對照。" : "Clean low-poly wireframe and clay breakdowns paired with selected studio concept sheets from the production pipeline.",
        type: "gallery",
        items: work.breakdownRenders,
        cols: 3,
        aspect: "75"
      });
      return chapters;
    }

    if (work.id === "weston-game-lab-characters") {
      const vidById = (id) => (work.videos || []).find((v) => v.id === id);
      chapters.push({
        id: "sec-agent11",
        nav: zh ? "01 Agent11 (影片 + 9 圖)" : "01 Agent11 (Video + 9 Images)",
        kicker: zh ? "01 / 角色 01 — Agent11" : "01 / Character 01 — Agent11",
        title: zh ? "Agent11：角色動畫、精渲、表情原畫與拓撲" : "Agent11 — Animation, Lookdev, Expressions & Topology",
        sub: zh ? "完整呈現 Agent11 角色動畫演示、未來科技緊身戰衣、全息平板道具、概念表情設定、Substance Painter 貼圖與乾淨關節布線。" : "Complete pipeline for Agent11—character animation reel, sci-fi tech-suit lookdev with holographic tablet, expression concept sheet, Substance Painter texture stack, ZBrush sculpt, and deformation topology.",
        type: "video-gallery",
        video: vidById("agent11"),
        items: work.agent11Renders,
        cols: 3,
        aspect: "75"
      });
      chapters.push({
        id: "sec-director",
        nav: zh ? "02 Director (影片 + 3D + 12 圖)" : "02 Director (Video + 3D + 12 Images)",
        kicker: zh ? "02 / 角色 02 — Director" : "02 / Character 02 — Director",
        title: zh ? "Director：角色動畫、即時 3D 檢視、精渲與線框" : "Director — Animation, 3D Viewer, Renders & Wireframes",
        sub: zh ? "完整收錄 Director 角色動畫展示、頁面內建 Sketchfab 即時 3D 模型、多角度精渲、設定稿、ZBrush 高模、Substance Painter UV 貼圖與動畫級拓撲布線。" : "Full character suite for Director—animation showcase, embedded interactive Sketchfab 3D model, final posed renders, studio turnaround concept, ZBrush sculpt, Substance Painter UVs, and animation-ready wireframes.",
        type: "video-gallery",
        video: vidById("director"),
        sketchfab: work.sketchfab,
        items: work.directorRenders,
        cols: 3,
        aspect: "75"
      });
      chapters.push({
        id: "sec-charx",
        nav: zh ? "03 Character X (影片 + 8 圖)" : "03 Character X (Video + 8 Images)",
        kicker: zh ? "03 / 角色 03 — Character X" : "03 / Character 03 — Character X",
        title: zh ? "Character X：角色動畫、多角度轉台與 ZBrush 雕刻" : "Character X — Animation, Turnaround & ZBrush Sculpt",
        sub: zh ? "呈現街頭風格角色 X 的動態動畫展示、T-Pose 轉台、動態姿勢、原畫探索與 ZBrush 高模雕刻流程。" : "Stylized street-wear character X presented with its animation showcase, full turnaround angles, posed turntable, concept explorations, and ZBrush high-poly sculpt.",
        type: "video-gallery",
        video: vidById("character-x"),
        items: work.characterXRenders,
        cols: 3,
        aspect: "75"
      });
      return chapters;
    }

    if (work.id === "rv-on-the-road") {
      chapters.push({
        id: "sec-video",
        nav: zh ? "01 實機影片" : "01 UE Flythrough",
        kicker: zh ? "01 / Unreal Engine 即時運鏡展示" : "01 / Real-Time Unreal Engine Motion",
        title: zh ? "峽谷公路即時場景運鏡影片" : "Canyon Highway Real-Time Showcase",
        sub: zh ? "即時渲染呈現公路遠景、自然光雲層與地形多層次材質細節。" : "Real-time Unreal Engine flythrough highlighting canyon depth, sunlit asphalt, and seamless terrain transitions.",
        type: "videos",
        items: work.videos
      });
      chapters.push({
        id: "sec-unreal",
        nav: zh ? "02 UE 實景 (6)" : "02 Unreal Renders (6)",
        kicker: zh ? "02 / Unreal Engine 峽谷公路實景" : "02 / Unreal Engine Environment Stills",
        title: zh ? "多角度地形置換與自然過渡算圖" : "Canyon Highway & Terrain Blending Stills",
        sub: zh ? "結合精選商城道具佈景，重點調校柏油路、碎石路肩、草地與岩坡間的自然銜接。" : "Focused on natural transitions across cracked asphalt, gravel shoulders, dry scrub, and cliff faces.",
        type: "gallery",
        items: work.unrealRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-tech",
        nav: zh ? "03 通道拆解 (1)" : "03 Buffer Breakdown (1)",
        kicker: zh ? "03 / Unreal Engine Buffer 視覺化通道" : "03 / Unreal Engine Buffer Visualization",
        title: zh ? "法線、粗糙度與多材質混合技術拆解" : "Normals, Roughness & Terrain Blend Passes",
        sub: zh ? "透過 Unreal Engine 渲染通道檢視地形置換與 PBR 材質混合均勻度。" : "Diagnostic Unreal Engine buffer visualization validating displacement and multi-layer material blending.",
        type: "gallery",
        items: work.techPasses,
        cols: 1
      });
      return chapters;
    }

    if (work.id === "jeep-wrangler-1997") {
      chapters.push({
        id: "sec-video",
        nav: zh ? "01 運鏡影片" : "01 Cinematic Video",
        kicker: zh ? "01 / Unreal Engine 即時運鏡" : "01 / Real-Time Unreal Engine Cinematic",
        title: zh ? "1997 吉普車公路加油站動態展示" : "1997 Jeep Wrangler — Real-Time Showcase",
        sub: zh ? "以 Unreal Engine 即時鏡頭動態呈現自然日光、樹影搖曳與場景佈置氛圍。" : "Real-time Unreal Engine camera sequence highlighting daylight mood, roadside set dressing, and cinematic framing.",
        type: "videos",
        items: work.videos
      });
      chapters.push({
        id: "sec-unreal",
        nav: zh ? "02 UE 實景 (8)" : "02 Unreal Renders (8)",
        kicker: zh ? "02 / Unreal Engine 場景佈置與燈光" : "02 / Unreal Engine Set Dressing & Lighting",
        title: zh ? "復古加油站、植被前景與日光構圖" : "Roadside Gas Station & Daylight Stills",
        sub: zh ? "善用植被前景構圖、老式加油機與公路標牌營造真實寫意的戶外電影鏡頭。" : "Layered foreground foliage, vintage fuel pumps, and crisp sunlight angles crafting cinematic roadside compositions.",
        type: "gallery",
        items: work.unrealRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-clay",
        nav: zh ? "03 白模燈光 (4)" : "03 Detail Lighting (4)",
        kicker: zh ? "03 / Unreal Engine Detail Lighting 白模通道" : "03 / Unreal Engine Detail Lighting Passes",
        title: zh ? "純光影層次與場景配置檢視" : "Unshaded Lighting & Layout Breakdown",
        sub: zh ? "剝離貼圖色彩，純粹檢視日光陰影投射、空間縱深與場景動線配置。" : "Stripped of base color to evaluate direct sunlight shadows, spatial depth, and set-dressing balance.",
        type: "gallery",
        items: work.clayRenders,
        cols: 2
      });
      return chapters;
    }

    if (work.id === "low-poly-stylized-city") {
      chapters.push({
        id: "sec-unreal",
        nav: zh ? "01 城市實景 (7)" : "01 Stylized City Views (7)",
        kicker: zh ? "01 / Unreal Engine 風格化關卡佈局" : "01 / Unreal Engine Stylized Level Layout",
        title: zh ? "鳥瞰廣場、街區動線與戶外咖啡座佈景" : "Aerial Plaza, Streets & Set-Dressing Views",
        sub: zh ? "負責全區資產置入、道路規劃與街頭細節佈置，打造色彩活潑且層次分明的低模風格化城鎮。" : "Full Unreal Engine asset placement, road routing, and street-level set dressing across aerial and pedestrian viewpoints.",
        type: "gallery",
        items: work.unrealRenders,
        cols: 3
      });
      return chapters;
    }

    if (work.id === "jungle-stylized") {
      chapters.push({
        id: "sec-unreal",
        nav: zh ? "01 叢林與載具 (12)" : "01 Stylized Jungle (12)",
        kicker: zh ? "01 / Unreal Engine 熱帶叢林與載具貼圖" : "01 / Unreal Engine Stylized Jungle & Vehicle",
        title: zh ? "樹冠體積光、六輪越野車與林道氛圍" : "Volumetric God Rays, Textured 6×6 & Trails",
        sub: zh ? "在 Substance 3D Painter 中繪製風格化越野車貼圖，並在 Unreal Engine 中搭建高密度熱帶植栽與體積光氛圍。" : "Custom-textured 6×6 jungle vehicle staged inside a lush Unreal Engine stylized biome with volumetric canopy sunbeams.",
        type: "gallery",
        items: work.unrealRenders,
        cols: 3
      });
      return chapters;
    }

    if (work.id === "tire-tread-generator") {
      chapters.push({
        id: "sec-video",
        nav: zh ? "01 滑桿示範影片" : "01 Slider Demo Video",
        kicker: zh ? "01 / SBSAR 實機參數切換示範" : "01 / Real-Time SBSAR Parameter Demo",
        title: zh ? "Seed 與風格滑桿一鍵生成 20+ 種輪胎胎紋" : "20+ Automotive Tread Patterns via Live Sliders",
        sub: zh ? "示範將 Substance Designer 產出的 SBSAR 匯入 Substance Painter 後，即時切換多種胎紋幾何。" : "Live demonstration inside Substance 3D Painter cycling through 20+ procedural tire tread patterns in seconds.",
        type: "videos",
        items: work.videos
      });
      chapters.push({
        id: "sec-patterns",
        nav: zh ? "02 胎紋變體 (8)" : "02 Tread Variations (8)",
        kicker: zh ? "02 / 同機位多款程序化胎紋輸出" : "02 / Procedural Tread Output Matrix",
        title: zh ? "公路胎、雨胎與全地形越野胎紋實測" : "Touring, Sport & All-Terrain Tread Variations",
        sub: zh ? "同一組輪胎網格無需重新建模，僅靠 SBSAR 參數即可輸出截然不同的高精準法線與置換胎紋。" : "Identical wheel geometry driven purely by procedural SBSAR height, normal, and roughness outputs.",
        type: "gallery",
        items: work.patternRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-wireframes",
        nav: zh ? "03 輪圈線框 (2)" : "03 Wheel Topology (2)",
        kicker: zh ? "03 / 輪胎與鋁圈基礎拓撲" : "03 / Base Wheel & Tire Topology",
        title: zh ? "乾淨的圓柱胎面與多輻輪圈布線" : "Clean Tire Barrel & Alloy Rim Wireframes",
        sub: zh ? "展示承載程序化置換貼圖的均勻四邊形布線結構。" : "Even quad distribution engineered to support clean procedural height and normal baking.",
        type: "gallery",
        items: work.wireframes,
        cols: 2
      });
      return chapters;
    }

    if (work.id === "old-brick-wall") {
      chapters.push({
        id: "sec-video",
        nav: zh ? "01 UE 參數示範" : "01 UE Slider Demo",
        kicker: zh ? "01 / Substance Designer → Unreal Engine 即時調控" : "01 / Live SBSAR Sliders in Unreal Engine",
        title: zh ? "紅磚排列、水泥剝落與色調即時變化" : "Parametric Brick, Cement & Color Weathering",
        sub: zh ? "完整演示在 Unreal Engine 內透過 SBSAR 參數滑桿數秒切換不同風化程度的紅磚牆面。" : "Real-time demonstration inside Unreal Engine adjusting brick patterns, peeling plaster, and mortar weathering via SBSAR sliders.",
        type: "videos",
        items: work.videos
      });
      chapters.push({
        id: "sec-states",
        nav: zh ? "02 材質變體 (5)" : "02 Material States (5)",
        kicker: zh ? "02 / 多階段風化與灰泥剝落狀態" : "02 / Multi-Stage Weathering Previews",
        title: zh ? "從潔淨老磚到重度水泥剝落之五組預設" : "Five Parametric Brick & Plaster Presets",
        sub: zh ? "同一套 SBSAR 節點網路即可涵蓋輕微斑駁、中度剝落至大面積灰泥殘留。" : "Single procedural graph spanning clean aged brickwork through heavy deteriorated plaster coverage.",
        type: "gallery",
        items: work.materialRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-graphs",
        nav: zh ? "03 節點與貼圖 (4)" : "03 Node Graph & Maps (4)",
        kicker: zh ? "03 / Substance 3D Designer 節點網路與 2D 通道" : "03 / Substance 3D Designer Graph & 2D Maps",
        title: zh ? "完整節點架構、Base Color 與裂縫遮罩" : "Procedural Graph, Albedo & Weathering Masks",
        sub: zh ? "檢視程序化灰泥邊緣破損遮罩、磚縫高度圖與暴露參數設計。" : "Inspection of the full Substance Designer node graph alongside 2D Base Color and procedural crack masks.",
        type: "gallery",
        items: work.substanceGraphs,
        cols: 2
      });
      return chapters;
    }

    if (work.id === "metal-sheet-wood-board") {
      chapters.push({
        id: "sec-video",
        nav: zh ? "01 材質轉台影片" : "01 Material Turntable",
        kicker: zh ? "01 / Unreal Engine 即時材質轉台" : "01 / Real-Time Unreal Engine Turntable",
        title: zh ? "鏽蝕波浪鐵皮與舊木板動態光影檢視" : "Corrugated Rust Iron & Timber — Live Render",
        sub: zh ? "在 Unreal Engine 中檢視波浪鐵皮高光反射、鐵鏽粗糙度變化與木紋立體感。" : "Real-time Unreal Engine lighting sweep validating metallic sheen, matte rust breakup, and wood grain relief.",
        type: "videos",
        items: work.videos
      });
      chapters.push({
        id: "sec-previews",
        nav: zh ? "02 材質預覽 (3)" : "02 Material Previews (3)",
        kicker: zh ? "02 / 3D 幾何與 2D 無縫貼圖預覽" : "02 / 3D Surface & 2D Tileable Previews",
        title: zh ? "圓柱算圖、立方體轉角與無縫平鋪檢視" : "Cylinder Render, Cube Relief & 2D Tileable Map",
        sub: zh ? "完整呈現鍍鋅鐵皮波紋、工業螺栓固定件與老化木框的複合材質層次。" : "Composite material breakdown showing corrugated iron ridges, bolt fasteners, rust, and aged wood framing.",
        type: "gallery",
        items: work.materialRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-graphs",
        nav: zh ? "03 節點圖 (2)" : "03 Designer Graphs (2)",
        kicker: zh ? "03 / Substance 3D Designer 節點網路" : "03 / Substance 3D Designer Node Graphs",
        title: zh ? "程序化複合材質節點架構" : "Procedural Composite Node Architecture",
        sub: zh ? "展示鐵皮波紋生成、鏽蝕遮罩混合與木板拼縫之清晰節點脈絡。" : "Clean Substance 3D Designer graph structure uniting metal corrugation, rust masking, and timber planks.",
        type: "gallery",
        items: work.substanceGraphs,
        cols: 2
      });
      return chapters;
    }

    if (work.id === "substance-painter-lookdev-suite") {
      chapters.push({
        id: "sec-fridge-compare",
        nav: zh ? "01 鏽蝕對比 (3)" : "01 Rust Compare (3)",
        kicker: zh ? "01 / 研究 01 — Retail Fridge 智能鏽蝕材質" : "01 / Study 01 — Retail Fridge Smart Rust Material",
        title: zh ? "全新潔淨 ↔ 自研智能鏽蝕材質 同機位拖拽對比" : "Clean Factory vs. Custom Rust Smart Material Slider",
        sub: zh ? "拖曳滑塊即時檢視三個機位下，在 Substance 3D Painter 中自研智能鏽蝕材質球對烤漆剝落與邊緣鏽蝕的表現（模型來源：Adobe 免費範例資產）。" : "Drag horizontally across three aligned camera angles to compare clean factory paint against the custom Substance 3D Painter Rust Smart Material (base mesh: Adobe sample asset).",
        type: "compare",
        compare: work.fridgeCompare
      });
      chapters.push({
        id: "sec-fridge-video",
        nav: zh ? "02 智能材質影片" : "02 Smart Mat Demo",
        kicker: zh ? "02 / Substance 3D Painter 實機套用示範" : "02 / Substance 3D Painter Live Application",
        title: zh ? "智能鏽蝕材質球快速套用流程錄影" : "Custom Rust Smart Material Workflow Video",
        sub: zh ? "完整展示自研智能鏽蝕材質球的圖層邏輯與一鍵套用調整過程。" : "Step-by-step demonstration applying and tuning the custom Rust Smart Material inside Substance 3D Painter.",
        type: "videos",
        items: work.videos
      });
      chapters.push({
        id: "sec-smg45",
        nav: zh ? "03 SMG-45 (3D + 9 圖)" : "03 SMG-45 (3D + 9 Images)",
        kicker: zh ? "03 / 研究 02 — SMG-45 戰術槍械表面表現" : "03 / Study 02 — SMG-45 Weapon Lookdev",
        title: zh ? "即時 3D 檢視與霧黑古銅、橄欖綠、城市數碼三套塗裝" : "Interactive 3D Viewer & Three Tactical Finishes",
        sub: zh ? "可直接在頁面拖曳旋轉 Sketchfab 即時 3D 模型，並檢視在 Adobe 範例 SMG-45 模型上調校的三組寫實金屬磨損與迷彩塗裝。" : "Orbit and inspect the live Sketchfab 3D model directly below, followed by three distinct realistic weapon finishes authored in Substance 3D Painter across Adobe’s SMG-45 sample mesh.",
        type: "sketchfab-gallery",
        sketchfab: work.sketchfab,
        items: work.smgRenders,
        cols: 3
      });
      chapters.push({
        id: "sec-stylized",
        nav: zh ? "04 風格化貼圖 (12)" : "04 Stylized Texturing (12)",
        kicker: zh ? "04 / 研究 03 — 風格化角色織品、針腳與毛皮" : "04 / Study 03 — Stylized Fabric, Stitching & Fur",
        title: zh ? "微距布紋刺繡、Substance Painter 視口與六款風格化角色精選" : "Fabric Macros, Painter Viewports & Character Roster",
        sub: zh ? "負責所有交付角色之材質設定與貼圖繪製，精選呈現帽飾編織微距、金屬法老頭冠與風格化毛皮表現。" : "Curated lookdev showcase across six stylized cat and dog characters, highlighting woven hat macros, gilded Egyptian headdresses, and soft stylized fur.",
        type: "gallery",
        items: work.stylizedRenders,
        cols: 3,
        aspect: "75"
      });
      return chapters;
    }

    return chapters;
  }

  function renderWork() {
    const root = document.getElementById("work-root");
    const chapSlot = document.getElementById("chapter-nav-slot");
    if (!root || !WORK) return;

    document.title = `${t(WORK.title)} — ChiaHao Liu | Senior 3D Artist`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && WORK.summary) metaDesc.setAttribute("content", t(WORK.summary));
    const canonLink = document.querySelector('link[rel="canonical"]');
    if (canonLink) canonLink.setAttribute("href", `https://www.chiahaoliu.com/works/${encodeURIComponent(WORK.id)}/`);
    const crumbEl = document.getElementById("header-crumb");
    if (crumbEl) crumbEl.textContent = `/ Works / ${WORK.code} ${t(WORK.title)}`;

    const chapters = buildChapters(WORK);

    // Sticky Chapter Nav
    if (chapSlot) {
      chapSlot.innerHTML = `
        <nav class="chapter-nav" aria-label="Project Chapters">
          <div class="container chapter-nav-inner no-scrollbar">
            <a href="${BASE}index.html#sec-works" class="chap-link" style="color:var(--site-ink-muted);">${esc(ui("work_back"))}</a>
            <span style="opacity:0.25;">|</span>
            ${chapters.map((ch) => `<a href="#${ch.id}" data-chapter="${ch.id}" class="chap-link">${esc(ch.nav.replace(/^\d+\s+/, ""))}</a>`).join("")}
          </div>
        </nav>`;
    }

    // Collect every lightboxable image across all galleries for seamless prev/next browsing
    const zh = getLang() === "zh";
    function itemLabel(item) {
      if (!item) return t(WORK.title);
      if (zh && item.labelZh) return item.labelZh;
      return t(item.label) || t(WORK.title);
    }

    const allLightboxItems = [];
    function registerGallery(items) {
      return items.map((item) => {
        const idx = allLightboxItems.length;
        const caption = itemLabel(item);
        const resolvedSrc = assetUrl(item.src);
        allLightboxItems.push({ src: resolvedSrc, label: caption });
        return { ...item, src: resolvedSrc, displayLabel: caption, lbIdx: idx };
      });
    }

    const heroSrc = assetUrl(WORK.heroImage || WORK.cover);
    const creditsHtml = (WORK.credits || []).length
      ? `<div class="hero-credits">
          ${WORK.credits.map((c) => `${esc(t(c.role))}: <a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.name)} ↗</a>`).join(" · ")}
         </div>`
      : "";

    const bodySummaryHtml = WORK.quote
      ? `<blockquote class="hero-quote">${esc(t(WORK.quote))}</blockquote>`
      : `<p class="hero-desc">${esc(t(WORK.summary))}</p>`;

    const sectionsHtml = chapters.map((ch) => {
      let inner = "";

      if (ch.type === "gallery") {
        const reg = registerGallery(ch.items || []);
        const gridClass = ch.cols === 1 ? "" : ch.cols === 2 ? "media-grid-2" : "media-grid-3";
        const aspectClass = ch.aspect === "75" ? "thumb-frame--75" : "";
        inner = `
          <div class="${gridClass}">
            ${reg.map((img) => `
              <figure class="thumb-card" data-lb-idx="${img.lbIdx}">
                <div class="thumb-frame ${aspectClass}">
                  <img src="${esc(img.src)}" alt="${esc(img.displayLabel)}" class="thumb-img" loading="lazy" decoding="async" />
                </div>
                <figcaption class="thumb-cap">
                  <span>${esc(img.displayLabel)}</span>
                  <span class="mono" style="opacity:0.55;font-size:0.7rem;">⤢</span>
                </figcaption>
              </figure>`).join("")}
          </div>`;
      } else if (ch.type === "gallery-lineup") {
        const regLineup = registerGallery(ch.lineup || []);
        const regRest = registerGallery(ch.items || []);
        inner = `
          <div class="media-grid-2" style="margin-bottom:18px;">
            ${regLineup.map((img) => `
              <figure class="thumb-card" data-lb-idx="${img.lbIdx}">
                <div class="thumb-frame">
                  <img src="${esc(img.src)}" alt="${esc(img.displayLabel)}" class="thumb-img" loading="lazy" decoding="async" />
                </div>
                <figcaption class="thumb-cap">
                  <span>${esc(img.displayLabel)}</span>
                  <span class="mono" style="opacity:0.55;font-size:0.7rem;">⤢</span>
                </figcaption>
              </figure>`).join("")}
          </div>
          <div class="media-grid-3">
            ${regRest.map((img) => `
              <figure class="thumb-card" data-lb-idx="${img.lbIdx}">
                <div class="thumb-frame">
                  <img src="${esc(img.src)}" alt="${esc(img.displayLabel)}" class="thumb-img" loading="lazy" decoding="async" />
                </div>
                <figcaption class="thumb-cap">
                  <span>${esc(img.displayLabel)}</span>
                  <span class="mono" style="opacity:0.55;font-size:0.7rem;">⤢</span>
                </figcaption>
              </figure>`).join("")}
          </div>`;
      } else if (ch.type === "video-gallery") {
        const v = ch.video;
        const sf = ch.sketchfab;
        const reg = registerGallery(ch.items || []);
        const gridClass = ch.cols === 1 ? "" : ch.cols === 2 ? "media-grid-2" : "media-grid-3";
        const aspectClass = ch.aspect === "75" ? "thumb-frame--75" : "";
        const videoBlock = v ? `
          <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:22px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <span style="font-size:0.9rem;font-weight:500;">${esc(t(v.label))}</span>
              <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" class="mono" style="font-size:0.74rem;color:var(--site-accent);text-decoration:underline;text-underline-offset:4px;">
                ${esc(ui("work_watch_yt"))}
              </a>
            </div>
            <div class="embed-frame">
              <iframe
                src="https://www.youtube-nocookie.com/embed/${esc(v.youtubeId)}?autoplay=1&mute=1&loop=1&playlist=${esc(v.youtubeId)}&playsinline=1&rel=0&modestbranding=1&enablejsapi=1"
                title="${esc(t(v.label))}"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen></iframe>
            </div>
          </div>` : "";
        const sfBlock = sf ? `
          <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:22px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <span style="font-size:0.9rem;font-weight:500;">${zh ? "Sketchfab 3D 即時互動檢視" : "Sketchfab 3D Interactive Viewer"}</span>
              <a href="${esc(sf.url)}" target="_blank" rel="noopener noreferrer" class="mono" style="font-size:0.74rem;color:var(--site-accent);text-decoration:underline;text-underline-offset:4px;">
                ${esc(ui("work_open_sf"))}
              </a>
            </div>
            <div class="embed-frame">
              <iframe
                title="Sketchfab 3D Viewer"
                src="https://sketchfab.com/models/${esc(sf.uid)}/embed?ui_theme=dark&dnt=1"
                loading="lazy"
                allow="autoplay; fullscreen; xr-spatial-tracking"
                allowfullscreen></iframe>
            </div>
          </div>` : "";
        inner = `
          ${videoBlock}
          ${sfBlock}
          <div class="${gridClass}">
            ${reg.map((img) => `
              <figure class="thumb-card" data-lb-idx="${img.lbIdx}">
                <div class="thumb-frame ${aspectClass}">
                  <img src="${esc(img.src)}" alt="${esc(img.displayLabel)}" class="thumb-img" loading="lazy" decoding="async" />
                </div>
                <figcaption class="thumb-cap">
                  <span>${esc(img.displayLabel)}</span>
                  <span class="mono" style="opacity:0.55;font-size:0.7rem;">⤢</span>
                </figcaption>
              </figure>`).join("")}
          </div>`;
      } else if (ch.type === "videos") {
        const vids = ch.items || [];
        const gridClass = vids.length > 1 ? "media-grid-2" : "";
        inner = `
          <div class="${gridClass}">
            ${vids.map((v) => v.mp4 ? `
              <div style="display:flex;flex-direction:column;gap:10px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                  <span style="font-size:0.9rem;font-weight:500;">${esc(t(v.label))}</span>
                </div>
                <div class="embed-frame">
                  <video autoplay loop muted controls playsinline preload="metadata" ${v.poster ? `poster="${esc(assetUrl(v.poster))}"` : ""} style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000;">
                    <source src="${esc(assetUrl(v.mp4))}" type="video/mp4" />
                  </video>
                </div>
              </div>` : `
              <div style="display:flex;flex-direction:column;gap:10px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                  <span style="font-size:0.9rem;font-weight:500;">${esc(t(v.label))}</span>
                  <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" class="mono" style="font-size:0.74rem;color:var(--site-accent);text-decoration:underline;text-underline-offset:4px;">
                    ${esc(ui("work_watch_yt"))}
                  </a>
                </div>
                <div class="embed-frame">
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/${esc(v.youtubeId)}?autoplay=1&mute=1&loop=1&playlist=${esc(v.youtubeId)}&playsinline=1&rel=0&modestbranding=1&enablejsapi=1"
                    title="${esc(t(v.label))}"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen></iframe>
                </div>
              </div>`).join("")}
          </div>`;
      } else if (ch.type === "sketchfab-gallery") {
        const sf = ch.sketchfab;
        const reg = registerGallery(ch.items || []);
        const gridClass = ch.cols === 1 ? "" : ch.cols === 2 ? "media-grid-2" : "media-grid-3";
        const aspectClass = ch.aspect === "75" ? "thumb-frame--75" : "";
        const sfBlock = sf ? `
          <div style="display:flex;justify-content:flex-end;margin-bottom:10px;">
            <a href="${esc(sf.url)}" target="_blank" rel="noopener noreferrer" class="mono" style="font-size:0.74rem;color:var(--site-accent);text-decoration:underline;text-underline-offset:4px;">
              ${esc(ui("work_open_sf"))}
            </a>
          </div>
          <div class="embed-frame" style="margin-bottom:22px;">
            <iframe
              title="Sketchfab 3D Viewer"
              src="https://sketchfab.com/models/${esc(sf.uid)}/embed?ui_theme=dark&dnt=1"
              loading="lazy"
              allow="autoplay; fullscreen; xr-spatial-tracking"
              allowfullscreen></iframe>
          </div>` : "";
        inner = `
          ${sfBlock}
          <div class="${gridClass}">
            ${reg.map((img) => `
              <figure class="thumb-card" data-lb-idx="${img.lbIdx}">
                <div class="thumb-frame ${aspectClass}">
                  <img src="${esc(img.src)}" alt="${esc(img.displayLabel)}" class="thumb-img" loading="lazy" decoding="async" />
                </div>
                <figcaption class="thumb-cap">
                  <span>${esc(img.displayLabel)}</span>
                  <span class="mono" style="opacity:0.55;font-size:0.7rem;">⤢</span>
                </figcaption>
              </figure>`).join("")}
          </div>`;
      } else if (ch.type === "sketchfab") {
        const sf = ch.sketchfab;
        inner = `
          <div style="display:flex;justify-content:flex-end;margin-bottom:10px;">
            <a href="${esc(sf.url)}" target="_blank" rel="noopener noreferrer" class="mono" style="font-size:0.74rem;color:var(--site-accent);text-decoration:underline;text-underline-offset:4px;">
              ${esc(ui("work_open_sf"))}
            </a>
          </div>
          <div class="embed-frame">
            <iframe
              title="Sketchfab 3D Viewer"
              src="https://sketchfab.com/models/${esc(sf.uid)}/embed?ui_theme=dark&dnt=1"
              loading="lazy"
              allow="autoplay; fullscreen; xr-spatial-tracking"
              allowfullscreen></iframe>
          </div>`;
      } else if (ch.type === "compare") {
        inner = `<div id="mount-compare-${ch.id}"></div>`;
      } else if (ch.type === "location" && ch.location) {
        const loc = ch.location;
        const respList = (loc.responsibilities && (loc.responsibilities[getLang()] || loc.responsibilities.en)) || [];
        const creditsRaw = t(loc.creditsNote || "");
        const creditsHtmlLoc = esc(creditsRaw).replace(
          /https:\/\/histoury\.com\/?/g,
          '<a href="https://histoury.com/" target="_blank" rel="noopener noreferrer" style="color:var(--site-accent);text-decoration:underline;text-underline-offset:3px;">histoury.com</a>'
        );
        const regLoc = registerGallery(loc.gallery || []);
        const locVideoHtml = (loc.video && loc.video.youtubeId) ? (() => {
          const vidId = esc(loc.video.youtubeId);
          const ytParams = `autoplay=1&mute=1&loop=1&playlist=${vidId}&rel=0&modestbranding=1&playsinline=1&enablejsapi=1`;
          return `
          <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:26px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <span style="font-size:0.9rem;font-weight:500;">${esc(t(loc.video.label))}</span>
              <a href="${esc(loc.video.url)}" target="_blank" rel="noopener noreferrer" class="mono" style="font-size:0.74rem;color:var(--site-accent);text-decoration:underline;text-underline-offset:4px;">
                ${esc(ui("work_watch_yt"))}
              </a>
            </div>
            <div class="embed-frame">
              <iframe
                id="yt-loc-${esc(loc.id)}"
                src="https://www.youtube.com/embed/${vidId}?${ytParams}"
                title="${esc(t(loc.video.label))}"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen></iframe>
            </div>
          </div>`;
        })() : "";
        inner = `
          ${loc.era ? `<div class="mono" style="font-size:0.74rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--site-accent);margin-top:-10px;margin-bottom:10px;text-align:center;">${esc(t(loc.era))}</div>` : ""}
          ${loc.summary ? `<p style="max-width:78ch;color:var(--site-ink-dim);line-height:1.7;margin:0 auto 24px;text-align:center;">${esc(t(loc.summary))}</p>` : ""}
          ${locVideoHtml}
          ${loc.compare ? `<div id="mount-compare-${ch.id}" style="margin-bottom:26px;"></div>` : ""}
          <div class="media-grid-2" style="margin-bottom:28px;">
            <div style="border:1px solid var(--site-line);background:var(--site-surface);padding:18px 20px;border-radius:4px;">
              <div class="mono" style="font-size:0.72rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--site-accent);margin-bottom:10px;">
                ${zh ? "個人負責項目 · My Responsibilities" : "My Responsibilities"}
              </div>
              <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;color:var(--site-ink);font-size:0.9rem;line-height:1.6;">
                ${respList.map((item) => `<li>${esc(item)}</li>`).join("")}
              </ul>
            </div>
            <div style="border:1px solid var(--site-line);background:var(--site-surface);padding:18px 20px;border-radius:4px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
              <div>
                <div class="mono" style="font-size:0.72rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--site-accent);margin-bottom:10px;">
                  ${zh ? "實機直出與團隊素材說明 · Authenticity & Attribution" : "Raw Capture & Team Attribution"}
                </div>
                <p style="margin:0;color:var(--site-ink-dim);font-size:0.88rem;line-height:1.68;">${creditsHtmlLoc}</p>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-top:1px solid var(--site-line);padding-top:10px;">
                <span class="mono" style="font-size:0.72rem;color:var(--site-ink-dim);">
                  ${zh ? "拖曳上方滑塊比對「遺址掃描 ↔ 3D 重建」" : "Drag the slider above to compare Ruins vs. 3D Reconstruction"}
                </span>
                ${(WORK.links && (WORK.links.appStore || WORK.links.googlePlay || WORK.links.studio)) ? `
                <div style="display:flex;gap:12px;flex-wrap:wrap;">
                  ${WORK.links.appStore ? `<a href="${esc(WORK.links.appStore)}" target="_blank" rel="noopener noreferrer" class="mono" style="font-size:0.74rem;color:var(--site-accent);text-decoration:underline;text-underline-offset:3px;">${zh ? "App Store ↗" : "App Store ↗"}</a>` : ""}
                  ${WORK.links.googlePlay ? `<a href="${esc(WORK.links.googlePlay)}" target="_blank" rel="noopener noreferrer" class="mono" style="font-size:0.74rem;color:var(--site-accent);text-decoration:underline;text-underline-offset:3px;">${zh ? "Google Play ↗" : "Google Play ↗"}</a>` : ""}
                  ${WORK.links.studio ? `<a href="${esc(WORK.links.studio)}" target="_blank" rel="noopener noreferrer" class="mono" style="font-size:0.74rem;color:var(--site-accent);text-decoration:underline;text-underline-offset:3px;">Histoury Inc. ↗</a>` : ""}
                </div>` : ""}
              </div>
            </div>
          </div>
          ${regLoc.length ? `
          <div class="media-grid-3">
            ${regLoc.map((img) => `
              <figure class="thumb-card" data-lb-idx="${img.lbIdx}">
                <div class="thumb-frame">
                  <img src="${esc(img.src)}" alt="${esc(img.displayLabel)}" class="thumb-img" loading="lazy" decoding="async" />
                </div>
                <figcaption class="thumb-cap">
                  <span>${esc(img.displayLabel)}</span>
                  <span class="mono" style="opacity:0.55;font-size:0.7rem;">⤢</span>
                </figcaption>
              </figure>`).join("")}
          </div>` : ""}`;
      } else if (ch.type === "sku") {
        inner = `<div id="mount-sku-${ch.id}"></div>`;
      }

      return `
        <section id="${ch.id}" class="scroll-anchor">
          <div class="work-sec-head">
            <h2 class="work-sec-title">${esc(ch.title)}</h2>
          </div>
          ${inner}
        </section>`;
    }).join("");

    // Prev / Next Ready Works — ordered to match Homepage 5-category order (including Materials)
    const catOrder = (DATA.categories || []).map((c) => c.id);
    const readyWorks = DATA.works
      .filter((w) => w.status === "ready")
      .sort((a, b) => {
        const ca = catOrder.indexOf(a.category);
        const cb = catOrder.indexOf(b.category);
        if (ca !== cb) return (ca === -1 ? 99 : ca) - (cb === -1 ? 99 : cb);
        return 0;
      });
    const curIdx = readyWorks.findIndex((w) => w.id === WORK.id);
    const prevWork = readyWorks[(curIdx - 1 + readyWorks.length) % readyWorks.length];
    const nextWork = readyWorks[(curIdx + 1) % readyWorks.length];

    root.innerHTML = `
      <section class="hero-banner">
        <div class="hero-stage">
          <img src="${esc(heroSrc)}" alt="${esc(t(WORK.title))}" class="hero-bg" fetchpriority="high" decoding="async" />
          <div class="hero-scrim"></div>
          <div class="container hero-content">
            <div class="hero-grid">
              <div>
                <h1 class="hero-title">${esc(t(WORK.title))}</h1>
                ${bodySummaryHtml}
                ${creditsHtml}
              </div>
              <div class="hero-tags">
                ${(WORK.tools || []).map((tool) => `<span class="hero-tag">${esc(tool)}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="meta-strip">
        <div class="container meta-grid">
          ${(WORK.metadata || []).map((m) => `
            <div>
              <div class="meta-label">${esc(t(m.label))}</div>
              <div class="meta-value">${esc(t(m.value))}</div>
            </div>`).join("")}
        </div>
      </section>

      <main class="container page-main">
        ${sectionsHtml}

        <nav class="work-pager" aria-label="Adjacent Works">
          <a href="${workHref(prevWork.id)}" class="pager-link">
            <span class="mono" style="font-size:0.7rem;color:var(--site-ink-dim);text-transform:uppercase;">← ${esc(ui("work_prev"))}</span>
            <span style="font-weight:600;">${esc(t(prevWork.title))}</span>
          </a>
          <a href="${BASE}index.html#sec-works" class="btn btn-ghost">${esc(ui("work_back"))}</a>
          <a href="${workHref(nextWork.id)}" class="pager-link pager-link--next">
            <span class="mono" style="font-size:0.7rem;color:var(--site-ink-dim);text-transform:uppercase;">${esc(ui("work_next"))} →</span>
            <span style="font-weight:600;">${esc(t(nextWork.title))}</span>
          </a>
        </nav>
      </main>
    `;

    // Mount Interactive Widgets
    const resolvePairs = (pairs) => (pairs || []).map((p) => ({
      ...p,
      left: assetUrl(p.left),
      right: assetUrl(p.right)
    }));

    chapters.forEach((ch) => {
      if (ch.type === "compare" && ch.compare) {
        const el = document.getElementById(`mount-compare-${ch.id}`);
        if (el) {
          renderDragSlider(el, {
            leftLabel: t(ch.compare.leftLabel),
            rightLabel: t(ch.compare.rightLabel),
            pairs: resolvePairs(ch.compare.pairs)
          });
        }
      }
      if (ch.type === "location" && ch.location && ch.location.compare) {
        const el = document.getElementById(`mount-compare-${ch.id}`);
        if (el) {
          renderDragSlider(el, {
            leftLabel: t(ch.location.compare.leftLabel),
            rightLabel: t(ch.location.compare.rightLabel),
            pairs: resolvePairs(ch.location.compare.pairs)
          });
        }
      }
      if (ch.type === "sku" && ch.colorways) {
        const el = document.getElementById(`mount-sku-${ch.id}`);
        if (el) renderSkuConfigurator(el, ch.colorways.map((c) => ({ ...c, src: assetUrl(c.src) })));
      }
    });

    // Bind Lightbox clicks
    root.querySelectorAll("[data-lb-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        Lightbox.open(allLightboxItems, Number(card.dataset.lbIdx));
      });
    });

    // Smooth fade-in for lazy-loaded gallery images (replaces harsh black box flash)
    root.querySelectorAll(".thumb-img").forEach((img) => {
      const markLoaded = () => {
        img.classList.add("is-loaded");
        const frame = img.closest(".thumb-frame");
        if (frame) frame.classList.add("is-loaded");
      };
      if (img.complete && img.naturalWidth > 0) {
        markLoaded();
      } else {
        img.addEventListener("load", markLoaded, { once: true });
        img.addEventListener("error", markLoaded, { once: true });
      }
    });

    // Scroll-Spy
    const links = Array.from(document.querySelectorAll(".chap-link[data-chapter]"));
    initScrollSpy(links);
  }

  async function init() {
    DATA = await loadData();
    const params = new URLSearchParams(window.location.search);
    const id = window.WORK_ID || params.get("id");
    WORK = DATA.works.find((w) => w.id === id && w.status === "ready")
      || DATA.works.find((w) => w.status === "ready");

    window.SiteTheme.renderHeader({ active: "work" });
    window.SiteTheme.renderFooter();

    if (!WORK) {
      document.getElementById("work-root").innerHTML = `
        <div class="container" style="padding:120px 20px;text-align:center;">
          <p>${esc(ui("work_not_found"))}</p>
          <a href="${BASE}index.html" class="btn btn-primary" style="margin-top:16px;">${esc(ui("work_back"))}</a>
        </div>`;
      return;
    }

    renderWork();
    window.addEventListener("langchange", renderWork);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
