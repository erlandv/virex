/**
 * 首頁資料設定
 * 定位：陪在職者用行銷思維、內容 SEO 與 AI 工作流，
 * 在正職之外慢慢長出判斷力、作品與選擇權的「第三選擇」。
 *
 * 首頁（src/pages/index.astro）與 src/components/home/* 都從這裡取資料，
 * 新增或改名欄位時請同步檢查這些元件。
 */

export interface HomeTopic {
  slug: string;
  name: string;
  question: string;
  description: string;
  href: string;
  articleCount: number;
}

export interface HomeExploreEntry {
  label: string;
  question: string;
  description: string;
  /** 對應 src/content/blog 的文章 id；找不到會在建置階段報錯 */
  articleId: string;
}

export interface HomeQuestion {
  label: string;
  question: string;
  description: string;
  href: string;
}

export interface HomeSeries {
  theme: string;
  name: string;
  description: string;
  href: string;
}

export interface HomeAbout {
  title: string;
  paragraphs: string[];
}

export const homepageConfig = {
  latestTitle: '最新文章',
  latestCount: 5,
  thinkingCount: 4,
  feedbackCount: 6,
};

export const homeHero = {
  title: '不辭職，也能長出\n自己的第三選擇。',
  subtitle:
    '在加班等考績與衝動辭職創業之間，其實還有一條路。我陪在職者用行銷思維、內容 SEO 與 AI 工作流，在正職之外慢慢長出判斷力、作品與選擇權。',
  primaryCTA: {
    label: '從這裡開始',
    href: '/start-here/',
  },
  secondaryCTA: {
    label: '探索知識地圖',
    href: '/topics/',
  },
};

export const homeExploreEntries: HomeExploreEntry[] = [
  {
    label: '職涯選擇',
    question: '35 歲之後，不想只靠正職，該怎麼布局？',
    description: '先盤點手上的籌碼與機會成本，再決定哪些事值得在下班後慢慢累積。',
    articleId: 'career-strategy-after-35',
  },
  {
    label: '行銷判斷',
    question: '業績掉了，先查哪一段？',
    description: '用漏斗拆解需求、通路與訊息，先看清問題卡在哪，再決定要不要加預算。',
    articleId: 'marketing-diagnosis',
  },
  {
    label: '內容 SEO',
    question: '寫了文章卻沒流量，是哪裡出問題？',
    description: '從搜尋意圖出發，把下班寫出來的內容變成能被找到、能長期累積的資產。',
    articleId: 'search-intent-guide',
  },
  {
    label: 'AI 工作流',
    question: 'AI 產出的東西，怎麼檢查才敢交出去？',
    description: '把重複整理交給 AI，把判斷與品質把關留給自己，省時間又不製造返工。',
    articleId: 'ai-output-quality-check',
  },
];

/** 「一些值得思考的事」區塊：依序顯示的文章 id */
export const homeThinkingPosts: string[] = [
  'judgment-in-ai-era',
  'personal-brand-trust-not-reach',
  'senior-employees-ai-upskilling-strategy-not-replaced',
  'content-to-product-knowledge-business',
];

/** 最新文章區要排除的分類與文章，避免讀書筆記擠掉主軸內容 */
export const homeLatestExcludedCategories: Set<string> = new Set(['書籍導讀']);
export const homeLatestExcludedSlugs: Set<string> = new Set();

export const homeSeries: HomeSeries[] = [
  {
    theme: '系統入門',
    name: '打造 AI 工作團隊',
    description:
      '從盤點可標準化任務、設定角色邊界到人工品質把關，讓 AI 幫你省下整理時間，而不是製造更多返工。',
    href: '/topics/ai-workflow/',
  },
  {
    theme: '實戰診斷',
    name: '行銷從診斷開始',
    description:
      '先找漏水點，再決定怎麼修與要不要加預算。用需求、通路與訊息三個角度，在做決策前先看清問題。',
    href: '/topics/marketing-diagnosis/',
  },
  {
    theme: '長青流量',
    name: 'SEO 從零開始',
    description:
      '從搜尋意圖、文章結構到收錄排查，讓下班寫出來的文章不只發過就算，而是慢慢累積成長青流量。',
    href: '/topics/seo-from-zero/',
  },
  {
    theme: '自媒體起號',
    name: 'Threads 經營教學',
    description:
      '不用硬裝專家，從真實觀察、選題切角與互動節奏出發，在工作之餘穩穩把帳號與信任養起來。',
    href: '/topics/threads-growth/',
  },
];

export const homeAbout: HomeAbout = {
  title: '關於比利陳',
  paragraphs: [
    '我是比利陳，過去十年做過 PM、品牌與整合行銷。看過太多花俏口號之後，我更相信踏實拆解問題、看清取捨代價，再用可持續的節奏累積能力。',
    '這個網站不是要鼓吹大家衝動辭職，而是陪在職者走一條「第三選擇」：保有正職的穩定，同時用行銷思維、內容 SEO 與 AI 工作流，慢慢長出屬於自己的判斷力、作品與選擇權。',
    '網站文章與電子報皆由我真人思考與撰寫，希望能陪你一起建立更系統化的成長節奏。',
  ],
};
