import type { BlogPost } from './blog';

export interface ThemeSubtopic {
  slug: string;
  name: string;
  description: string;
  postIds: string[];
  keywords: string[];
}

export interface ThemeLearningStep {
  slug: string;
  stage: string;
  title: string;
  outcome: string;
}

export interface ThemeLearningPath {
  id: string;
  label: string;
  title: string;
  description: string;
  steps: ThemeLearningStep[];
}

export interface BlogTheme {
  slug: string;
  name: string;
  shortName: string;
  /** 主題的「從這篇開始」入門文章（網站各處的引導閱讀入口） */
  startGuide?: { slug: string; title: string; summary: string };
  /** 知識地圖卡片展示的代表文章（不含 startGuide，避免重複） */
  featuredSlugs?: string[];
  readerQuestion: string;
  description: string;
  articleScope: string;
  focusAreas: string[];
  subtopics: ThemeSubtopic[];
  indexable: boolean;
}

/**
 * 全站唯一的主要內容分類與子題定義。
 * 首頁、知識地圖、主題頁、文章列表與文章頁麵包屑共用這份設定。
 */
export const blogThemes: BlogTheme[] = [
  {
    slug: 'work-ai',
    name: '工作方法與 AI',
    shortName: '工作方法與 AI',
    startGuide: {
      slug: 'ai-work-start-guide',
      title: '上班族如何使用 AI？日常工作應用與入門教學（2027）',
      summary: '從每天最麻煩的一件事開始問，邊做邊測並沉澱出可重複使用的 AI 工作法。',
    },
    featuredSlugs: ['ai-output-quality-check', 'ai-work-team-lesson-06'],
    readerQuestion: '如何用工具與方法改善工作，讓自己有更多時間與能力？',
    description:
      '從 AI 工具實測、工作流程分工、提示詞模板到個人知識管理，探索如何用工具與方法改善日常工作，讓自己有更多時間與餘裕。',
    articleScope:
      '包含 AI 工具比較與實測、AI 工作團隊與品質把關流程、可直接複製的提示詞與工作模板，以及 NotebookLM 與個人知識管理。',
    focusAreas: ['AI 工具應用', 'AI 工作流程', '提示詞與模板', 'AI 學習與知識管理'],
    subtopics: [
      {
        slug: 'ai-tools',
        name: 'AI 工具應用',
        description: '從日常入門、主流工具比較到文案與評論分析實測，挑對工具用在對的地方。',
        postIds: [
          'ai-work-start-guide',
          'ai-work-team-lesson-02',
          'claude-vs-chatgpt-proposal',
          'google-ai-pro-vs-free-limits-family-sharing',
          'ai-copywriting-mistakes',
          'ai-batch-review-analysis',
        ],
        keywords: ['claude', 'chatgpt', 'gemini', 'google-ai', 'copywriting', 'review-analysis'],
      },
      {
        slug: 'ai-workflows',
        name: 'AI 工作流程',
        description: '設定角色分工、建立個人背景文件、跨工具接力與交付前品質把關。',
        postIds: [
          'ai-work-team-lesson-03',
          'ai-work-team-lesson-04',
          'ai-work-team-lesson-05',
          'ai-work-team-lesson-06',
          'ai-output-quality-check',
          'ai-work-efficiency-time-quality-cost',
        ],
        keywords: ['ai-work-team-lesson', 'quality-check', '工作流', '工作團隊', '協作'],
      },
      {
        slug: 'ai-templates',
        name: '提示詞與模板',
        description: '整理可直接複製的 Prompt 指令庫，以及內容、市場研究、客服與會議 4 大實戰模板。',
        postIds: [
          'ai-work-team-resources-prompts',
          'ai-work-team-resources-templates',
          'ai-work-team-workflows-content-creation',
          'ai-work-team-workflows-market-research',
          'ai-work-team-workflows-customer-reply',
          'ai-work-team-workflows-meeting-notes',
        ],
        keywords: ['prompts', 'templates', 'workflows', '提示詞', '模板', 'sop'],
      },
      {
        slug: 'pkm',
        name: 'AI 學習與知識管理',
        description: '搭配 NotebookLM、極簡知識系統與核心名詞解釋，把零散資料沉澱成可重複使用的知識。',
        postIds: [
          'notebooklm-complete-guide-2026',
          'personal-knowledge-system-minimal',
          'learn-new-field-with-ai-30-days',
          'ai-work-team-resources-glossary',
        ],
        keywords: ['notebooklm', 'personal-knowledge-system', 'learn-new-field', 'glossary', '知識管理'],
      },
    ],
    indexable: true,
  },
  {
    slug: 'marketing-brand',
    name: '個人品牌與內容經營',
    shortName: '個人品牌與內容經營',
    startGuide: {
      slug: 'personal-brand-trust-not-reach',
      title: '個人品牌怎麼建立？從內容定位、受眾到信任累積（2027）',
      summary: '從願意長期分享的主題起步，選能穩定產出的平台，累積真正信任你的受眾。',
    },
    featuredSlugs: ['seo-self-study-guide', 'threads-not-pro'],
    readerQuestion: '如何讓別人理解自己的價值，累積可持續的內容資產？',
    description:
      '從 SEO 與自有網站、Threads 與電子報經營、個人品牌定位到行銷數據分析，理解如何把輸出累積成可持續的內容資產。',
    articleScope:
      '包含 SEO 與網站經營、Threads 與 Substack 社群寫作、個人品牌與內容定位，以及受眾分析、GA4 與行銷成效診斷。',
    focusAreas: ['SEO 與網站經營', '社群與內容經營', '個人品牌與定位', '行銷與成效分析'],
    subtopics: [
      {
        slug: 'content-seo',
        name: 'SEO 與網站經營',
        description: '從搜尋原理、搜尋意圖、關鍵字、文章結構、內部連結到 GSC 索引與網站速度排查。',
        postIds: [
          'seo-self-study-guide',
          'seo-how-seo-works',
          'search-intent-guide',
          'seo-keywords',
          'seo-on-page',
          'seo-internal-links',
          'gsc-crawled-not-indexed-fix',
          'website-speed-seo-checks',
          'free-seo-tools',
        ],
        keywords: ['seo', 'search-intent', 'gsc', 'website-speed', '搜尋意圖'],
      },
      {
        slug: 'threads',
        name: '社群與內容經營',
        description: '涵蓋 Threads 起步、選題、互動導流與流量診斷，以及 Substack 電子報與說服力寫作。',
        postIds: [
          'threads-not-pro',
          'threads-what-to-post',
          'threads-monetize',
          'threads-no-traffic-diagnosis',
          'substack-taiwan-newsletter-guide',
          'writing-persuasion-logic',
        ],
        keywords: ['threads', 'substack', 'newsletter', 'writing-persuasion', '社群經營'],
      },
      {
        slug: 'personal-brand',
        name: '個人品牌與定位',
        description: '釐清品牌定位、受眾認知與自媒體第一個月起步取捨，讓內容逐步累積長期信任。',
        postIds: [
          'personal-brand-trust-not-reach',
          'self-media-first-month-positioning-or-posting',
          'content-channel-trust-growth',
          'marketing-positioning',
        ],
        keywords: ['personal-brand', 'self-media', 'content-channel', 'marketing-positioning', '個人品牌'],
      },
      {
        slug: 'marketing-diagnosis',
        name: '行銷與成效分析',
        description: '掌握數位行銷基礎、TA 分析、業績下滑拆解、關鍵行銷 KPI 與 GA4 指標判讀。',
        postIds: [
          'digital-marketing-basics',
          'audience-is-not-a-label',
          'marketing-diagnosis',
          'marketing-metrics-2026-what-to-track',
          'ga4-bounce-rate-key-events-guide',
        ],
        keywords: ['digital-marketing', 'audience-is-not-a-label', 'marketing-diagnosis', 'marketing-metrics', 'ga4'],
      },
    ],
    indexable: true,
  },
  {
    slug: 'business-thinking',
    name: '商業思考與自我經營',
    shortName: '商業思考與自我經營',
    startGuide: {
      slug: 'business-thinking-start-guide',
      title: '商業思維怎麼學？從品牌如何賣東西理解一門生意',
      summary: '用四個商業問題看懂一門生意如何成立，也用來思考如何經營自己的專業價值。',
    },
    featuredSlugs: ['mvp-validation-and-break-even-guide', 'content-to-product-knowledge-business'],
    readerQuestion: '如何看懂一門生意，並把能力轉成服務、產品或收入？',
    description:
      '從商業模式、產品定價、一人事業到營收與企業分析，理解一門生意如何成立，並把專業能力轉化成可持續的價值。',
    articleScope:
      '包含商業模式拆解、MVP 驗證與價值定價、一人公司與知識變現，以及營收預估、企業公開資訊分析與商業策略書評。',
    focusAreas: ['商業模式', '產品與定價', '創業與個人事業', '營收與經營分析'],
    subtopics: [
      {
        slug: 'business-models',
        name: '商業模式',
        description: '從基礎商業思維、九個核心問題到免費模式與 AI 成本結構變化，看懂生意為什麼成立。',
        postIds: [
          'business-thinking-start-guide',
          'why-business-exists-nine-questions',
          'free-zero-price-business-models',
          'how-ai-changes-cost-and-competition',
        ],
        keywords: ['business-thinking-start-guide', 'why-business-exists', 'free-zero-price', 'cost-and-competition'],
      },
      {
        slug: 'validation-pricing',
        name: '產品與定價',
        description: '用低成本驗證產品需求與付費意願，算出損益兩平並制定合適的定價策略。',
        postIds: ['mvp-validation-and-break-even-guide', 'pricing-strategy-value-based-guide'],
        keywords: ['mvp-validation', 'pricing-strategy', '損益兩平', '定價'],
      },
      {
        slug: 'solo-monetization',
        name: '創業與個人事業',
        description: '從找到第一個付費客戶到一人公司的 AI 協作與時間節奏，建立個人事業運作系統。',
        postIds: ['content-to-product-knowledge-business', 'one-person-company-ai-work-system'],
        keywords: ['one-person-company', 'knowledge-business', '一人公司', '知識變現'],
      },
      {
        slug: 'market-strategy',
        name: '營收與經營分析',
        description: '透過營收預估公式、公開資訊解讀企業策略，並從經典商業案例累積實戰判斷。',
        postIds: [
          'sales-forecast-4-methods',
          'analyze-company-strategy-public-info',
          'traffic-pool-book-notes',
          'what-i-didnt-learn-in-business-school',
        ],
        keywords: ['sales-forecast', 'analyze-company', 'traffic-pool', 'what-i-didnt-learn'],
      },
    ],
    indexable: true,
  },
  {
    slug: 'learning-thinking',
    name: '學習、職涯與個人成長',
    shortName: '學習、職涯與個人成長',
    startGuide: {
      slug: 'learning-thinking-start-guide',
      title: '讀書怎麼記得更牢？從理解、思考到輸出建立閱讀方法',
      summary: '從輸入、整理、輸出到判斷，把讀過的書與經驗轉化成能應用在工作與生活中的能力。',
    },
    featuredSlugs: ['judgment-in-ai-era', 'career-opportunity-cost-decision'],
    readerQuestion: '如何持續學習、累積判斷力，並評估下一步？',
    description:
      '從閱讀方法、自學與判斷力、職涯選擇評估到經典書籍導讀，在現有工作之外持續累積可攜帶能力，穩健評估下一步。',
    articleScope:
      '包含閱讀與自學方法、工作能力精進與 AI 時代判斷力、轉職機會成本與 35 歲職涯規劃，以及多本精選書籍導讀。',
    focusAreas: ['學習方法與思考', '工作能力與職涯', '書籍導讀與個人成長'],
    subtopics: [
      {
        slug: 'learning-methods',
        name: '學習方法與思考',
        description: '建立從閱讀理解、問題導向自學、刻意練習到獨立判斷力的日常成長迴路。',
        postIds: [
          'learning-thinking-start-guide',
          'working-professional-self-study-guide',
          'deliberate-practice-knowledge-work',
          'judgment-in-ai-era',
          'busy-without-progress-time-energy-priorities',
          'ai-era-skill-selection-generalist',
        ],
        keywords: ['learning-thinking-start-guide', 'working-professional-self-study', 'deliberate-practice', 'judgment-in-ai-era'],
      },
      {
        slug: 'career-options',
        name: '工作能力與職涯',
        description: '冷靜評估轉職機會成本、35 歲後的職涯規劃，以及面對 AI 自動化的職場應對策略。',
        postIds: [
          'career-opportunity-cost-decision',
          'career-strategy-after-35',
          'senior-employees-ai-upskilling-strategy-not-replaced',
          'self-media-without-quitting-second-option',
          'side-hustle-no-results-continue-or-stop',
        ],
        keywords: ['career', 'senior-employees', '職涯', '轉職'],
      },
      {
        slug: 'book-notes',
        name: '書籍導讀與個人成長',
        description: '拆解自我成長、溝通、視覺思考與表達等經典書籍的核心觀點，整理成可帶入日常的做法。',
        postIds: [
          'almanack-of-naval-ravikant-book-notes',
          'seven-habits-book-notes',
          'laws-of-communication-book-notes',
          'visible-thinking-book-notes',
          'expert-secrets-book-notes',
          'storytelling-marketing-book-notes',
        ],
        keywords: ['book-notes', '書籍導讀', '讀書心得'],
      },
    ],
    indexable: true,
  },
];

