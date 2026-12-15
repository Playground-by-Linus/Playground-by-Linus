/* ==========================================================================
   Playground by Linus — Interactive Editorial Logic
   ========================================================================== */

const EXPERIENCE_DATA = {
  tsutaya: {
    meta: "2020/7 — 至今 · 台北市",
    title: "品牌行銷企劃主任",
    org: "得利影視股份有限公司（TSUTAYA BOOKSTORE & WIRED TOKYO）",
    items: [
      "<strong>品牌策略與雙業態統籌</strong>：主導 TSUTAYA BOOKSTORE 與複合式餐飲 WIRED TOKYO（信義店、台中市政店）年度行銷檔期規劃、預算編製與控管，整合線上線下資源提升品牌聲量與門市來客數。",
      "<strong>商場對接與公關談判</strong>：擔任百貨商場窗口，負責檔期資源協調、公關媒體曝光及異業合作洽談，推動跨品牌資源整合與聯合行銷。",
      "<strong>跨界策展與活動執行</strong>：獨立規劃並執行多檔大型品牌聯名、主題快閃店與選品策展活動，統籌 Accupass 票務管理、場地租借合作及現場營運執行。",
      "<strong>全端視覺設計製作</strong>：具備獨立視覺執行力，包辦活動主視覺（KV）、門市海報、POP 陳列物、商場 DM、社群宣傳素材及 WIRED TOKYO 多語系菜單設計，有效縮短溝通流程並提升執行效率。",
      "<strong>跨店營運流程優化</strong>：協助規劃書店與餐飲門市日常營運數位化與資訊整合方案，提升跨店人員協作與溝通效率。"
    ]
  },
  npm: {
    meta: "2018/5 — 2020/7 · 台北市",
    title: "研究助理 / 展覽承辦窗口",
    org: "國立故宮博物院",
    items: [
      "<strong>數位策展專案管理</strong>：擔任展覽承辦窗口，統籌執行全台各地大型數位展覽及新媒體劇場專案，掌控企劃發想、製作排程與品質驗收。",
      "<strong>政府標案與廠商協調</strong>：熟悉公部門招標與採購作業流程，負責與外部軟硬體廠商溝通協調展覽內容呈現方式，確保專案如期如質落地。",
      "<strong>展件安裝與維運支援</strong>：協助院內研究員處理展覽規劃庶務，並負責多媒體數位展件之現場安裝測試與日常維運作業。"
    ]
  },
  misterdonut: {
    meta: "2017/6 — 2018/3 · 台北市",
    title: "數位行銷企劃專員",
    org: "統一多拿滋股份有限公司（Mister Donut）",
    items: [
      "<strong>社群經營與粉絲成長</strong>：主導 Facebook、Instagram 與 LINE 官方帳號內容編輯與營運企劃，結合平台特性開發新客群，成功帶動 Instagram 與 LINE 追蹤數成長。",
      "<strong>數位活動與官網維運</strong>：規劃線上行銷活動並統籌視覺素材製作，負責品牌官網日常維護、粉絲 QA 回覆與顧客關係維繫。",
      "<strong>公關與異業協作</strong>：協助品牌公關議題執行及外部合作廠商洽談，串聯線上社群聲量與線下門市活動導流。"
    ]
  },
  afternoontea: {
    meta: "2015/8 — 2017/6 · 台北市",
    title: "行銷企劃專員",
    org: "統一午茶風光股份有限公司（Afternoon Tea）",
    items: [
      "<strong>品牌行銷提案與執行</strong>：負責餐飲與生活雜貨品牌之大型行銷活動提案、宣傳規劃及跨部門執行，將品牌形象深度植入顧客心中。",
      "<strong>會員系統與數據分析</strong>：參與實體會員系統導入專案，結合消費者行為觀察與銷售數據分析，優化後續行銷提案與促購成效。",
      "<strong>門市營運支援（前期擔任營業行政助理）</strong>：負責門市庶務管理、文書作業及廠商溝通，因表現獲主管肯定轉任行銷企劃。"
    ]
  }
};

