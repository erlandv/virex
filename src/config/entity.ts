/**
 * Entity SEO 單一基準事實（Single Source of Truth）
 *
 * 統一全站、/about/ 作者頁、文章署名與 JSON-LD @id 節點，
 * 讓 Google 與 AI 搜尋引擎能將「比利陳（Billy Chen）｜行銷裡的路人甲」
 * 與官網、著作、各外部平台串聯成同一個可驗證的實體。
 */

import { url as siteUrl, logo as siteLogo } from './site';

export interface ExternalProfile {
  id: string;
  name: string;
  handle: string;
  href: string;
  description: string;
}

export interface PublishedBook {
  id: 'self-media' | 'marketing' | 'knowledge' | 'ai-workplace' | 'traffic';
  title: string;
  href: string;
  description: string;
  pitch: string;
}

const baseUrl = siteUrl.replace(/\/$/, '');

export const entityConfig = {
  /** 全站與外部平台一致使用的唯一基準稱呼 */
  canonicalBrand: '比利陳｜行銷裡的路人甲',
  personName: '比利陳',
  alternateNames: [
    '比利陳 Billy Chen',
    'Billy Chen',
    '行銷裡的路人甲',
    '比利陳｜行銷裡的路人甲',
    '比利陳（Billy Chen）｜行銷裡的路人甲',
  ],

  /** 全站共用的固定 JSON-LD @id 節點 */
  ids: {
    person: `${baseUrl}/#person`,
    website: `${baseUrl}/#website`,
    profilePage: `${baseUrl}/about/#profile`,
    blog: `${baseUrl}/blog/#blog`,
  },

  siteUrl: `${baseUrl}/`,
  aboutUrl: `${baseUrl}/about/`,
  imageUrl: `${baseUrl}${siteLogo}`,
  email: 'billy4select@gmail.com',

  jobTitle: '整合行銷與產品實戰工作者／專欄作者',
  shortCredentials: '10 年以上 PM、品牌與廣告投放實戰經驗・獨立出版 5 本行銷與 AI 電子書',
  bio: '十多年 PM、品牌、整合行銷與廣告投放實戰經驗，跨足傳統產業、3C、商品企劃、會員經營與內容製作，並獨立出版五本行銷與 AI 電子書。所有內容來自工作經驗、閱讀研究與親自實測。',

  knowsAbout: [
    '整合行銷',
    '行銷策略',
    '品牌定位',
    '廣告投放',
    'SEO 搜尋引擎優化',
    '商業模式與獲利',
    'AI 工作流程',
    'NotebookLM',
    '內容行銷',
    '自媒體經營',
    '一人公司與知識變現',
    '職涯轉型與職場判斷力',
    '學習方法與個人知識管理',
  ],

  /** 公開外部平台（頁面展示用，與 sameAs 保持一致） */
  externalProfiles: [
    {
      id: 'portaly',
      name: 'Portaly 作品與連結總覽',
      handle: 'portaly.cc/billyselect4',
      href: 'https://portaly.cc/billyselect4',
      description: '五本獨立出版電子書、免費資源與全平台官方入口。',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      handle: '@billyselect4',
      href: 'https://www.youtube.com/@billyselect4',
      description: 'AI、自媒體、行銷與商業相關的長篇拆解內容。',
    },
    {
      id: 'substack',
      name: 'Substack 電子報',
      handle: 'billy4select.substack.com',
      href: 'https://billy4select.substack.com/',
      description: '每週一封真人撰寫的電子報，分享工作方法、AI 實測、商業思考與閱讀觀察。',
    },
    {
      id: 'threads',
      name: 'Threads',
      handle: '@billy4select',
      href: 'https://www.threads.net/@billy4select',
      description: '日常行銷觀察、AI 實測心得與即時交流。',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@billy4select',
      href: 'https://www.instagram.com/billy4select',
      description: '圖文重點整理、思考框架與商業案例精華。',
    },
  ] satisfies ExternalProfile[],

  /** Person JSON-LD sameAs（涵蓋所有官方帳號與頻道 ID） */
  sameAs: [
    'https://portaly.cc/billyselect4',
    'https://www.youtube.com/@billyselect4',
    'https://www.youtube.com/channel/UCDC7CXKOTdac0ZzVyTSg6eQ',
    'https://billy4select.substack.com/',
    'https://substack.com/@billy4select',
    'https://www.threads.net/@billy4select',
    'https://www.instagram.com/billy4select',
  ],

  /** 獨立出版電子書（2025–2026），共五本 */
  books: [
    {
      id: 'self-media',
      title: '從零開始自媒體',
      href: 'https://portaly.cc/billyselect4/product/ioeupgO66jK7vB24yJzY',
      description:
        '以行銷理論為基礎的自媒體經營指南，從目標受眾、內容、市場測試到變現與長期系統。',
      pitch: '10 年品牌行銷人給你一套從定位、內容、找到受眾到商業變現的自媒體方法。',
    },
    {
      id: 'marketing',
      title: '寫給大家的行銷書',
      href: 'https://portaly.cc/billyselect4/product/FlzuxW1QbZpC79Op2zhE',
      description:
        '用「減法」看行銷：回到流量、轉換、客單價與回購的基本架構，先診斷問題出在哪裡。',
      pitch: '用「減法」回到流量、轉換、客單價與回購的底層架構，先看懂生意真正卡在哪一段。',
    },
    {
      id: 'knowledge',
      title: '人人都做得到的知識變現',
      href: 'https://portaly.cc/billyselect4/product/icSVZ0k6BHdItavIKf9X',
      description:
        '為素人設計的知識整理方法，把經驗與技能萃取、結構化，做成課程或電子書等小型知識產品。',
      pitch: '把你累積的工作經驗與技能萃取成結構化產品，從免費內容走向可複製的知識收入。',
    },
    {
      id: 'ai-workplace',
      title: 'AI時代職場生存法則',
      href: 'https://portaly.cc/billyselect4/product/jLrib0ZgLmXWs2WOTiy8',
      description:
        '把 AI 放進日常工作的方法：任務拆解、工具選擇、協作流程與判斷邊界，讓效率提升而不是多一份焦慮。',
      pitch: '拆解日常任務、AI 工具分工與職場判斷邊界，讓 AI 真正幫你省時間而不是多一份焦慮。',
    },
    {
      id: 'traffic',
      title: '流量騙局',
      href: 'https://portaly.cc/billyselect4/product/khu55lTbwebNRjRtUCQ3',
      description:
        '拆解流量數字的錯覺：曝光、點擊與轉換之間差在哪，哪些指標值得追，哪些只是好看。',
      pitch: '拆開曝光、點擊與轉換數字背後的假象，看懂哪些指標真的會影響獲利與廣告預算。',
    },
  ] satisfies PublishedBook[],
} as const;