/** 四大主題頂部的「有序學習路線」（每條 3–4 篇，照順序學、單篇也能獨立完成閉環）。 */
export const themeLearningPaths: Record<string, ThemeLearningPath[]> = {
  'work-ai': [
    {
      id: 'ai-daily-workflow',
      label: '日常工作流入門',
      title: '把 AI 變成穩定工作夥伴的 4 步路線',
      description:
        '不從背指令開始，照「選任務 → 給背景 → 設分工 → 查品質」走完一輪，每篇都能單獨落地。',
      steps: [
        {
          slug: 'ai-work-start-guide',
          stage: '選對題目',
          title: '上班族如何使用 AI？日常工作應用與入門教學（2027）',
          outcome: '從每天最麻煩的一件事開始提問，透過多輪對話校準 AI 產出。',
        },
        {
          slug: 'ai-work-team-lesson-04',
          stage: '餵入脈絡',
          title: '如何讓 ChatGPT 了解你？用 AI 訪談建立個人背景設定文件',
          outcome: '用 AI 訪談整理出個人背景與決策原則，讓 AI 真正理解你的思考脈絡。',
        },
        {
          slug: 'ai-work-team-lesson-03',
          stage: '建立分工',
          title: '如何設定 AI 工作角色？透過訪談建立適合自己的 AI 助手',
          outcome: '讓 AI 透過訪談幫你拆解任務邊界，建立穩定可重複使用的工作角色。',
        },
        {
          slug: 'ai-output-quality-check',
          stage: '交付把關',
          title: 'AI 生成內容如何查證？資料安全、內容檢查與結果驗證',
          outcome: '建立交付前審核標準，安心把 AI 協作成果交給主管或客戶。',
        },
      ],
    },
    {
      id: 'notebooklm-pkm',
      label: '資料研究與知識庫',
      title: '用 AI 讀透資料並沉澱成個人資產',
      description:
        '適合經常要看大量報告、財報或書籍筆記的工作者，從原始資料一路整理到自己的判斷。',
      steps: [
        {
          slug: 'notebooklm-complete-guide-2026',
          stage: '資料拆解',
          title: 'NotebookLM 教學（2027）：功能實測、提問指令與知識庫',
          outcome: '掌握來源整理、提問指令、免費 OCR 排錯與跨工具分工做法。',
        },
        {
          slug: 'claude-vs-chatgpt-proposal',
          stage: '寫作與演練',
          title: 'Claude vs ChatGPT 怎麼選（2027）？寫提案與長文實測比較',
          outcome: '把研究素材帶進適合的 AI 工具寫出初稿，並用反對意見模擬壓力測試。',
        },
        {
          slug: 'personal-knowledge-system-minimal',
          stage: '知識沉澱',
          title: '個人知識管理怎麼做？用 3 個步驟建立能持續使用的知識系統',
          outcome: '建立不靠複雜軟體、能持續產出作品的極簡知識整理流程。',
        },
      ],
    },
  ],
  'marketing-brand': [
    {
      id: 'personal-brand-threads',
      label: '個人品牌與 Threads',
      title: '從喜歡分享的事開始建立個人內容資產',
      description:
        '給想在工作之餘開始輸出的人，從找對起點、穩定選題一路走到不推銷自然導流。',
      steps: [
        {
          slug: 'personal-brand-trust-not-reach',
          stage: '找對起點',
          title: '個人品牌怎麼建立？從內容定位、受眾到信任累積（2027）',
          outcome: '先從願意長期分享的主題出發，選能穩定產出的平台累積信任。',
        },
        {
          slug: 'self-media-first-month-positioning-or-posting',
          stage: '起步取捨',
          title: '自媒體新手怎麼開始？第一個月的定位與發文計畫（2027）',
          outcome: '排定前 30 天的行動優先順序，不在起步階段原地空轉。',
        },
        {
          slug: 'threads-not-pro',
          stage: '建立視角',
          title: 'Threads 新手經營教學：如何開始發文並找到內容方向',
          outcome: '卸下說教包袱，用真實觀察與對話感建立帳號辨識度。',
        },
        {
          slug: 'substack-taiwan-newsletter-guide',
          stage: '長期留存',
          title: 'Substack 台灣怎麼用（2027）？適合誰經營、如何累積讀者與收費限制',
          outcome: '把公域社群互動承接到可長期累積的電子報與自有讀者關係。',
        },
      ],
    },
    {
      id: 'seo-long-term',
      label: 'SEO 與自有網站',
      title: '讓文章被長期搜尋到的 SEO 4 步實戰',
      description:
        '不背艱澀技術名詞，照搜尋引擎運作邏輯，從挑題目到寫出高排名文章結構。',
      steps: [
        {
          slug: 'seo-how-seo-works',
          stage: '看懂原理',
          title: 'SEO 是什麼？用圖書館理解 Google 爬取、索引與排名',
          outcome: '理解 Google 處理網頁的四個關卡，知道問題出在哪一段。',
        },
        {
          slug: 'search-intent-guide',
          stage: '判讀需求',
          title: '搜尋意圖是什麼？4 種類型與判斷方法，先看搜尋者要完成什麼事',
          outcome: '學會從搜尋結果反推讀者真正想解決的任務。',
        },
        {
          slug: 'seo-keywords',
          stage: '挖掘選題',
          title: 'SEO 關鍵字怎麼找？從搜尋需求與顧客問題挖掘關鍵字',
          outcome: '建立貼近真實需求的長尾關鍵字清單。',
        },
        {
          slug: 'seo-on-page',
          stage: '結構落地',
          title: 'SEO 文章結構怎麼寫？標題、首段、H2、圖片與 On-Page 六項檢查',
          outcome: '拿到寫作與上架前的六項頁面優化檢查表。',
        },
      ],
    },
    {
      id: 'marketing-foundation',
      label: '受眾與行銷診斷',
      title: '從看懂受眾到拆解數字的 4 步基礎',
      description:
        '不先追流量技巧，把「誰買單、為什麼選你、數字怎麼看」四個底層問題一次想通。',
      steps: [
        {
          slug: 'digital-marketing-basics',
          stage: '理解決策',
          title: '數位行銷是什麼？入門認識消費者、通路與行銷方式',
          outcome: '建立消費者從產生需求到下單的完整決策地圖。',
        },
        {
          slug: 'audience-is-not-a-label',
          stage: '鎖定受眾',
          title: '目標客群怎麼找？從現有客戶與競品使用者做 TA 分析',
          outcome: '從既有市場與實際下單訊號找出受眾，並判斷先收斂還是做廣。',
        },
        {
          slug: 'marketing-diagnosis',
          stage: '拆解問題',
          title: '業績下滑原因怎麼分析？從流量、轉換率、客單價與回購找問題',
          outcome: '依序排查流量、轉換率、客單價與回購率，找到真正變化的那一段。',
        },
        {
          slug: 'marketing-metrics-2026-what-to-track',
          stage: '關鍵數字',
          title: '行銷 KPI 有哪些？常見行銷指標與 5 個決策數字（2027）',
          outcome: '掌握損益兩平底線與決策型指標，不被虛榮數字牽著走。',
        },
      ],
    },
  ],
  'business-thinking': [
    {
      id: 'business-to-solo',
      label: '看懂生意與嘗試變現',
      title: '從理解商業到建立個人收入可能的 4 步路線',
      description:
        '先看懂一門生意如何成立，再用低成本驗證需求，把既有專業轉成服務、產品或一人事業。',
      steps: [
        {
          slug: 'business-thinking-start-guide',
          stage: '建立全景',
          title: '商業思維怎麼學？從品牌如何賣東西理解一門生意',
          outcome: '掌握檢視任何商業模式與自我經營的四個核心問題。',
        },
        {
          slug: 'mvp-validation-and-break-even-guide',
          stage: '驗證需求',
          title: 'MVP 怎麼驗證？產品需求、付費意願與損益兩平計算',
          outcome: '用低成本訊號測出真實付費意願，並算出打平門檻。',
        },
        {
          slug: 'content-to-product-knowledge-business',
          stage: '開始變現',
          title: '知識變現怎麼開始？從專業找到第一個付費客戶（2027）',
          outcome: '從身邊真實需求出發，把專業轉化成可交付的服務或產品。',
        },
        {
          slug: 'one-person-company-ai-work-system',
          stage: '系統運作',
          title: '一人公司怎麼經營？工作流程、AI 協作與時間管理（2027）',
          outcome: '用 AI 協作與時間切塊，建立可長期維持的一人工作節奏。',
        },
      ],
    },
  ],
  'learning-thinking': [
    {
      id: 'learning-to-options',
      label: '學習與工作選擇權',
      title: '把閱讀與經驗變成持續累積的判斷力與選擇權',
      description:
        '給忙碌上班族的成長閉環：從解決真實問題開始自學、刻意練習、培養獨立判斷力到評估職涯下一步。',
      steps: [
        {
          slug: 'working-professional-self-study-guide',
          stage: '問題自學',
          title: '上班族自學怎麼安排？從解決問題開始，比硬排學習時間更重要',
          outcome: '建立不靠意志力、能嵌進日常作息的學習節奏。',
        },
        {
          slug: 'deliberate-practice-knowledge-work',
          stage: '刻意練習',
          title: '如何提升工作能力？從實際工作、框架與跨領域學習開始',
          outcome: '把實際工作、框架運用與跨領域閱讀串成持續精進的能力迴路。',
        },
        {
          slug: 'judgment-in-ai-era',
          stage: '獨立判斷',
          title: '如何培養判斷力？從實務經驗與持續觀察開始',
          outcome: '在 AI 給出標準答案的時代，守住自己的判斷依據與實務經驗。',
        },
        {
          slug: 'senior-employees-ai-upskilling-strategy-not-replaced',
          stage: '職涯選擇',
          title: 'AI 會取代我的工作嗎？哪些工作任務容易被 AI 自動化？',
          outcome: '累積能帶到其他公司的解決問題能力，為職涯保留更多主動權。',
        },
      ],
    },
  ],
};