const EXPERIENCE_ILLUSTRATIONS = {
  tsutaya: `
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="38" cy="18" r="10" fill="var(--accent)" fill-opacity="0.2" stroke="var(--accent)" stroke-width="1.2"/>
      <path d="M10 17 C17 15, 24 17, 28 21 C32 17, 39 15, 46 17 V41 C39 39, 32 41, 28 45 C24 41, 17 39, 10 41 Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
      <line x1="28" y1="21" x2="28" y2="45" stroke="var(--accent)" stroke-width="1.3"/>
      <line x1="15" y1="24" x2="23" y2="24" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
      <line x1="15" y1="29" x2="23" y2="29" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
    </svg>`,
  npm: `
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="19" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="2.5 2.5"/>
      <path d="M22 14 H34 L38 35 H18 L22 14 Z" fill="var(--accent)" fill-opacity="0.16" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
      <line x1="28" y1="9" x2="28" y2="14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M16 42 C22 39, 34 39, 40 42" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M20 46 C24 44, 32 44, 36 46" stroke="var(--accent)" stroke-width="1.1" stroke-linecap="round"/>
    </svg>`,
  misterdonut: `
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="26" cy="30" r="14" fill="var(--accent)" fill-opacity="0.16" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="26" cy="30" r="5" fill="var(--bg-paper)" stroke="var(--accent)" stroke-width="1.3"/>
      <path d="M41 11 L42.6 15.4 L47 17 L42.6 18.6 L41 23 L39.4 18.6 L35 17 L39.4 15.4 Z" fill="var(--accent)"/>
      <circle cx="15" cy="16" r="2" fill="currentColor"/>
    </svg>`,
  afternoontea: `
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path d="M14 24 H36 V31 C36 37.6 30.6 42 25 42 C19.4 42 14 37.6 14 31 V24 Z" fill="var(--accent)" fill-opacity="0.15" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M36 26 H40 C42.5 26 44 27.8 44 30 C44 32.2 42.5 34 40 34 H35.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
      <line x1="11" y1="45" x2="39" y2="45" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M22 18 C22 15, 25 14, 25 11" stroke="var(--accent)" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M29 18 C29 15, 32 14, 32 11" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
    </svg>`
};