const knowledgeBookSlugs = new Set([
  'content-to-product-knowledge-business',
  'one-person-company-ai-work-system',
  'mvp-validation-and-break-even-guide',
  'pricing-strategy-value-based-guide',
  'expert-secrets-book-notes',
  'almanack-of-naval-ravikant-book-notes',
]);

const trafficBookSlugs = new Set([
  'ga4-bounce-rate-key-events-guide',
  'marketing-metrics-2026-what-to-track',
  'traffic-pool-book-notes',
  'threads-no-traffic-diagnosis',
  'gsc-crawled-not-indexed-fix',
  'website-speed-seo-checks',
]);

const selfMediaBookSlugs = new Set([
  'personal-brand-trust-not-reach',
  'self-media-first-month-positioning-or-posting',
  'threads-not-pro',
  'threads-what-to-post',
  'threads-monetize',
  'substack-taiwan-newsletter-guide',
  'writing-persuasion-logic',
  'laws-of-communication-book-notes',
  'storytelling-marketing-book-notes',
  'visible-thinking-book-notes',
]);

/** 依文章分類（現行四大主題）、Slug 與標籤挑選最貼合主題的獨立出版電子書 */
export function getRecommendedBook(
  categorySlug?: string,
  postId?: string,
  tags: string[] = []
): PublishedBook {
  const byId = (id: PublishedBook['id']) =>
    entityConfig.books.find((book) => book.id === id) ?? entityConfig.books[0];

  if (postId && knowledgeBookSlugs.has(postId)) {
    return byId('knowledge');
  }

  if (postId && trafficBookSlugs.has(postId)) {
    return byId('traffic');
  }

  if (postId && selfMediaBookSlugs.has(postId)) {
    return byId('self-media');
  }

  if (tags.some((t) => /知識變現|一人公司|個人事業/.test(t))) {
    return byId('knowledge');
  }

  if (tags.some((t) => /流量診斷|流量池|ROAS|跳出率|歸因/.test(t))) {
    return byId('traffic');
  }

  switch (categorySlug) {
    case 'work-ai':
    case 'learning-thinking':
      return byId('ai-workplace');
    case 'marketing-brand':
      if (tags.some((t) => /自媒體|Threads|Substack|電子報經營|個人品牌/.test(t))) {
        return byId('self-media');
      }
      return byId('marketing');
    case 'business-thinking':
      return byId('marketing');
    default:
      return byId('ai-workplace');
  }
}
