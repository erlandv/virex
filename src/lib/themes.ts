import type { BlogPost } from './blog';

export interface ThemeSubtopic {
  slug: string;
  name: string;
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
      title: '上班族 AI 入門（2027）：如何把 AI 用進日常工作？從一件麻煩事開始',
      summary: '從每天最麻煩的一件事開始問，邊做邊測並沉澱出可重複使用的 AI 工作法。',
    },
    readerQuestion: '如何運用工具與方法，改善日常工作？',
    description:
      '從 AI 工具、工作流程到知識管理，探索如何運用工具與方法，改善日常工作與學習。',
    articleScope:
      '包含 AI 工具比較、AI 工作應用、Prompt、工作流程設計、AI 協作、NotebookLM、知識管理與工作效率等內容。',
    focusAreas: [
      'AI 工具與實際應用',
      'AI 工作流程與任務協作',
      'NotebookLM 與資料整理',
      '個人知識管理',
      '工作效率與能力提升',
    ],
    subtopics: [
      {
        slug: 'ai-tools',
        name: 'AI 工具與實際應用',
        keywords: [
          'claude',
          'chatgpt',
          'gemini',
          'google-ai',
          'prompt',
          'copywriting',
          'review-analysis',
          'tool',
          'glossary',
          '工具比較',
          '提示詞',
        ],
      },
      {
        slug: 'ai-workflows',
        name: 'AI 工作流程與任務協作',
        keywords: [
          'ai-work-team',
          'workflow',
          'quality-check',
          'one-person-company',
          'curator',
          '工作流',
          '工作團隊',
          '協作',
          '會議',
          'sop',
        ],
      },
      {
        slug: 'notebooklm',
        name: 'NotebookLM 與資料整理',
        keywords: ['notebooklm', 'ocr', '資料整理', '文件'],
      },
      {
        slug: 'pkm',
        name: '個人知識管理',
        keywords: [
          'knowledge',
          'pkm',
          'notion',
          'visible-thinking',
          '知識管理',
          '知識沉澱',
          '知識庫',
          '複盤',
        ],
      },
      {
        slug: 'work-efficiency',
        name: '工作效率與能力提升',
        keywords: [
          'deliberate-practice',
          'upskilling',
          'seven-habits',
          'efficiency',
          'quality-check',
          '工作效率',
          '能力提升',
          '刻意練習',
        ],
      },
    ],
    indexable: true,
  },
  {
    slug: 'marketing-brand',
    name: '行銷與個人品牌',
    shortName: '行銷與個人品牌',
    startGuide: {
      slug: 'marketing-personal-brand-start-guide',
      title: '行銷與個人品牌新手入門（2027）：從目標開始，找到適合自己的經營方式',
      summary: '先判斷自己在哪個階段，再決定該先讀哪一篇。',
    },
    readerQuestion: '如何找到受眾、傳達價值，建立自己的市場辨識度？',
    description:
      '從行銷策略、內容經營到個人品牌，理解如何找到受眾、傳達價值，以及建立自己的市場辨識度。',
    articleScope:
      '包含行銷基本觀念、受眾分析、品牌定位、內容行銷、SEO、Threads、電子報、廣告投放與個人品牌經營等內容。',
    focusAreas: [
      '行銷策略與問題診斷',
      '目標客群與品牌定位',
      '個人品牌與自媒體',
      '內容經營與 SEO',
      '社群經營與廣告投放',
    ],
    subtopics: [
      {
        slug: 'marketing-strategy',
        name: '行銷策略與問題診斷',
        keywords: [
          'digital-marketing',
          'marketing-diagnosis',
          'learn-marketing',
          'marketing-metrics',
          'marketing-team',
          'marketing-calculator',
          'influencer',
          'traffic-pool',
          '行銷策略',
          '行銷診斷',
          '漏斗',
        ],
      },
      {
        slug: 'positioning',
        name: '目標客群與品牌定位',
        keywords: [
          'audience',
          'positioning',
          '受眾',
          '客群',
          '品牌定位',
          '市場定位',
        ],
      },
      {
        slug: 'personal-brand',
        name: '個人品牌與自媒體',
        keywords: [
          'personal-brand',
          'self-media',
          'knowledge-business',
          'substack',
          'newsletter',
          'expert-secrets',
          'one-person-company',
          '個人品牌',
          '自媒體',
          '電子報',
        ],
      },
      {
        slug: 'content-seo',
        name: '內容經營與 SEO',
        keywords: [
          'seo',
          'search-intent',
          'domain-authority',
          'gsc',
          'ga4',
          'website-speed',
          'content-channel',
          'persuasion',
          'storytelling',
          '內容行銷',
          '搜尋意圖',
        ],
      },
      {
        slug: 'social-ads',
        name: '社群經營與廣告投放',
        keywords: [
          'threads',
          'ig-insights',
          'facebook-ads',
          'ad-budget',
          'ad-fatigue',
          'ad-performance',
          'ads-not-working',
          'ctr-benchmarks',
          '廣告',
          '投放',
          '社群經營',
        ],
      },
    ],
    indexable: true,
  },
  {
    slug: 'business-thinking',
    name: '商業與經營思考',
    shortName: '商業與經營思考',
    startGuide: {
      slug: 'business-thinking-start-guide',
      title: '商業思考入門：從品牌如何賣東西，學會如何行銷自己',
      summary: '同一套問題，也能拿來看懂怎麼行銷自己。',
    },
    readerQuestion: '一門生意如何創造價值，又如何做出經營決策？',
    description:
      '從商業模式、市場變化與經營案例出發，理解一門生意如何創造價值，以及背後的決策邏輯。',
    articleScope:
      '包含商業模式分析、營收與獲利、定價、企業分析、市場變化、競爭優勢與經營決策等內容。',
    focusAreas: [
      '商業模式與獲利',
      '市場與競爭分析',
      '產品與價值創造',
      '經營策略與商業決策',
    ],
    subtopics: [
      {
        slug: 'business-models',
        name: '商業模式與獲利',
        keywords: [
          'why-business-exists',
          'business-model',
          'free-zero-price',
          'knowledge-business',
          'sales-forecast',
          'marketing-calculator',
          'pricing',
          '商業模式',
          '獲利',
          '定價',
          '單位經濟',
        ],
      },
      {
        slug: 'market-competition',
        name: '市場與競爭分析',
        keywords: [
          'analyze-company',
          'cost-and-competition',
          'audience-broad-or-focused',
          'facebook-ads-cost',
          '競爭',
          '市場變化',
          '企業分析',
        ],
      },
      {
        slug: 'product-value',
        name: '產品與價值創造',
        keywords: [
          'why-business-exists',
          'free-zero-price',
          'marketing-positioning',
          'what-i-didnt-learn',
          '價值主張',
          '需求驗證',
          '產品價值',
        ],
      },
      {
        slug: 'business-strategy',
        name: '經營策略與商業決策',
        keywords: [
          'analyze-company',
          'sales-forecast',
          'cost-and-competition',
          'what-i-didnt-learn',
          'one-person-company',
          'traffic-pool',
          '商業策略',
          '經營決策',
        ],
      },
    ],
    indexable: true,
  },
  {
    slug: 'learning-thinking',
    name: '閱讀、學習與思考',
    shortName: '閱讀、學習與思考',
    startGuide: {
      slug: 'learning-thinking-start-guide',
      title: '讀書總是記不住？從閱讀、思考到輸出，找到適合自己的讀書方法',
      summary: '從輸入、整理、輸出到判斷，把讀過的東西用出來。',
    },
    readerQuestion: '如何理解問題、培養能力，形成自己的判斷？',
    description:
      '從書籍、學習方法與不同領域的知識出發，整理值得閱讀的內容，探索如何理解問題、培養能力與形成自己的判斷。',
    articleScope:
      '包含書籍閱讀心得、學習方法、思考模型、知識整理、溝通表達、職涯選擇與個人成長等內容。',
    focusAreas: [
      '書籍導讀與閱讀心得',
      '學習方法與能力培養',
      '思考模型與判斷力',
      '溝通與表達',
      '職涯與個人成長',
    ],
    subtopics: [
      {
        slug: 'book-notes',
        name: '書籍導讀與閱讀心得',
        keywords: [
          'book-notes',
          'what-i-didnt-learn-in-business-school',
          'free-zero-price',
          '書籍導讀',
          '讀書心得',
          '閱讀筆記',
        ],
      },
      {
        slug: 'learning-methods',
        name: '學習方法與能力培養',
        keywords: [
          'learn-new-field',
          'deliberate-practice',
          'personal-knowledge-system',
          'learn-marketing-roadmap',
          '學習方法',
          '刻意練習',
          '自學',
        ],
      },
      {
        slug: 'thinking-models',
        name: '思考模型與判斷力',
        keywords: [
          'judgment-in-ai-era',
          'visible-thinking',
          'naval-ravikant',
          'why-business-exists',
          '判斷力',
          '思考模型',
          '底層邏輯',
        ],
      },
      {
        slug: 'communication',
        name: '溝通與表達',
        keywords: [
          'laws-of-communication',
          'writing-persuasion',
          'storytelling-marketing',
          'reporting-stakeholders',
          'objection-simulation',
          '溝通',
          '說服力',
          '故事行銷',
        ],
      },
      {
        slug: 'career-growth',
        name: '職涯與個人成長',
        keywords: [
          'career',
          'senior-employees',
          'middle-manager',
          'seven-habits',
          'naval-ravikant',
          '職涯',
          '個人成長',
          '可攜帶資產',
        ],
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
          slug: 'ai-work-team-lesson-01',
          stage: '選對題目',
          title: '怎麼開始用 AI 工作？從 ChatGPT 問出第一個問題開始',
          outcome: '先從一件最想解決的事問出第一個問題，透過多輪對話校準 AI 產出。',
        },
        {
          slug: 'ai-work-team-lesson-04',
          stage: '餵入脈絡',
          title: 'AI 背景說明書怎麼寫？用 AI 訪談建立數位分身，讓 AI 理解你的思考與決策',
          outcome: '用 AI 訪談整理出個人背景與決策原則，讓 AI 真正理解你的思考脈絡。',
        },
        {
          slug: 'ai-work-team-lesson-03',
          stage: '建立分工',
          title: 'AI 角色分工怎麼設？讓 AI 訪問你，建立適合自己的工作角色',
          outcome: '讓 AI 透過訪談幫你拆解任務邊界，建立穩定可重複使用的工作角色。',
        },
        {
          slug: 'ai-output-quality-check',
          stage: '交付把關',
          title: 'AI 產出怎麼檢查才不出包？交付四道關卡、資安 5 底線與數據防誤判清單',
          outcome: '建立交付前審核標準，安心把 AI 協作成果交給主管或客戶。',
        },
      ],
    },
    {
      id: 'notebooklm-pkm',
      label: 'NotebookLM 與知識庫',
      title: '用 AI 讀透資料並沉澱成個人資產',
      description:
        '適合經常要看大量報告、財報或書籍筆記的工作者，從原始資料一路整理到自己的判斷。',
      steps: [
        {
          slug: 'notebooklm-complete-guide-2026',
          stage: '工具上手',
          title: 'NotebookLM 教學（2027）：功能實測、提問指令與知識庫',
          outcome: '掌握上傳準備、高精準提問指令與語音摘要的完整操作。',
        },
        {
          slug: 'notebooklm-workplace-research',
          stage: '職場研究',
          title: 'NotebookLM 職場應用：做研究、讀財報，把資料拆成自己的判斷',
          outcome: '學會「先問架構、逐點追問為什麼」的研究拆解順序。',
        },
        {
          slug: 'personal-knowledge-system-minimal',
          stage: '知識沉澱',
          title: '極簡個人知識管理系統：別再讓筆記變成數位垃圾場，用 3 個步驟建立會產出的第二大腦',
          outcome: '建立不靠複雜軟體、能持續產出作品的極簡知識整理流程。',
        },
      ],
    },
  ],
  'marketing-brand': [
    {
      id: 'marketing-foundation',
      label: '行銷與定位底層',
      title: '從看懂受眾到設計變現的 4 步基礎',
      description:
        '不先追流量技巧，把「誰買單、為什麼選你、怎麼變成收入」四個底層問題一次想通。',
      steps: [
        {
          slug: 'digital-marketing-basics',
          stage: '理解決策',
          title: '數位行銷是什麼？入門先從消費者決策理解需求、通路與訊息',
          outcome: '建立消費者從產生需求到下單的完整決策地圖。',
        },
        {
          slug: 'audience-is-not-a-label',
          stage: '鎖定受眾',
          title: '目標客群 TA 怎麼找？受眾分析從情境、任務與替代方案開始',
          outcome: '跳脫年齡性別標籤，找出真正驅動購買的具體情境。',
        },
        {
          slug: 'marketing-positioning',
          stage: '建立差異',
          title: '品牌定位怎麼做？從品類與競品比較，找到顧客記住你的理由',
          outcome: '釐清競爭座標，寫出讓人一眼看懂的差異化價值主張。',
        },
        {
          slug: 'content-to-product-knowledge-business',
          stage: '價值變現',
          title: '知識變現怎麼做（2027）？從現有專業開始，找到第一個願意付費的客戶',
          outcome: '區分免費內容與付費產品的分工，避開低價定價陷阱。',
        },
      ],
    },
    {
      id: 'threads-growth',
      label: 'Threads 與個人品牌',
      title: '不靠專家頭銜的 Threads 從零實戰路線',
      description:
        '給想在工作之餘開始輸出的人，從心態破局、日常選題一路走到不推銷自然導流。',
      steps: [
        {
          slug: 'self-media-first-month-positioning-or-posting',
          stage: '起步取捨',
          title: '自媒體第一個月做什麼（2027）？先找到初心，再拆解第一個行動',
          outcome: '排定前 30 天的行動優先順序，不在起步階段原地空轉。',
        },
        {
          slug: 'threads-not-pro',
          stage: '建立視角',
          title: 'Threads 新手入門與定位指南：不靠專家頭銜也能開始（含人設與 IG 分工）',
          outcome: '卸下說教包袱，用真實觀察與對話感建立帳號辨識度。',
        },
        {
          slug: 'threads-what-to-post',
          stage: '穩定選題',
          title: 'Threads 要發什麼？10 個選題切入點、對話感寫法與三步互動公式',
          outcome: '取得 10 種可直接套用的日常選題框架與互動寫法。',
        },
        {
          slug: 'threads-monetize',
          stage: '節奏與導流',
          title: 'Threads 發文頻率、留言互動與自然變現：從穩定更新到不推銷導流',
          outcome: '建立可長期維持的更新節奏，把公開互動自然轉化為深度信任。',
        },
      ],
    },
    {
      id: 'seo-long-term',
      label: 'SEO 長青流量',
      title: '讓文章被長期搜尋到的 SEO 4 步實戰',
      description:
        '不背艱澀技術名詞，照搜尋引擎運作邏輯，從挑題目到寫出高排名文章結構。',
      steps: [
        {
          slug: 'seo-how-seo-works',
          stage: '看懂原理',
          title: 'SEO 是什麼？用圖書館理解爬取、索引、排序與搜尋結果呈現',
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
          title: '關鍵字怎麼找？從購買前的煩惱挖，不要從工具清單挑',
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
  ],
  'business-thinking': [
    {
      id: 'business-analysis',
      label: '看懂一門生意',
      title: '從零看懂一門生意的 4 步思考路線',
      description:
        '用四個漸進視角拆解商業運作，從直覺問題走到企業策略與營收數字預估。',
      steps: [
        {
          slug: 'business-thinking-start-guide',
          stage: '建立全景',
          title: '商業思考入門：從品牌如何賣東西，學會如何行銷自己',
          outcome: '掌握檢視任何商業模式與個人定位的四個核心問題。',
        },
        {
          slug: 'why-business-exists-nine-questions',
          stage: '拆解結構',
          title: '商業模式怎麼分析？從需求、價值與成本看一門生意為什麼成立',
          outcome: '看懂價值創造與成本結構之間的獲利引擎。',
        },
        {
          slug: 'analyze-company-strategy-public-info',
          stage: '外部研究',
          title: '如何分析一家公司？用公開資訊看懂商業策略與企業的選擇',
          outcome: '學會用財報與公開資訊判讀一家企業的取捨與護城河。',
        },
        {
          slug: 'sales-forecast-4-methods',
          stage: '數字落地',
          title: '業績預估怎麼做？4 種營收預估方法、公式與可直接套用的試算範例',
          outcome: '取得四種可直接套用的營收預估公式與試算邏輯。',
        },
      ],
    },
  ],
  'learning-thinking': [
    {
      id: 'learning-to-judgment',
      label: '輸入到判斷力',
      title: '把閱讀與經驗變成帶得走的能力',
      description:
        '給忙碌上班族的成長閉環：從擠出時間、消化輸出、刻意練習到建立獨立判斷力。',
      steps: [
        {
          slug: 'working-professional-self-study-guide',
          stage: '擠出時間',
          title: '上班族自學怎麼安排？從解決問題開始，比硬排學習時間更重要',
          outcome: '建立不靠意志力、能嵌進日常作息的學習節奏。',
        },
        {
          slug: 'learning-thinking-start-guide',
          stage: '內化輸出',
          title: '讀書總是記不住？從閱讀、思考到輸出，找到適合自己的讀書方法',
          outcome: '用四步驟框架把看過的書轉化成可提取的觀點。',
        },
        {
          slug: 'deliberate-practice-knowledge-work',
          stage: '刻意練習',
          title: '知識工作如何刻意練習？寫作與提案從回饋迴路到作品集',
          outcome: '把抽象的寫作與分析拆成可反覆練習的子技能。',
        },
        {
          slug: 'judgment-in-ai-era',
          stage: '獨立判斷',
          title: 'AI 時代如何培養判斷力？從問題、證據到後果的決策訓練',
          outcome: '取得 4 行字決策紀錄模板，在資訊過載下守住決策品質。',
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

/** 判斷單篇文章是否屬於指定子題（以文章 id、標題與標籤動態比對，支援跨主題關聯）。 */
export function matchesSubtopic(post: BlogPost, subtopic: ThemeSubtopic): boolean {
  const haystack = [
    post.id,
    post.data.title,
    ...(post.data.tags ?? []),
  ]
    .join(' ')
    .toLowerCase();

  return subtopic.keywords.some((keyword) => haystack.includes(keyword.toLowerCase()));
}

/** 取得某主題下指定子題的文章列表（動態計算，不寫死）。 */
export function getSubtopicPosts(
  allPosts: BlogPost[],
  theme: BlogTheme,
  subtopicSlug: string
): BlogPost[] {
  const subtopic = theme.subtopics.find((item) => item.slug === subtopicSlug);
  if (!subtopic) return [];
  return allPosts.filter((post) => matchesSubtopic(post, subtopic));
}

/** 取得某主題底下所有子題及其動態文章列表。 */
export function getThemeSubtopicsWithPosts(
  allPosts: BlogPost[],
  theme: BlogTheme
): { subtopic: ThemeSubtopic; posts: BlogPost[] }[] {
  return theme.subtopics.map((subtopic) => ({
    subtopic,
    posts: allPosts.filter((post) => matchesSubtopic(post, subtopic)),
  }));
}