const PORTFOLIO_DATA = [
  {
    id: "tsutaya-curation",
    category: "curation",
    categoryLabel: "雙業態策展",
    period: "2020 — 至今",
    title: "TSUTAYA BOOKSTORE & WIRED TOKYO 雙業態策展",
    org: "得利影視股份有限公司",
    image: "./assets/work-tsutaya-curation.jpg",
    imageAlt: "日系複合式書店選品展桌、手沖咖啡器皿與極簡多語系菜單陳列意象",
    imageCaption: "BOOKSTORE × CAFE CURATION · 選品展桌、跨界快閃與全端菜單視覺統籌",
    summary: "統籌書店選品策展、複合式餐飲檔期、商場聯名快閃與 Accupass 票務營運，並獨立完成 KV 與多語系菜單視覺。",
    body: [
      "在同時涵蓋生活風格書店與複合式餐飲的雙業態架構下，主導年度行銷檔期與預算控管，整合線上社群聲量與線下門市體驗。",
      "擔任百貨商場對接窗口，推動跨品牌聯合行銷、主題快閃店與選品策展，並完成全端視覺物料製作以確保品牌調性一致。"
    ],
    highlights: [
      "年度雙業態行銷檔期規劃、預算編製與百貨商場談判",
      "主題快閃店、品牌聯名策展與 Accupass 票務現場營運",
      "獨立設計 KV 主視覺、門市海報、POP、商場 DM 與 WIRED TOKYO 多語系菜單",
      "規劃跨店營運數位化與資訊整合方案，提升門市協作效率"
    ]
  },
  {
    id: "npm-animal",
    category: "museum",
    categoryLabel: "博物館新媒體",
    period: "2018 — 2020",
    title: "《動物藝想》新媒體藝術展與沉浸式劇場",
    org: "國立故宮博物院",
    image: "./assets/work-npm-theater.jpg",
    imageAlt: "暗場美術館中結合青銅編鐘與水墨靈獸山水的沉浸式光影投影劇場",
    imageCaption: "IMMERSIVE MEDIA THEATER · 《動物藝想》與《大雅韶音》宗周鐘聲光投影劇場",
    summary: "與香港城市大學攜手籌辦，結合院藏文物與新媒體藝術，並統籌台中與高雄移展、宗周鐘沉浸投影劇場及互動裝置。",
    body: [
      "擔任展覽承辦窗口，協調公部門標案流程與跨界軟硬體製作團隊，將古今文物轉譯為具臨場感的新媒體藝術體驗。",
      "涵蓋《動物藝想－故宮新媒體藝術展》（台中港區藝術中心／高雄佛光山佛陀紀念館移展）與《大雅韶音》宗周鐘主題沉浸投影劇場。"
    ],
    highlights: [
      "《動物藝想》跨館移展規劃、現場安裝測試與展期維運",
      "《大雅韶音》宗周鐘沉浸投影劇場：結合編鐘聲光禮樂演繹周代青銅紋飾世界觀",
      "《大漠履蹤》元世祖出獵圖互動裝置：聲控與體感技術體驗沙漠馭鷹動態",
      "《月影梅》花器新媒體互動裝置：映月水池漣漪感測對應即時演算落英與文人籤詩"
    ]
  },
  {
    id: "npm-3d-edu",
    category: "museum",
    categoryLabel: "博物館新媒體",
    period: "2018 — 2020",
    title: "數位典藏 3D 立體塑模與偏鄉館校教育推廣",
    org: "國立故宮博物院",
    image: "./assets/work-npm-3d-edu.jpg",
    imageAlt: "古典青銅陶器搭配 3D 數位網格結構線稿、VR 頭戴裝置與木質教具的工作桌意象",
    imageCaption: "3D ARCHIVE × STEAM VR · 文物數位立體塑模與偏鄉校園虛擬實境教具",
    summary: "推動院藏文物 3D 數位建模與開放素材應用，並結合 STEAM、Maker 與 VR 教具深入偏鄉校園實地教學。",
    body: [
      "延續虛擬博物館數位典藏成果，注入新科技應用元素，提升典藏素材在研究、展覽與多媒體影片製作的再利用彈性。",
      "將博物館數位資源串聯教育現場，透過遊戲式教案與 VR 虛擬實境素材，促成資料驅動的館校合作。"
    ],
    highlights: [
      "推動文物 3D 數位立體塑模建置與開放資源管理",
      "結合 STEAM、AI 機器人、自造教育（Maker）與 VR 虛擬實境教具",
      "實地走訪偏鄉中小學進行數位文化與教育推廣課程"
    ]
  },
  {
    id: "misterdonut-social",
    category: "social",
    categoryLabel: "數位社群",
    period: "2017 — 2018",
    title: "Mister Donut 多平台數位社群與聯名視覺",
    org: "統一多拿滋股份有限公司",
    image: "./assets/work-misterdonut-social.jpg",
    imageAlt: "陽光亞麻桌巾上的手作甜甜圈、冰咖啡、植物插畫明信片與復古相機俯拍生活攝影",
    imageCaption: "SOCIAL CONTENT & LIFESTYLE · Instagram 質感影像、插畫連載與 LINE 導客企劃",
    summary: "整合 Facebook 議題插畫、Instagram 風格攝影、LINE 官方帳號導客工具與品牌官網季節主題維運。",
    body: [
      "依據不同社群媒體受眾輪廓規劃差異化內容：Facebook 聚焦話題互動與時事趣味圖文；Instagram 建立年輕質感生活影像與 Hashtag 風潮。",
      "透過 LINE 官方帳號串聯集點卡、優惠券與新品推播導客，並負責官方網站季節檔期視覺改版與新品資訊管理。"
    ],
    highlights: [
      "Facebook 節慶時事插畫、主題連載與線上互動企劃",
      "Instagram 系列主題攝影（戶外野餐、季節限定甜點與品牌周邊情境）",
      "LINE 官方帳號優惠推播與人氣角色跨界聯名數位廣宣視覺"
    ]
  },
  {
    id: "afternoontea-retail",
    category: "retail",
    categoryLabel: "門市廣宣設計",
    period: "2015 — 2017",
    title: "Afternoon Tea 節慶檔期與全通路廣宣設計",
    org: "統一午茶風光股份有限公司",
    image: "./assets/work-afternoontea-retail.jpg",
    imageAlt: "木質午茶餐桌上的季節菜單冊、桌上型 POP 立牌、玻璃茶壺琥珀紅茶與法式千層甜點",
    imageCaption: "SEASONAL MENU & RETAIL POP · 節慶套餐企劃、Special Menu 與百貨檔期視覺",
    summary: "企劃節慶與會員專屬活動、季節餐點組合，並獨立完成 Special Menu 排版、店裝 POP 與百貨檔期 DM 設計。",
    body: [
      "緊扣春夏秋冬節慶氛圍與會員制度，規劃門市專屬回饋與季節套餐提案，同時確保餐飲與生活雜貨的雙線品牌形象一致性。",
      "獨立擔綱各檔期 Special Menu 視覺排版、門市陳列販促文宣、自營社群圖文與各大百貨館內 DM 版面協調。"
    ],
    highlights: [
      "新春、婦幼節、母親節與週年慶等節慶檔期與會員活動企劃",
      "季節限定套餐企劃與 Special Menu 主題視覺設計",
      "品牌誌、官網與社群新品視覺（夏季茶飲特輯、新春福袋、節慶禮盒）",
      "百貨檔期整合行銷與館內露出點位／DM 版面編排"
    ]
  },
  {
    id: "ai-workflow",
    category: "ai",
    categoryLabel: "AI 工作流",
    period: "Ongoing",
    title: "AI 輔助企劃與跨店營運自動化實驗",
    org: "Playground by Linus",
    image: "./assets/work-ai-workflow.jpg",
    imageAlt: "暖白紙本筆記本上的建築網格草圖延伸出赤陶色貝茲曲線節點與模組化版面的複合媒材插畫",
    imageCaption: "HUMAN CURATION × AI SYSTEM · 結合 Gemini / Claude / Cursor 的企劃與營運自動化",
    summary: "結合 Gemini、Claude、Cursor 與 GitHub 自動化工具，探索企劃結構化、知識管理與日常營運數位化流程。",
    body: [
      "將多年實體品牌行銷與跨店營運經驗結合現代 AI 工具鏈，測試如何讓繁瑣的跨店資訊整理、提案發想與文件維護更輕量可靠。",
      "透過結構化知識庫（Playground-by-Linus）與開源自動化腳本實驗，持續沉澱可複用的數位工作方法。"
    ],
    highlights: [
      "運用 Gemini / Claude 進行企劃發想、文案潤飾與資料結構化",
      "使用 Cursor 與 GitHub Pages / Actions 建置個人文件庫與靜態展示頁面",
      "探索 AI Agent 規格化協作、定時資訊監測與社群視覺圖卡生成流程"
    ]
  }
];

