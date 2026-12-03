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
    readerQuestion: '如何用工具與方法改善工作，讓自己有更多時間與能力？',
    description:
      '從 AI 入門、工作團隊協作、品質把關到個人知識管理，探索如何用工具與方法改善日常工作，讓自己有更多時間與餘裕。',
    articleScope:
      '包含 AI 入門、AI 工作團隊系列、AI 品質檢查、AI 實戰工作流、工具實測、NotebookLM 主指南與個人知識管理等內容。',
    focusAreas: [
      'AI 工具實測與應用',
      'AI 工作團隊與任務協作',
      'AI 實戰工作流與模板',
      'NotebookLM 與資料整理',
      '個人知識管理',
    ],
    subtopics: [
      {
        slug: 'ai-tools',
        name: 'AI 工具實測與應用',
        keywords: [
          'claude',
          'chatgpt',
          'gemini',
          'google-ai',
          'prompt',
          'copywriting',
          'review-analysis',
          'glossary',
          '工具比較',
          '提示詞',
        ],
      },
      {
        slug: 'ai-workflows',
        name: 'AI 工作團隊與流程模板',
        keywords: [
          'ai-work-start-guide',
          'ai-work-team',
          'workflow',
          'quality-check',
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
        keywords: ['notebooklm', '資料整理', '知識庫'],
      },
      {
        slug: 'pkm',
        name: '個人知識管理與自學',
        keywords: [
          'personal-knowledge-system',
          'learn-new-field',
          '知識管理',
          '第二大腦',
        ],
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
      title: '個人品牌怎麼做才有效（2027）？從喜歡分享的事開始，找到真正的受眾',
      summary: '從願意長期分享的主題起步，選能穩定產出的平台，累積真正信任你的受眾。',
    },
    readerQuestion: '如何讓別人理解自己的價值，累積可持續的內容資產？',
    description:
      '從個人品牌、自媒體、Threads、電子報到自有網站與 SEO，理解如何讓別人看懂你的價值，把輸出累積成可持續的內容資產。',
    articleScope:
      '包含個人品牌、自媒體起步、Threads 經營、Substack 電子報、說服力寫作、網站經營與 SEO、以及受眾與行銷基礎診斷等內容。',
    focusAreas: [
      '個人品牌與自媒體',
      'Threads 與電子報經營',
      'SEO 與自有網站',
      '寫作與內容表達',
      '受眾、定位與行銷診斷',
    ],
    subtopics: [
      {
        slug: 'personal-brand',
        name: '個人品牌與自媒體',
        keywords: [
          'personal-brand',
          'self-media',
          'substack',
          'newsletter',
          'content-channel',
          '個人品牌',
          '自媒體',
          '電子報',
        ],
      },
      {
        slug: 'threads',
        name: 'Threads 社群經營',
        keywords: ['threads', '社群經營'],
      },
      {
        slug: 'content-seo',
        name: 'SEO 與自有網站',
        keywords: [
          'seo',
          'search-intent',
          'gsc',
          'ga4',
          'website-speed',
          '搜尋意圖',
        ],
      },
      {
        slug: 'writing-expression',
        name: '寫作與內容表達',
        keywords: ['writing-persuasion', '說服力', '內容行銷'],
      },
      {
        slug: 'marketing-diagnosis',
        name: '受眾、定位與行銷診斷',
        keywords: [
          'digital-marketing',
          'marketing-diagnosis',
          'marketing-metrics',
          'audience-is-not-a-label',
          'marketing-positioning',
          '受眾',
          '品牌定位',
          '行銷診斷',
        ],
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
      title: '商業思考入門：從品牌如何賣東西，學會如何行銷自己',
      summary: '用四個商業問題看懂一門生意如何成立，也用來思考如何經營自己的專業價值。',
    },
    readerQuestion: '如何看懂一門生意，並把能力轉成服務、產品或收入？',
    description:
      '從商業模式、定價、MVP 驗證到一人公司與知識變現，理解一門生意如何成立，並把自己的能力轉化成服務、產品或新收入可能。',
    articleScope:
      '包含商業模式分析、MVP 驗證與損益兩平、定價策略、營收預估、企業公開資訊分析、一人公司、知識變現與商業書評等內容。',
    focusAreas: [
      '商業模式與獲利結構',
      'MVP 驗證、定價與預估',
      '一人公司與知識變現',
      '企業與市場策略觀察',
    ],
    subtopics: [
      {
        slug: 'business-models',
        name: '商業模式與獲利結構',
        keywords: [
          'business-thinking-start-guide',
          'why-business-exists',
          'free-zero-price',
          '商業模式',
          '獲利',
        ],
      },
      {
        slug: 'validation-pricing',
        name: 'MVP 驗證、定價與預估',
        keywords: [
          'mvp-validation',
          'pricing-strategy',
          'sales-forecast',
          '損益兩平',
          '定價',
          '營收預估',
        ],
      },
      {
        slug: 'solo-monetization',
        name: '一人公司與知識變現',
        keywords: [
          'one-person-company',
          'knowledge-business',
          '一人公司',
          '知識變現',
        ],
      },
      {
        slug: 'market-strategy',
        name: '企業與市場策略觀察',
        keywords: [
          'analyze-company',
          'cost-and-competition',
          'what-i-didnt-learn',
          'traffic-pool',
          '企業分析',
          '商業策略',
        ],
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
      title: '讀書總是記不住？從閱讀、思考到輸出，找到適合自己的讀書方法',
      summary: '從輸入、整理、輸出到判斷，把讀過的書與經驗轉化成帶得走的能力。',
    },
    readerQuestion: '如何持續學習、累積判斷力，並評估下一步？',
    description:
      '從閱讀方法、刻意練習、AI 時代判斷力到職涯選擇權評估，在現有工作之外持續累積可攜帶能力，穩健評估下一步。',
    articleScope:
      '包含書籍導讀與閱讀心得、上班族自學方法、刻意練習、獨立判斷力、AI 時代工作選擇權、溝通表達與中年轉職評估等內容。',
    focusAreas: [
      '閱讀方法與書籍導讀',
      '自學與刻意練習',
      '判斷力與思考表達',
      '職涯與 AI 時代選擇權',
    ],
    subtopics: [
      {
        slug: 'book-notes',
        name: '閱讀方法與書籍導讀',
        keywords: [
          'learning-thinking-start-guide',
          'book-notes',
          '書籍導讀',
          '讀書心得',
        ],
      },
      {
        slug: 'learning-methods',
        name: '自學與刻意練習',
        keywords: [
          'working-professional-self-study',
          'deliberate-practice',
          '自學',
          '刻意練習',
        ],
      },
      {
        slug: 'thinking-communication',
        name: '判斷力與溝通表達',
        keywords: [
          'judgment-in-ai-era',
          'visible-thinking',
          'laws-of-communication',
          '判斷力',
          '溝通',
        ],
      },
      {
        slug: 'career-options',
        name: '職涯與 AI 時代選擇權',
        keywords: [
          'career',
          'senior-employees',
          'naval-ravikant',
          'seven-habits',
          '職涯',
          '轉職',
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
          slug: 'ai-work-start-guide',
          stage: '選對題目',
          title: '上班族 AI 入門（2027）：如何把 AI 用進日常工作？從一件麻煩事開始',
          outcome: '從每天最麻煩的一件事開始提問，透過多輪對話校準 AI 產出。',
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
          title: 'AI 產出怎麼檢查？從資料安全、結果確認到交付前的人工判斷',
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
          title: '極簡個人知識管理系統：別再讓筆記變成數位垃圾場，用 3 個步驟建立會產出的第二大腦',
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
          title: '個人品牌怎麼做才有效（2027）？從喜歡分享的事開始，找到真正的受眾',
          outcome: '先從願意長期分享的主題出發，選能穩定產出的平台累積信任。',
        },
        {
          slug: 'self-media-first-month-positioning-or-posting',
          stage: '起步取捨',
          title: '自媒體第一個月做什麼（2027）？先找到初心，再拆解第一個行動',
          outcome: '排定前 30 天的行動優先順序，不在起步階段原地空轉。',
        },
        {
          slug: 'threads-not-pro',
          stage: '建立視角',
          title: 'Threads 新手怎麼開始？先分享自己有興趣的內容，再從讀者反應找到方向',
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
          title: '數位行銷是什麼？入門先從消費者決策理解需求、通路與訊息',
          outcome: '建立消費者從產生需求到下單的完整決策地圖。',
        },
        {
          slug: 'audience-is-not-a-label',
          stage: '鎖定受眾',
          title: '目標客群 TA 怎麼找？從現有客戶、競品使用者到實際購買行為',
          outcome: '從既有市場與實際下單訊號找出受眾，並判斷先收斂還是做廣。',
        },
        {
          slug: 'marketing-diagnosis',
          stage: '拆解問題',
          title: '業績下滑怎麼分析？從流量、轉換率、客單價到回購率找出問題',
          outcome: '依序排查流量、轉換率、客單價與回購率，找到真正變化的那一段。',
        },
        {
          slug: 'marketing-metrics-2026-what-to-track',
          stage: '關鍵數字',
          title: '行銷指標有哪些（2027）？只追 5 個影響決策的數字',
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
          title: '商業思考入門：從品牌如何賣東西，學會如何行銷自己',
          outcome: '掌握檢視任何商業模式與自我經營的四個核心問題。',
        },
        {
          slug: 'mvp-validation-and-break-even-guide',
          stage: '驗證需求',
          title: 'MVP 驗證與損益兩平計算：怎麼測產品需求、付費意願與回本門檻？',
          outcome: '用低成本訊號測出真實付費意願，並算出打平門檻。',
        },
        {
          slug: 'content-to-product-knowledge-business',
          stage: '開始變現',
          title: '知識變現怎麼做（2027）？從現有專業開始，找到第一個願意付費的客戶',
          outcome: '從身邊真實需求出發，把專業轉化成可交付的服務或產品。',
        },
        {
          slug: 'one-person-company-ai-work-system',
          stage: '系統運作',
          title: '一人公司怎麼運作？從 AI 協作、工作流程到時間管理（2027）',
          outcome: '用 AI 協作與時間切塊，建立可長期維持的一人工作節奏。',
        },
      ],
    },
  ],
  'learning-thinking': [
    {
      id: 'learning-to-options',
      label: '學習與工作選擇權',
      title: '把閱讀與經驗變成帶得走的能力與選擇權',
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
          title: '工作能力如何持續提升？從實際工作、框架運用到跨領域閱讀',
          outcome: '把實際工作、框架運用與跨領域閱讀串成持續精進的能力迴路。',
        },
        {
          slug: 'judgment-in-ai-era',
          stage: '獨立判斷',
          title: 'AI 時代如何培養判斷力？多做、多看，累積自己的實務經驗',
          outcome: '在 AI 給出標準答案的時代，守住自己的判斷依據與實務經驗。',
        },
        {
          slug: 'senior-employees-ai-upskilling-strategy-not-replaced',
          stage: '職涯選擇',
          title: 'AI 會取代我的工作嗎？當 AI 能完成 70% 的工作，員工該怎麼辦？',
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
