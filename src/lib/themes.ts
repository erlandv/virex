import type { BlogPost } from './blog';

export interface ThemeSubtopic {
  slug: string;
  name: string;
  keywords: string[];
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
      title: '上班族 AI 入門：4 步驟把 AI 用進日常工作',
      summary: '從選任務到檢查產出，先建立一套可以重複使用的做法。',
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
      title: '行銷與個人品牌新手入門：3 個階段與閱讀順序',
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
      title: '商業思考入門：用 4 個問題看懂一門生意',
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
      title: '讀書記不住？用 4 步驟把閱讀變成自己的能力',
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

/** 文章列表篩選、四大知識主題頁與子題篩選網址。 */
export const themeUrl = (slug: string) => `/blog/?theme=${slug}`;
export const topicUrl = (slug: string) => `/topics/${slug}/`;
export const subtopicUrl = (themeSlug: string, subtopicSlug: string) =>
  `/topics/${themeSlug}/?sub=${subtopicSlug}`;

export function getThemeBySlug(slug: string): BlogTheme | undefined {
  return blogThemes.find((theme) => theme.slug === slug);
}

export function getThemeByName(name: string | undefined): BlogTheme {
  return blogThemes.find((theme) => theme.name === name) ?? blogThemes[0];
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