export function getThemeLearningPaths(themeSlug: string): ThemeLearningPath[] {
  return themeLearningPaths[themeSlug] ?? [];
}

/** 文章列表篩選、四大知識主題頁與子題篩選網址。 */
export const themeUrl = (slug: string) => `/blog/?theme=${slug}`;
export const topicUrl = (slug: string) => `/topics/${slug}/`;
export const subtopicUrl = (themeSlug: string, subtopicSlug: string) =>
  `/topics/${themeSlug}/?sub=${subtopicSlug}`;

export function getThemeBySlug(slug: string): BlogTheme | undefined {
  return blogThemes.find((theme) => theme.slug === slug);
}

export function getThemeByName(name: string): BlogTheme | undefined {
  return blogThemes.find((theme) => theme.name === name);
}

export function getThemePosts(posts: BlogPost[], theme: BlogTheme): BlogPost[] {
  return posts.filter((post) => post.data.category === theme.name);
}

export function getThemeCounts(posts: BlogPost[]): { theme: BlogTheme; count: number }[] {
  return blogThemes.map((theme) => ({
    theme,
    count: getThemePosts(posts, theme).length,
  }));
}

/** 判斷單篇文章是否屬於指定子題（優先比對明確整理的 postIds，未收錄的新文章才以關鍵字備援比對）。 */
export function matchesSubtopic(post: BlogPost, subtopic: ThemeSubtopic): boolean {
  if (subtopic.postIds.includes(post.id)) return true;

  const haystack = [post.id, post.data.title, ...(post.data.tags ?? [])].join(' ').toLowerCase();
  return subtopic.keywords.some((keyword) => haystack.includes(keyword.toLowerCase()));
}