/* --------------------------------------------------------------------------
   Theme Toggle (System Preference + Manual Override)
   -------------------------------------------------------------------------- */
const THEME_STORAGE_KEY = "linus_theme_v1";
const themeToggle = document.getElementById("theme-toggle");

function getEffectiveTheme() {
  const explicit = document.documentElement.getAttribute("data-theme");
  if (explicit === "dark" || explicit === "light") return explicit;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function updateThemeToggleUI(theme) {
  if (!themeToggle) return;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "切換為淺色模式" : "切換為深色模式");
  const label = themeToggle.querySelector(".theme-toggle-label");
  if (label) label.textContent = isDark ? "淺色" : "深色";
}

try {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
} catch (_) {}

updateThemeToggleUI(getEffectiveTheme());

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = getEffectiveTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    updateThemeToggleUI(nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (_) {}
  });
}

/* --------------------------------------------------------------------------
   Experience Tabs (WAI-ARIA Tabs Pattern + Keyboard Navigation)
   -------------------------------------------------------------------------- */
const expTabs = Array.from(document.querySelectorAll(".exp-tab"));
const expPanel = document.getElementById("exp-panel");

function renderExperience(key) {
  const data = EXPERIENCE_DATA[key];
  if (!data || !expPanel) return;
  const illust = EXPERIENCE_ILLUSTRATIONS[key] || "";

  expPanel.innerHTML = `
    <div class="exp-panel-header">
      <div>
        <div class="exp-panel-meta">${data.meta}</div>
        <h3 class="exp-panel-title">${data.title}</h3>
        <p class="exp-panel-org">${data.org}</p>
      </div>
      ${illust ? `<div class="exp-illust" aria-hidden="true">${illust}</div>` : ""}
    </div>
    <ul class="exp-list">
      ${data.items.map((item) => `<li>${item}</li>`).join("")}
    </ul>
  `;
}

