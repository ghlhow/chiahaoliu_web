# ChiaHao Liu 个人作品集网站改版 — 有效结论汇总文档

> [!NOTE]
> 本文档仅收录截至目前达成共识并实际采用的有效结论，所有早期探索中已被推翻或放弃的想法（如隐藏式 Tab 选项卡布局、临时布局占位图、继续使用 Wix 编辑器修改等）均已剔除。

---

## 1. 网站定位（Website Positioning）

- **創作者身份 / 聯絡資訊**：
  - ChiaHao Liu — Senior 3D Artist（10+ 年業界經驗，Histoury Inc. / Weston Game Lab UChicago / YOU42 / Kiz Studios / SCAD M.A. Animation）。
  - 主域名：https://www.chiahaoliu.com
  - 聯絡信箱：ghlhow@gmail.com（網頁公開版不顯示手機號，僅於 PDF 履歷保留）
  - LinkedIn：https://www.linkedin.com/in/chiahaoliu
  - ArtStation：https://ghlhow.artstation.com
- **語言策略（已確認）**：全站中英雙語（預設 **English**，右上角一鍵切換 **繁體中文**，並以 `localStorage` 跨頁記憶）。
- **五大類 + 雙軌架構（已確認）**：
  - `01 Environments & Reconstruction`（環境場景與古羅馬三大歷史重建章節：**Rome** 多地標 / **Herculaneum** 多地標 / **Pompeii** 多地標）
  - `02 Hard Surface & Vehicles`（硬表面載具與道具；`Helmet - X` 確認直接於 Substance 3D Painter 算圖）
  - `03 Commercial CGI & ArchViz`（商業產品與建築空間視覺；`Espresso Machine` 互動配置器鎖定 3 款像素對齊 SKU：`Matte Charcoal` / `Pistachio Green` / `Butter Yellow`，`Sky Blue` 移至微距與棚拍畫廊）
  - `04 Procedural Materials & Lookdev`（程序化材質與貼圖）
  - `05 Characters & Studio Work`（角色與工作室專案，其中芝加哥大學 3 個角色合併為 1 個合集）
- **配色鎖定（已確認）**：全站預設 **`warm-bronze`（暖金屬）**，右上角僅保留 **`Bronze` / `Light`** 雙主題切換。
- **核心受众：双轨兼顾（Dual-Track Positioning）**
  1. **游戏与影视工作室轨道（AAA Game & Film Studios）**
     - **目标读者**：美术总监（Art Director）、Lead 3D Artist、工作室招聘官（全职 / 资深合约岗位）。
     - **核心卖点**：扎实的硬表面结构造型能力（Maya Sub-D / ZBrush）、Substance 3D Designer 程序化材质工具开发（SBSAR 参数化换肤管线）、Unreal Engine 实时场景整合与灯光氛围、经得起放大检视的干净拓扑布线与白模结构。
  2. **商业 3D 产品视觉轨道（Commercial Product CGI & Brand Visualization）**
     - **目标读者**：消费电子/家电/美妆品牌方、工业设计团队、商业广告代理商（Freelance / 商业项目委托）。
     - **核心卖点**：影棚级物理材质表现（Lookdev）、多配色 / 多 SKU 交互配置展示、微距工业材质细节（拉丝金属、阳极氧化铝、胡桃木、半透水箱、发光元件）以及商业大片级布光构图（Unreal Engine / Twinmotion / Maya）。
- **改版核心原则（告别旧站痛点）**
  - 彻底摆脱 Wix 模板感，清除所有未完成占位文案（如 `"No Collections Here"`、空白 `/blog` 页面）、原始杂乱文件名与英文拼写笔误。
  - 将“游戏重型硬表面/军工资产”与“商业工业产品 CGI”通过清晰的信息架构与筛选视角分流展示，互不干扰、相互加分。

---

## 2. 视觉风格（Visual Style：配色 / 字体 / 参考站）