/** 取得某主題下指定子題的文章列表（僅收錄屬於該分類的文章，避免跨分類重複計數）。 */
export function getSubtopicPosts(
  allPosts: BlogPost[],
  theme: BlogTheme,
  subtopicSlug: string
): BlogPost[] {
  const groups = getThemeSubtopicsWithPosts(allPosts, theme);
  return groups.find((group) => group.subtopic.slug === subtopicSlug)?.posts ?? [];
}

/** 取得某主題底下所有子題及其文章列表（每篇分類文章歸入最適合的單一子主題，並依整理順序排列）。 */
export function getThemeSubtopicsWithPosts(
  allPosts: BlogPost[],
  theme: BlogTheme
): { subtopic: ThemeSubtopic; posts: BlogPost[] }[] {
  const primaryPosts = getThemePosts(allPosts, theme);
  const postById = new Map(primaryPosts.map((post) => [post.id, post]));
  const assigned = new Set<string>();

  const groups = theme.subtopics.map((subtopic) => {
    const curated: BlogPost[] = [];
    for (const id of subtopic.postIds) {
      const matched = postById.get(id);
      if (matched && !assigned.has(matched.id)) {
        curated.push(matched);
        assigned.add(matched.id);
      }
    }
    return { subtopic, posts: curated };
  });

  // 未來若有尚未列入 postIds 的新文章，依關鍵字歸入最相符的第一個子主題
  for (const post of primaryPosts) {
    if (assigned.has(post.id)) continue;
    const target = groups.find((group) => matchesSubtopic(post, group.subtopic)) ?? groups[0];
    if (target) {
      target.posts.push(post);
      assigned.add(post.id);
    }
  }

  return groups;
}
