---
/**
 * 首頁資料設定
 */

import { topics, articleOutcomes } from './topic-curation';

export interface HomeTopic {
  slug: string;
  title: string;
  description: string;
  href: string;
  articleCount: number;
}

export interface FeaturedPostItem {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime?: string;
  outcome?: string;
}

export interface HomeSeriesItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  lessonCount: string;
  badge?: string;
}

export interface ReaderFeedbackItem {
  quote: string;
  author: string;
  role: string;
  context?: string;
}

export const homeHero = {
  eyebrow: 'THIRD CHOICE FOR WORKING PROFESSIONALS',
  title: '不辭職也能長出選擇權的第三條路',
  subtitle:
    '我是比利陳（行銷裡的路人甲）。用十年整合行銷、內容 SEO 與 AI 工作流實戰，陪在職者在正職之外累積判斷力與可攜帶資產。',
  primaryCta: {
    label: '從這裡開始（第三選擇地圖）',
    href: '/start-here/',
  },
  secondaryCta: {
    label: '瀏覽主題書櫃',
    href: '/topics/',
  },
  highlights: [
    '不盲目辭職賭身家，也不只靠加班等考績',
    '把日常工作與閱讀沉澱成看得見的資產',
    '用 AI 處理重複整理，把判斷與取捨留給自己',
  ],
};

export const homeTopics: HomeTopic[] = topics.slice(0, 6).map((topic) => ({
  slug: topic.slug,
  title: topic.name,
  description: topic.intro,
  href: `/topics/${topic.slug}/`,
  articleCount: topic.articleIds.length,
}));

export const homeSeries: HomeSeriesItem[] = [
  {
    id: 'ai-work-team',
    title: '打造 AI 工作團隊',
    subtitle: '6 堂課建立可交接的 AI 協作流程',
    description:
      '從盤點可標準化任務、設定角色邊界到人工品質把關，讓 AI 幫你省下整理時間而不是製造更多返工。',
    href: '/topics/ai-workflow/',
    lessonCount: '6 篇核心指南',
    badge: '系統入門',
  },
  {
    id: 'marketing-diagnosis',
    title: '行銷從診斷開始',
    subtitle: '先找漏水點，再決定怎麼修與要不要加預算',
    description:
      '從需求、通路與訊息三個角，搭配漏水排查與指標邏輯，幫你在做決策前先看清問題卡在哪一段。',
    href: '/topics/marketing/',
    lessonCount: '行銷策略與診斷',
    badge: '實戰診斷',
  },
  {
    id: 'seo-from-zero',
    title: 'SEO 從零開始',
    subtitle: '從搜尋意圖、結構到收錄排查的 7 章路徑',
    description:
      '讓下班寫出來的文章不只發過就算，而是能被搜尋到、讀得下去並慢慢累積長青流量。',
    href: '/topics/seo-from-zero/',
    lessonCount: '7 篇完整章節',
    badge: '長青流量',
  },
  {
    id: 'threads-growth',
    title: 'Threads 經營教學',
    subtitle: '從零建立對話感與可持續的輸出節奏',
    description:
      '不用硬裝專家，從真實觀察、選題切角與互動節奏出發，在工作之餘穩穩把帳號與信任養起來。',
    href: '/topics/threads-growth/',
    lessonCount: '10 篇實戰指南',
    badge: '自媒體起號',
  },
];

export const featuredPostSlugs: string[] = [
  'career-strategy-after-35',
  'personal-brand-trust-not-reach',
  'search-intent-guide',
  'ai-output-quality-check',
  'content-to-product-knowledge-business',
  'personal-knowledge-system-minimal',
];

export function getPostOutcome(slug: string): string | undefined {
  return articleOutcomes[slug];
}

export const readerFeedbacks: ReaderFeedbackItem[] = [
  {
    quote:
      '以前總覺得不離職就沒辦法做出什麼成績，看完這裡的拆解才發現，先把工作與閱讀的經驗整理成可複用的方法，心態穩很多。',
    author: '林先生',
    role: '品牌企劃主管',
    context: '在職累積資產與職涯盤點',
  },
  {
    quote:
      '原本寫了一堆文章卻沒什麼搜尋流量，照著搜尋意圖與內鏈、收錄排查調整後，終於知道文章卡在哪裡。',
    author: '陳小姐',
    role: '內容行銷專員',
    context: 'SEO 結構與收錄排查',
  },
  {
    quote:
      '下班時間不多，用這裡的 AI 工作流把資料整理和初稿順過一遍，再改回自己的語氣，一週能穩穩發稿又不會累垮。',
    author: '張先生',
    role: '產品經理',
    context: 'AI 協作與下班輸出節奏',
  },
];

export const homeAbout = {
  eyebrow: 'ABOUT THE AUTHOR',
  title: '我是比利陳，也是行銷裡的路人甲',
  paragraphs: [
    '過去十年，我在傳統產業、科技公司與新創團隊做過產品、品牌與整合行銷。看過太多花俏口號之後，我更相信踏實拆解問題、看清取捨代價，以及用可持續的節奏累積能力。',
    '這個網站不是要鼓吹大家衝動辭職，而是想陪在職者走一條「第三選擇」：在保有穩定與學習空間的同時，慢慢長出屬於自己的判斷力、作品與選擇權。',
  ],
  cta: {
    label: '認識比利陳與網站脈絡',
    href: '/about/',
  },
};