### 2.1 参考气质与设计准则
- **风格参照**：
  - Marmoset Toolbag 展厅 & ArtStation Pro 高定个人站：极简克制的深色画框感，让高精度的 3D 渲染图成为绝对视觉中心。
  - 现代工业设计画册（Braun / Leica / Teenage Engineering 式的工程秩序感） + Unreal Engine / 专业影视调色暗房（Grading Suite）：精细的 `1px` 结构分割线、清晰的编号索引与工程铭牌式软件徽章。
- **反套路约束**：不使用廉价的蓝紫渐变背景、不使用霓虹发光边框、不使用动态网格粒子背景、不使用渐变色大标题，避免界面色偏干扰访客对 PBR 材质固有色与高光反射的判断。

### 2.2 配色方案（6 套候选实时主题，待最终锁定 1 套默认）

目前所有独立作品预览页均内置了以下 6 套主题供实机对比审视：

| 主题代号 | 风格定位 | 背景主色 / 容器色 | 强调色（Accent） | 视觉特点与适用感 |
| :--- | :--- | :--- | :--- | :--- |
| `industrial-orange` | 工业信号橙（当前原型默认） | `#101114` / `#17191E` | `#E07A38` | 经典硬表面与工业设计机械感，辨识度高且沉稳 |
| `grading-room` | 标准调色暗房灰 | `#131315` / `#1A1B1E` | `#DCE2EC` | 纯中性无色偏暗灰 + 磨砂银，最利于零干扰审视 PBR 色彩 |
| `tactical-sage` | 战术鼠尾草钛灰 | `#0C0E0D` / `#131715` | `#82AB8E` | 冷峻克制的军工与重型载具质感 |
| `tech-blue` | 精密实时引擎冷蓝 | `#070A10` / `#0E1420` | `#4DA3FF` | 贴近 Unreal Engine 编辑器视口的现代科技氛围 |
| `warm-bronze` | 香槟暖古铜 | `#0B0C0F` / `#13151B` | `#CFA87C` | 高定商业产品广告与奢品工业大片质感 |
| `light` | 美术馆暖白浅色 | `#F4F2ED` / `#FFFFFF` | `#C2591A` | 纸质画册与现代工业设计白底展厅感 |

### 2.3 字体排印（Typography）
- **标题与正文（Geometric Sans-Serif）**：采用跨平台高精度几何无衬线字体栈（`-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Segoe UI", Roboto, sans-serif`），大字重负字距主标题搭配高行高易读正文。
- **工程参数与编号索引（Technical Monospace）**：采用等宽代码/工程字体栈（`"SF Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` 配合 `tabular-nums` 等宽数字对齐），专用于章节序号（`01`、`02`、`03`）、Hero 区软件标签、色卡 HEX 值及规格参数，强化精密硬表面工程感。

---

## 3. 技术栈偏好（Tech Stack & Hosting Preferences）

- **前端技术栈**：脱离 Wix 建站系统，采用独立原生静态前端架构（Semantic HTML5 + CSS Custom Properties 主题变量系统 + 轻量原生 JavaScript）。
  - 无厚重框架依赖、零运行时冗余，极易长期维护。
  - 使用统一的结构化数据文件 `projects.json` 管理所有作品的标题、双轨归属、软件工具栈、视频 ID 与图片分组。
- **图像与媒体管线**：
  - **100% 真实作品资产**：所有页面均直接提取自本人真实高清渲染原图（原图完整归档于 `wix_originals/`），并在上架前通过缩略图矩阵逐张核验内容属性（严格区分白模 Clay 与线框 Wireframe，自动剔除重复图）。
  - **极致加载性能**：将原站单页高达 35–115 MB 的未压缩大图转换为高质量 Web 优化版 JPG（单页总图包体积压缩至 0.8 MB – 3.0 MB，体积缩减约 95% 以上，画质肉眼无损，实现秒开）。（注：当前预览件为方便单文件离线查看内嵌了 Base64，最终正式生产站将引用独立静态图片文件配合浏览器懒加载与 CDN 缓存，速度更快）。
  - **第三方嵌入**：采用 `youtube-nocookie.com` 隐私增强嵌入播放转台与流程演示视频（同时提供直跳 YouTube 按钮兜底），并支持内嵌 Sketchfab 实时 3D 交互模型视口。
