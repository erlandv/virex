/**
 * 首頁編輯設定
 *
 * 首頁只組裝畫面，內容集中在這裡。
 * 之後改主題卡、教學卡、問題入口，不需要動 index.astro。
 */

import { topicAreas } from './topic-curation';

export interface HomeTopic {
  slug: string;
  name: string;
  question: string;
  description: string;
  href: string;
}

export interface HomeSeriesChapter {
  label: string;
  href: string;
}

export interface HomeSeries {
  name: string;
  theme: string;
  description: string;
  href: string;
  chapters: HomeSeriesChapter[];
}

export interface HomeQuestion {
  label: string;
  question: string;
  description: string;
  href: string;
}

/**
 * 首頁「從你感興趣的事情開始」四個探索入口
 * 每個入口直接連到一篇真正的文章（articleId），不再連到主題頁，
 * 避免讀者點進去後面對一整頁文章清單而迷路。
 */
export interface HomeExploreEntry {
  label: string;
  question: string;
  description: string;
  /** 對應 src/content/blog 的文章 id（檔名，不含 .md） */
  articleId: string;
}

/** 首頁的領域卡，直接由 topic-curation.ts 的 topicAreas 產生，不用維護第二份 */
export const homeTopics: HomeTopic[] = topicAreas.map((area) => ({
  slug: area.slug,
  name: area.name,
  question: area.question,
  description: area.summary,
  href: `/topics/${area.slug}/`,
}));

export const homeSeries: HomeSeries[] = [
  {
    name: '打造 AI 工作團隊',
    theme: 'AI 工作流程與工具',
    description:
      '從單一 AI 工具到可以分工、交接與重複執行的工作流程。',
    href: '/topics/ai-workflow/',
    chapters: [
      { label: '先找出值得交給 AI 的事', href: '/blog/ai-work-team-lesson-01/' },
      { label: '建立角色、職責與工作說明書', href: '/blog/ai-work-team-lesson-03/' },
      { label: '讓不同 AI 員工一起工作', href: '/blog/ai-work-team-lesson-05/' },
    ],
  },
  {
    name: '行銷從診斷開始',
    theme: '行銷策略與診斷',
    description:
      '不只是賣東西才需要行銷。從需求、通路與訊息三個角切入，看懂為什麼好內容沒人買單、問題卡在哪一段。',
    href: '/topics/marketing/',
    chapters: [
      { label: '先搞懂需求、通路、訊息', href: '/blog/digital-marketing-basics/' },
      { label: '沒人看、沒轉換先查哪一段', href: '/blog/marketing-diagnosis/' },
      { label: '學會看懂關鍵數據指標', href: '/blog/marketing-calculator/' },
    ],
  },
  {
    name: 'SEO 從零開始',
    theme: '內容與 SEO',
    description:
      '從搜尋機制、意圖、關鍵字、文章結構、內鏈到技術檢查，七章走完一輪可以自己執行的 SEO。',
    href: '/topics/marketing/seo-from-zero/',
    chapters: [
      { label: '先搞懂搜尋怎麼運作', href: '/blog/seo-how-seo-works/' },
      { label: '判斷搜尋意圖', href: '/blog/search-intent-guide/' },
      { label: '把文章串成集群', href: '/blog/seo-internal-links/' },
    ],
  },
  {
    name: 'Threads 經營教學',
    theme: '自媒體與個人事業',
    description:
      '從帳號定位、內容規劃到互動與經營，建立一套做得到的內容節奏。',
    href: '/topics/personal-business/threads-growth/',
    chapters: [
      { label: '先調整起步心態，不急著完美', href: '/topics/personal-business/threads-growth/' },
      { label: '用人設與定位找到你的說法', href: '/blog/threads-not-pro/' },
      { label: '從信任累積到自然變現', href: '/blog/threads-monetize/' },
    ],
  },
];

/** 首頁「在工作之餘開始輸出，你現在卡在哪一關？」四個切入點 */
export const homeExploreEntries: HomeExploreEntry[] = [
  {
    label: '心態與輸出',
    question: '寫了卻沒人看，不知道怎麼建立信任',
    description:
      '問題多半不在文筆，而是少了受眾視角與表達結構。先搞懂怎麼讓對的人理解並記住你。',
    articleId: 'personal-brand-trust-not-reach',
  },
  {
    label: '閱讀與整理',
    question: '看了很多書，卻不知道怎麼變成自己的資產',
    description:
      '讀完就忘是常態。用最小可行的知識管理系統，把零散閱讀轉化為離開公司也帶得走的底氣。',
    articleId: 'personal-knowledge-system-minimal',
  },
  {
    label: '槓桿與視野',
    question: '不想只靠工時換錢，想替人生打開新視野',
    description:
      '透過閱讀與輸出累積專屬知識，讓工作之外多出新的探索方向、樂趣與長期選擇權。',
    articleId: 'almanack-of-naval-ravikant-book-notes',
  },
  {
    label: 'AI 協作',
    question: '下班時間有限，光整理資料就耗盡力氣',
    description:
      '兼顧正職與個人輸出不能靠硬撐。把資料消化與重複整理交給 AI，把時間留給思考。',
    articleId: 'notebooklm-complete-guide-2026',
  },
];

/** 舊版 homeQuestions 保留相容 */
export const homeQuestions: HomeQuestion[] = [
  {
    label: '職涯',
    question: '離開公司後，你還帶得走什麼？',
    description: '頭銜與預算多半留在公司；方法、信任與判斷，才是你能帶走的資產。',
    href: '/blog/career-strategy-after-35/',
  },
  {
    label: '知識變現',
    question: '專業要怎麼變成有人願意付費的 offer？',
    description: '從能力盤點到第一個付費方案，把累積的經驗整理成市場聽得懂的價值。',
    href: '/blog/content-to-product-knowledge-business/',
  },
  {
    label: '個人品牌',
    question: '個人品牌怎麼做，才不是一直發文？',
    description: '重點不是曝光量，而是讓對的人理解你、信任你、在需要時想起你。',
    href: '/blog/personal-brand-trust-not-reach/',
  },
];

/** 首頁「近期值得探索」精選文章 ID */
export const homeFeaturedExplore = [
  'ai-output-quality-check',
  'notebooklm-complete-guide-2026',
  'why-business-exists-nine-questions',
  'mid-career-portable-assets',
];

/** 首頁「一些值得思考的事」觀點文章 ID（避免與上方 01 入口卡片重複） */
export const homeThinkingPosts = [
  'judgment-in-ai-era',
  'ai-era-capability-map',
  'mid-career-portable-assets',
  'career-strategy-after-35',
];

/**
 * 首頁「最新文章」過濾規則：
 * 排除純廣告投放操作與網站技術除錯文章（這類文章仍保留在 /blog/ 與站內搜尋），
 * 讓首頁維持聚焦在個人成長、書籍導讀、自媒體心態與 AI 工作法。
 */
export const homeLatestExcludedCategories = new Set<string>(['廣告與投放']);

export const homeLatestExcludedSlugs = new Set<string>([
  'ga4-bounce-rate-key-events-guide',
  'gsc-crawled-not-indexed-fix',
  'website-speed-seo-checks',
  'domain-authority-guide',
  'free-seo-tools',
  'marketing-calculator',
]);

export const homepageConfig = {
  latestCount: 4,
  latestTitle: '最新文章',
  feedbackCount: 4,
  featuredExploreCount: 4,
  thinkingCount: 4,
};