function activateExpTab(tab, moveFocus = false) {
  expTabs.forEach((t) => {
    t.classList.remove("active");
    t.setAttribute("aria-selected", "false");
    t.setAttribute("tabindex", "-1");
  });
  tab.classList.add("active");
  tab.setAttribute("aria-selected", "true");
  tab.setAttribute("tabindex", "0");
  if (expPanel && tab.id) {
    expPanel.setAttribute("aria-labelledby", tab.id);
  }
  if (moveFocus) tab.focus();
  renderExperience(tab.dataset.exp);
}

expTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateExpTab(tab));

  tab.addEventListener("keydown", (e) => {
    let nextIndex = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIndex = (index + 1) % expTabs.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIndex = (index - 1 + expTabs.length) % expTabs.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = expTabs.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      activateExpTab(expTabs[nextIndex], true);
    }
  });
});

renderExperience("tsutaya");

/* --------------------------------------------------------------------------
   Portfolio Cards & Filtering
   -------------------------------------------------------------------------- */
const portfolioGrid = document.getElementById("portfolio-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderPortfolioCards() {
  if (!portfolioGrid) return;
  portfolioGrid.innerHTML = PORTFOLIO_DATA.map(
    (item) => `
    <article class="work-card" data-category="${item.category}">
      <div>
        <div class="work-media" data-case="${item.id}">
          <img src="${item.image}" alt="${item.imageAlt}" loading="lazy" decoding="async" width="1200" height="675" />
        </div>
        <div class="work-content">
          <div class="work-meta">
            <span class="work-cat">${item.categoryLabel}</span>
            <span>${item.period}</span>
          </div>
          <h3 class="work-title">${item.title}</h3>
          <p class="work-summary">${item.summary}</p>
        </div>
      </div>
      <div class="work-footer">
        <span class="work-org">${item.org}</span>
        <button type="button" class="work-more" data-case="${item.id}" id="case-btn-${item.id}">查看詳情 →</button>
      </div>
    </article>
  `
  ).join("");
}