- **部署与域名绑定方案**：
  - **免费全球 CDN 托管**：部署至 Cloudflare Pages 或 Vercel（免费、自带全球 CDN 加速与自动 HTTPS 证书），先在预览网址完成全站测试验收。
  - **保留 Wix 域名所有权**：无需将 `chiahaoliu.com` 迁出 Wix；验收满意后，仅需在 Wix 域名后台（Domains → Manage DNS Records）修改 A / CNAME 解析指向新托管平台即可平滑切换上线。
  - **联系表单**：通过轻量级无后端表单服务（如 Formspree）直接投递至 `ghlhow@gmail.com`。

---

## 4. 页面结构（Site & Page Architecture）

### 4.1 全站整体结构
- **顶部全局导航栏**：姓名品牌标识、Works（作品集）、Capabilities（双轨服务与技术管线）、Resume / About（履历）、Contact（联系合作）及主题控制。
- **首页 Hero 与定位宣言**：直截了当点明 Senior 3D Artist（10+ Years Experience）身份，提供面向游戏工作室与商业客户的双入口引导。
- **双轨筛选作品画廊（Dual-Lens Portfolio Gallery）**：支持一键切换 `All Selected Works`、`Game & Realtime Assets`（工作室向）与 `Commercial Product CGI`（商业客户向），也可按细分领域（Hard Surface / Environment / Substance Designer / Character）浏览。
- **独立作品深度展示页（Individual Project Showcases）**：每个项目独立成页，完整呈现从最终大片到幕后制作的证据链。
- **能力矩阵与履历页（Capabilities & Printable Resume）**：展示核心软件工作流、工作室任职履历，并支持一键导出干净的打印版 PDF 简历（移除原站无内容的 `/blog`）。
- **合作联系区（Contact Footer / Form）**：提供工作室职位联系与商业项目询价入口，附邮箱与 ArtStation / LinkedIn 专业链接。

### 4.2 独立作品详情页统一规范（已固化标准模板）
- **零隐藏纵向叙事流（Zero-Hidden-Tabs Vertical Editorial Flow）**：摒弃需要手动点击切换的隐藏选项卡，所有渲染大图、交互对比器、视频、节点图、白模与拓扑线框按阅读逻辑自上而下完整铺开，确保招聘官或客户只需自然向下滚动即可看完 100% 核心亮点，绝不漏看任何内容。
- **吸顶章节锚点导览条（Sticky Chapter Jump Bar）**：页面顶部常驻当前作品的章节目录（如 `01 Unreal Environment · 02 Camo Compare · 03 Videos · 04 SBSAR Graphs · 05 Topology`），随页面滚动自动高亮当前所在章节，点击即可平滑跳转。
- **统一的 Hero 双栏头部**：
  - **左栏**：专业轨道分类标签、作品大标题、精准精炼的项目背景与制作管线说明（含合作署名链接）。
  - **右栏（强制统一规范）**：固定展示该作品所使用的软件与技术标签徽章组（Uniform Hero Software Tags），让访客在第一屏 1 秒内看清制作工具链。
- **定制化高互动视觉模块（按作品资产特性精准配置）**：
  - **同机位拖拽对比滑块（Before / After Drag Slider）**：用于展示程序化材质一键换肤（如数码迷彩 ↔ 丛林迷彩）或最终渲染 ↔ 白模轮廓（Final ↔ Clay）的同角度实时擦除对比。
  - **多配色影棚配置器（Multi-Colorway Studio Configurator）**：针对多 SKU 商业产品，支持 `Single SKU`（单色高清切换）与 `Split Compare`（同屏双色左右并排对比）。
  - **全屏灯箱检视器（Fullscreen Lightbox）**：全站任意渲染图、节点图、白模与布线图均支持点击全屏高清放大，支持界面翻页按钮及键盘 `←` / `→` / `ESC` 快捷浏览。

