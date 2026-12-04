import { blogThemes, topicUrl } from './themes';

export interface HomeTopic {
  slug: string;
  name: string;
  description: string;
  readerQuestion: string;
  href: string;
  articleCount: number;
  focusAreas: string[];
  startGuide?: { href: string; title: string };
}

// 以下型別保留給目前尚未移除的舊首頁元件，避免未使用元件的型別引用失效。
export interface HomeExploreEntry {
  label: string;
  question: string;
  description: string;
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
  latestCount: 6,
  thinkingCount: 3,
  feedbackCount: 3,
};

/** 首頁「精選文章」長期精選（不隨新文章自動替換，並避免與知識地圖入門起點重複） */
export const homeThinkingPosts = [
  'judgment-in-ai-era',
  'why-business-exists-nine-questions',
  'career-opportunity-cost-decision',
];

/** 避免精選文章同時出現在最新文章區 */
export const homeLatestExcludedSlugs = new Set(homeThinkingPosts);

/** 首頁主題資料由 blogThemes 延伸，分類名稱與知識地圖共用 */
export const getHomeTopics = (counts: { theme: (typeof blogThemes)[number]; count: number }[]): HomeTopic[] =>
  counts.map(({ theme, count }) => ({
    slug: theme.slug,
    name: theme.name,
    description: theme.description,
    readerQuestion: theme.readerQuestion,
    href: topicUrl(theme.slug),
    articleCount: count,
    focusAreas: theme.focusAreas,
    startGuide: theme.startGuide
      ? { href: `/blog/${theme.startGuide.slug}/`, title: theme.startGuide.title }
      : undefined,
  }));