renderPortfolioCards();

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".work-card").forEach((card) => {
      if (filter === "all" || card.dataset.category === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

/* --------------------------------------------------------------------------
   Case Study Modal (Native <dialog> + closedby="any" fallback)
   -------------------------------------------------------------------------- */
const modal = document.getElementById("case-modal");
const modalClose = document.getElementById("modal-close");
const modalMeta = document.getElementById("modal-meta");
const modalTitle = document.getElementById("modal-title");
const modalOrg = document.getElementById("modal-org");
const modalFigure = document.getElementById("modal-figure");
const modalImg = document.getElementById("modal-img");
const modalCaption = document.getElementById("modal-caption");
const modalBody = document.getElementById("modal-body");
const modalHighlights = document.getElementById("modal-highlights");

function openCaseModal(caseId) {
  const item = PORTFOLIO_DATA.find((d) => d.id === caseId);
  if (!item || !modal) return;

  modalMeta.textContent = `${item.categoryLabel} · ${item.period}`;
  modalTitle.textContent = item.title;
  modalOrg.textContent = item.org;
  if (modalFigure && modalImg && item.image) {
    modalFigure.hidden = false;
    modalImg.src = item.image;
    modalImg.alt = item.imageAlt || item.title;
    if (modalCaption) modalCaption.textContent = item.imageCaption || "";
  } else if (modalFigure) {
    modalFigure.hidden = true;
  }
  modalBody.innerHTML = item.body.map((p) => `<p>${p}</p>`).join("");
  modalHighlights.innerHTML = item.highlights.map((h) => `<li>${h}</li>`).join("");

  if (typeof modal.showModal === "function") {
    modal.showModal();
  }
}

function closeCaseModal() {
  if (!modal) return;
  if (typeof modal.close === "function" && modal.open) {
    modal.close();
  }
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-case]");
  if (trigger) {
    openCaseModal(trigger.dataset.case);
  }
});

if (modalClose) {
  modalClose.addEventListener("click", closeCaseModal);
}

// Fallback light-dismiss for browsers without native dialog closedby="any" (e.g. Safari)
if (modal && !("closedBy" in HTMLDialogElement.prototype)) {
  const isOutsideDialog = (e) => {
    const r = modal.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  modal.addEventListener("pointerdown", (e) => {
    pressedOutside = isOutsideDialog(e);
  });
  modal.addEventListener("pointerup", (e) => {
    if (pressedOutside && isOutsideDialog(e)) closeCaseModal();
  });
}

/* --------------------------------------------------------------------------
   Interactive Curation Checklist (localStorage persisted)
   -------------------------------------------------------------------------- */
const STORAGE_KEY = "linus_curation_checklist_v1";
const checkboxes = document.querySelectorAll("#curation-checklist input[type='checkbox']");
const checklistStatus = document.getElementById("checklist-status");
const resetBtn = document.getElementById("reset-checklist");

function updateChecklistUI() {
  let checkedCount = 0;
  const state = {};
  checkboxes.forEach((cb) => {
    const li = cb.closest(".checklist-item");
    if (cb.checked) {
      checkedCount++;
      li.classList.add("checked");
    } else {
      li.classList.remove("checked");
    }
    state[cb.id] = cb.checked;
  });
  if (checklistStatus) {
    checklistStatus.textContent = `已完成 ${checkedCount} / ${checkboxes.length} 項`;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  checkboxes.forEach((cb) => {
    if (saved[cb.id]) cb.checked = true;
  });
} catch (_) {}

checkboxes.forEach((cb) => cb.addEventListener("change", updateChecklistUI));
updateChecklistUI();

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    checkboxes.forEach((cb) => (cb.checked = false));
    updateChecklistUI();
  });
}

/* --------------------------------------------------------------------------
   Masthead Mobile Menu, Reading Progress (Fallback) & Scroll Reveal
   -------------------------------------------------------------------------- */
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

function closeMobileNav(returnFocus = false) {
  if (!navLinks || !navToggle) return;
  if (!navLinks.classList.contains("open")) return;
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  if (returnFocus) navToggle.focus();
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMobileNav(false));
  });

  document.addEventListener("click", (e) => {
    if (
      navLinks.classList.contains("open") &&
      !navLinks.contains(e.target) &&
      e.target !== navToggle
    ) {
      closeMobileNav(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileNav(true);
  });
}

const progressBar = document.getElementById("reading-progress");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (progressBar && !prefersReducedMotion && !CSS.supports("animation-timeline", "scroll()")) {
  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    },
    { passive: true }
  );
}

const revealEls = document.querySelectorAll(".reveal");
if (prefersReducedMotion) {
  revealEls.forEach((el) => el.classList.add("visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
}