### 4.3 歷史 3D 重建旗艦頁規範（Histoury Inc. / Portyl App — Rome · Herculaneum · Pompeii）
- **參考標竿**：同事 Olga Rudi 於 ArtStation 發表的 Portyl / Histoury Inc. 專案展示（`https://oli-r.artstation.com/projects/gwJR3P?album_id=14837762`）。
- **4 欄規格條（Executive Metadata Strip）標準欄位**：
  1. `Product / Studio`：`Portyl App · Histoury Inc.`（附連結 `https://histoury.com/`）
  2. `Platform & Budget`：`Mobile XR · 30 FPS`（依各場景實際規格填寫）
  3. `Engine & Lighting`：`Unity · Baked Lightmaps`（如 `1× 1K Lightmap · Modular Trims`）
  4. `My Role`：核心管線職責（如 `Environment Modeling · Scan Alignment · Unity Setup`）
- **雙語文案模板（`EN` + `繁體中文`，單一地標章節適用）**：
  - **EN Template**：
    > Built for the **Portyl** app by **Histoury Inc.** ([histoury.com](https://histoury.com/)). A real-time mobile XR reconstruction of **{Site Name}** circa **{Era}**, optimized to run on mobile devices at **{FPS} FPS** with **{Lightmap / Optimization Spec}**.
    >
    > **My Responsibilities**
    > - {e.g., Modeling & texturing main architectural structures / modular trim sheets}
    > - {e.g., Matching architectural proportions against the real-world archaeological scan scene}
    > - {e.g., In-engine Unity scene setup — baked lighting, set dressing, and atmospheric particles}
    >
    > **Historical Highlights & Authenticity**: Restored key elements including {Key Landmarks / Artifacts}. All renders are captured directly from the Unity editor with no AI or external post-processing.
    >
    > **Team & Shared Assets**: This site was a team production. Supporting assets such as {e.g., generalized props, foliage} were sourced from asset libraries, and select elements ({e.g., specific statues, columns, or trims}) were created by fellow artists on the team.
  - **繁體中文模板（網站公開顯示一律使用繁體中文）**：
    > 本場景為 **Histoury Inc.** 旗下 **Portyl App**（[histoury.com](https://histoury.com/)）製作之行動端即時 XR 歷史重建作品，重現 **{地標名稱}** 於 **{年代}** 的建築風貌，針對行動裝置效能最佳化，以 **{FPS} FPS** 即時運行並採用 **{Lightmap／效能規格}**。
    >
    > **個人負責項目**
    > - {例如：主體建築結構建模、模組化 Trim Sheet 與 PBR 材質製作}
    > - {例如：對齊考古實景掃描模型（Scan Scene）之建築比例與空間定位}
    > - {例如：Unity 引擎場景整合（烘焙燈光、場景佈置與粒子氛圍）}
    >
    > **歷史還原亮點與畫面真實性**：重點復原 {關鍵文物／建築構件}；所有圖片皆為 Unity 編輯器原生直出截圖，未經 AI 或外部後製修圖。
    >
    > **團隊協作與共用資產說明**：本遺址為團隊協作專案；部分輔助元素（如 {通用道具、植栽}）取自資產庫，部分構件（如 {特定雕像、柱體或部分 Trim}）由團隊其他美術師製作。
- **視覺與互動節奏**：
  - 同一城市頁面以 **Sticky Chapter Jump Bar** 區分多個遺址（`01 Site A · 02 Site B · ...`）。
  - 每個遺址交替編排 **Unity 實景渲染大圖** 與對應區域的 **PBR 材質／重點文物拆解圖**（Lit / Albedo / Roughness / Normal）。
  - **斜切多通道 PBR 拆解自動合成**：當提供同機位、同解析度的多通道圖（2–5 張，如 `Lit`、`Albedo`、`Specular/Roughness`、`Normal`、`Wireframe`），以 Python 腳本批次合成統一斜切角度與細分割線的拆解圖，同步輸出網站用 Web `.jpg` 與 ArtStation 用高解析原圖（可選無字純淨版或極簡等寬標籤版）。
  - 凡有同機位素材（如 **考古遺址／掃描檔 ↔ 3D 重建完成態**，或 **Unity 完稿 ↔ 線框／白模／貼圖通道**），一律優先以 `SiteUI.renderDragSlider` 互動滑塊呈現。

---

## 5. 各个作品页的清单与内容要点（Project Inventory）

### 5.1 已完成资产优化与独立展示页制作的作品（共 6 个）

#### 01. M370 Tank — `m370_tank_showcase.html`
- **所属轨道**：游戏硬表面载具 · 程序化材质工具 · 实时引擎场景（Studio Track）
- **Hero 软件标签**：Autodesk Maya · Substance 3D Designer (SBSAR) · Substance 3D Painter · Unreal Engine
- **资产与章节要点（共 20 张高清图，2.71 MB + 2 部视频）**：
  - **制作流程**：Maya 完成硬表面建模与 UV 拆分 → Substance 3D Designer 开发专属程序化迷彩材质生成器（SBSAR）→ 导入 Substance 3D Painter 实现快速无损迷彩切换 → 在 Unreal Engine 中自建森林与前哨站实时环境并完成灯光渲染（附坦克 Logo 设计师 Michael Bills 署名致谢）。
  - `01` Unreal Engine 实时场景渲染（8 张）：森林部署、车灯开启巡逻、双涂装车库同框、黄昏逆光哨所等多氛围镜头。
  - `02` 交互式迷彩切换对比器（3 组同机位）：前左 3/4、后视 3/4、前右 3/4 三个角度支持鼠标/触屏拖拽实时对比 Digital Camo（数码迷彩）↔ Woodland Camo（丛林迷彩）。
  - `03` 演示视频（2 部 YouTube）：360° 影棚转台展示（`-UDqF0fanW0`）+ Substance Designer → Painter SBSAR 实时迷彩工具演示（`IP8bdojhYxo`）。
  - `04` Substance 3D Designer 节点图（2 张）：完整展示数码迷彩与丛林迷彩的程序化节点网络。
  - `05` Maya 线框拓扑拆解（4 张）：展示履带、导弹发射架与装甲车体的干净布线。

#### 02. COCO Taxi — `coco_taxi_showcase.html`
- **所属轨道**：双轨兼顾 — 风格化载具 · UE 实时街景 · 实拍 VFX 跟踪合成
- **Hero 软件标签**：Autodesk Maya · Substance 3D Painter · Unreal Engine · After Effects · Sketchfab
- **资产与章节要点（共 18 张高清图，1.79 MB + 2 部视频 + 实时 3D 视口）**：
  - **制作流程**：以古巴哈瓦那标志性三轮出租车为原型融入原创改装与粉彩格纹涂装（已修正原站所有英文拼写笔误）。
  - `01` Unreal Engine 城市街景大片（8 张）：夕阳街角、停车咪表、前大灯特写与街区远景构图。
  - `02` 动态影像与实拍合成（2 部 YouTube）：After Effects 实拍街景三维跟踪与合成短片（`NrzZXygjTDM`）+ Unreal Engine 自建城市环境漫游展示（`ekjLk9fGoYM`）。
  - `03` Sketchfab 3D 实时交互模型：页面直接内嵌可 360° 自由拖拽缩放的实时 PBR 检视器（UID `a84a358b04ec4acf8e2392ed6e8ee424`）。
  - `04` 影棚多角度 Lookdev 渲染（6 张）：纯净背景下全方位展示车体漆面磨损与内部座椅细节。
  - `05` Substance 3D Painter 制作递进（4 张）：完整呈现 线框拓扑 → 白模与 AO 烘焙 → PBR 贴图完成态 的演进过程。

#### 03. Ascaso Espresso Machine — `espresso_machine_showcase.html`
- **所属轨道**：商业 3D 产品视觉（Commercial Product Visualization Track）
- **Hero 软件标签**：Autodesk Maya · Substance 3D Painter · Unreal Engine · Product CGI
- **资产与章节要点（共 14 张高清图，0.86 MB + 1 部视频）**：
  - **制作流程**：致敬经典意式浓缩咖啡机工业设计，Maya 高精度建模，Substance 3D Painter 调制四套商业配色与复合材质，并在 Unreal Engine 中制作室内实景产品动态展示。
  - `01` 交互式 4 配色影棚配置器（核心亮点）：内置 Sky Blue（`#76B8C4`）、Matte Charcoal（`#3E4044`）、Pistachio Green（`#A9C878`）、Butter Yellow（`#D8BF6B`）四款配色，支持 `Single SKU` 单品切换与 `Split Compare` 双色并排对比两种交互模式。
  - `02` 商业微距与多角度棚拍（7 张）：金属拨杆与压力表微距、胡桃木冲煮手柄与拉花俯拍、背部半透明水箱折射等质感特写。
  - `03` Unreal Engine 室内产品短片（1 部 YouTube）：实时光影下的厨房台面产品展示（`2uDOqap1xbo`）。
  - `04` 材质视口与拓扑布线（3 张）：Substance Painter 材质视口及正背双角度平滑线框图。

#### 04. Helmet - X — `helmet_x_showcase.html`
- **所属轨道**：硬表面概念道具 · ZBrush 高模雕刻（Studio Track）
- **Hero 软件标签**：ZBrush · Autodesk Maya · Substance 3D Painter · Hard Surface
- **资产与章节要点（共 15 张高清图，1.55 MB，已自动剔除原站 1 张重复封面图并补全英文项目介绍）**：
  - **制作流程**：科幻战术头盔概念设计，使用 ZBrush 硬表面雕刻工作流塑造复杂曲面装甲分件与机械倒角，配合 Substance 3D Painter 打造战损金属漆面、725 涂装编号与青色自发光目镜。
  - `01` PBR 多角度精渲矩阵（9 张）：3×3 规整画廊呈现正、侧、俯、背及戏剧光影特写。
  - `02` Substance 3D Painter 4K 视口检视（1 张）：展示实时材质图层与自发光效果。
  - `03` ZBrush 高模雕刻白模（5 张）：剥离贴图干扰，纯粹展示硬表面分件切口与倒角干净度。

#### 05. SUZUKI-巨力 — `suzuki_juli_showcase.html`
- **所属轨道**：双轨兼顾 — 经典机械载具 Sub-D 建模 · 纯 Maya 全流程个人致敬之作
- **Hero 软件标签**：Autodesk Maya · Sub-D Hard Surface · Maya Materials · Maya Render
- **资产与章节要点（共 28 张高清图，3.01 MB + 1 部视频）**：
  - **制作流程与故事内核**：100% 在 Autodesk Maya 中独立完成建模、原生材质球调制与最终灯光渲染。完整保留个人故事引言——纪念 18 岁时外公/爷爷赠送的铃木摩托车，赴美后用三维数字建模将它的每一处机械零件永久定格珍藏。
  - `01` Maya 影棚渲染画廊（9 张）：2 张四色车队（红/黑/银/蓝）正背全阵容大图 + 7 张珍珠银单车多角度与仪表盘油箱盖特写。
  - `02` 360° 转台演示视频（1 部 YouTube）：全方位展示整车比例与金属电镀质感（`T-7vHrvE4dw`）。
  - `03` 整车多角度白模渲染（Full-Bike Clay Renders，6 张）：（已修正标签）纯白模渲染展示整车机械体块、比例与干净的光影过渡。
  - `04` 局部机械卡线拓扑特写（Detail Sub-D Wireframes，13 张）：微距级展示浮雕油箱、发动机密集散热片、化油器、辐条轮毂与鼓刹、后减震弹簧与传动链条、车把仪表及底盘排气管走线的硬核卡线功底。

#### 06. Toaster 3D Visualization — `toaster_viz_showcase.html`
- **所属轨道**：商业 3D 产品视觉 · 实时建筑感棚拍（Commercial Product Visualization Track）
- **Hero 软件标签**：Autodesk Maya · Substance 3D Painter · Twinmotion · Product CGI
- **资产与章节要点（共 10 张高清图，0.77 MB，已剔除 1 张重复图）**：
  - **制作流程**：阳极氧化钴蓝金属烤面包机商业产品视觉，Maya 建模，Substance 3D Painter 制作金属外壳、拉丝香槟金拨杆、胡桃木底座与烘烤发热丝效果，最终在 Twinmotion 中搭配极简几何建筑展台进行硬朗光影渲染。
  - `01` 商业广告级渲染大片（7 张）：包含发热丝微距特写、高低错落双展台构图与宽幅广告主视觉。
  - `02` 交互式最终渲染 ↔ Twinmotion 白模拖拽对比器（3 组同机位）：正视图、双机位展台、侧面 3/4 三个机位实时滑动对比 Final Render ↔ Twinmotion Clay & Contour（白模线框通道）。
  - `03` Twinmotion 白模轮廓图集（3 张）：独立展示干净的工业造型体块与投影结构。

### 5.2 待制作与待盘点的其余作品队列
- **紧接下一顺位（已指定待制作）**：
  - `Conqueror V8`（原站路径：`/portfolio-collections/hard-surface-models/conqueror-v8`）
- **Hard Surface 分类下已扫描发现的其余 6 个作品（待确认取舍与管线细节）**：
  - `X33 Jet`（`x33-jet`）
  - `Drone - Z`（`drone-z`）
  - `Sci-Fi Military Box`（`sci-fi-military-box`）
  - `Perfume 3D Visualization`（`perfume-3d-visualization`，归入商业产品视觉轨道）
  - `Corner for Relax`（`corner-for-relax`）
  - `Restaurant Table Sets`（`restaurant-table-sets`）
- **原站尚未抓取盘点的其他分类页面**：
  - `Environment`（环境场景作品集）
  - `Substance Designer`（程序化材质作品集）
  - `Character`（角色建模作品集）
  - `Resume`（个人简历页）

---

## 6. 待定问题清单（Open Questions & Pending Decisions）

1. **全站默认配色锁定**：
   - 在现有的 6 套实时主题（Industrial Orange 信号橙、Grading Room 中性调色灰、Tactical Sage 战术鼠尾草、Tech Blue 精密冷蓝、Warm Bronze 香槟暖铜、Gallery Light 浅色画廊）中，最终敲定哪一套作为新站打开时的默认主题？右上角是否需要为用户保留“深色 / 浅色”切换按钮，还是固定单一暗色调以保证最佳观感？
2. **剩余作品的筛选范围与软件校对**：
   - Hard Surface 剩余的 7 个项目（含 `Conqueror V8`）是全部搬迁重制，还是做一轮精简淘汰（只留最顶级的代表作）？
   - `Environment`、`Substance Designer`、`Character` 三个板块中，有哪些作品需要纳入新站？制作每个作品前请一并告知实际渲染器（如 Maya / UE / Twinmotion / Marmoset），确保软件标签 100% 准确。
3. **Helmet - X 局部管线细节核实**：
   - 目前页面描述为 ZBrush 高模雕刻 → Maya 拓扑/UV → Substance 3D Painter 贴图，请确认该项目中间是否确实使用了 Maya，以及 9 张最终精渲图是在哪款渲染器（Substance Painter Iray / Marmoset / Maya 等）中输出的？
4. **可选技术参数（Polycount / Texture Specs）**：
   - 对于游戏工作室向的硬表面作品（如 `M370 Tank`、`COCO Taxi`），是否希望补充具体的三角形面数（Tris）、贴图规格（如 `2 × 4K PBR Sets`）和具体的 Unreal 版本（UE4 / UE5）？如果不便查找或无需标注，维持目前的管线叙事完全足够。
5. **网站语言策略**：
   - 新站采用纯英文界面（English Only，契合北美与国际工作室及商业客户习惯），还是需要提供 EN / 中文 双语一键切换？（注：`SUZUKI-巨力` 等带有个人文化印记的作品名在纯英文版中也会完整保留）。
6. **个人履历（Resume）与社交主页信息**：
   - 组装全站 Resume / About 页面时，需要补充准确的工作室任职经历（公司名、职位、起止年份、参与项目）、教育背景，以及 LinkedIn 主页链接（如有 YouTube 频道主页、Sketchfab 个人主页、Instagram 也可一并提供）。
7. **表单接收与正式上线切流**：
   - 确认新站联系表单默认收件箱为 `ghlhow@gmail.com`，并在所有作品页组装验收完成后，选择 Cloudflare Pages 或 Vercel 完成 Wix DNS 解析切换。
