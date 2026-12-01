import type { BlogPost } from './blog';

export interface BlogTheme {
  slug: string;
  name: string;
  shortName: string;
  readerQuestion: string;
  description: string;
  focusAreas: string[];
  indexable: boolean;
}

/**
 * 全站唯一的主要內容分類。
 * 首頁、知識地圖、文章列表與文章頁麵包屑共用這份設定。
 * 更細的內容方向以文章 tags 表示，不再另外建立多層主題頁。
 */
export const blogThemes: BlogTheme[] = [
  {
    slug: 'work-ai',
    name: '工作方法與 AI',
    shortName: '工作方法與 AI',
    readerQuestion: '如何運用工具與方法，改善日常工作？',
    description: '從 AI 工具、工作流程到知識管理，探索如何運用工具與方法，改善日常工作與學習。',
    focusAreas: ['AI 工具與實際應用', 'AI 工作流程與任務協作', 'NotebookLM 與資料整理', '個人知識管理', '工作效率與能力提升'],
    indexable: true,
  },
  {
    slug: 'marketing-brand',
    name: '行銷與個人品牌',
    shortName: '行銷與個人品牌',
    readerQuestion: '如何找到受眾、傳達價值，建立自己的市場辨識度？',
    description: '從行銷策略、內容經營到個人品牌，理解如何找到受眾、傳達價值，以及建立自己的市場辨識度。',
    focusAreas: ['行銷策略與問題診斷', '目標客群與品牌定位', '個人品牌與自媒體', '內容經營與 SEO', '社群經營與廣告投放'],
    indexable: true,
  },
  {
    slug: 'business-thinking',
    name: '商業與經營思考',
    shortName: '商業與經營思考',
    readerQuestion: '一門生意如何創造價值，又如何做出經營決策？',
    description: '從商業模式、市場變化與經營案例出發，理解一門生意如何創造價值，以及背後的決策邏輯。',
    focusAreas: ['商業模式與獲利', '市場與競爭分析', '產品與價值創造', '經營策略與商業決策'],
    indexable: true,
  },
  {
    slug: 'learning-thinking',
    name: '閱讀、學習與思考',
    shortName: '閱讀、學習與思考',
    readerQuestion: '如何理解問題、培養能力，形成自己的判斷？',
    description: '從書籍、學習方法與不同領域的知識出發，整理值得閱讀的內容，探索如何理解問題、培養能力與形成自己的判斷。',
    focusAreas: ['書籍導讀與閱讀心得', '學習方法與能力培養', '思考模型與判斷力', '溝通與表達', '職涯與個人成長'],
    indexable: true,
  },
];

/** 文章列表篩選與四大知識主題頁的網址。 */
export const themeUrl = (slug: string) => `/blog/?theme=${slug}`;
export const topicUrl = (slug: string) => `/topics/${slug}/`;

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
