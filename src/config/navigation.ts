import type { Navigation } from '../lib/types';

export const navigation: Navigation = {
  header: {
    main: [
      { label: '這裡開始', href: '/start-here/' },
      {
        label: '知識地圖',
        href: '/topics/',
        children: [
          {
            label: '工作方法與 AI',
            href: '/topics/work-ai/',
            description: 'AI 工具應用、AI 工作流程、提示詞與模板、AI 學習與知識管理',
          },
          {
            label: '個人品牌與內容經營',
            href: '/topics/marketing-brand/',
            description: 'SEO 與網站經營、社群與內容經營、個人品牌與定位、行銷與成效分析',
          },
          {
            label: '商業思考與自我經營',
            href: '/topics/business-thinking/',
            description: '商業模式、產品與定價、創業與個人事業、營收與經營分析',
          },
          {
            label: '學習、職涯與個人成長',
            href: '/topics/learning-thinking/',
            description: '學習方法與思考、工作能力與職涯、書籍導讀與個人成長',
          },
        ],
      },
      { label: '全部文章', href: '/blog/' },
      { label: '免費資源', href: '/resources/' },
      { label: '關於我', href: '/about/' },
    ],
    cta: [
      { label: '訂閱電子報', href: 'https://billy4select.substack.com/', variant: 'primary' },
    ],
  },
  footer: {
    product: [
      { label: '這裡開始', href: '/start-here/' },
      { label: '知識地圖', href: '/topics/' },
      { label: '全部文章', href: '/blog/' },
      { label: '免費資源', href: '/resources/' },
      { label: '關於我', href: '/about/' },
      { label: '讀者回饋', href: '/testimonials/' },
    ],
    solutions: [
      { label: '《AI時代職場生存法則》', href: 'https://portaly.cc/billyselect4/product/jLrib0ZgLmXWs2WOTiy8' },
      { label: '《從零開始自媒體》', href: 'https://portaly.cc/billyselect4/product/ioeupgO66jK7vB24yJzY' },
      { label: '《寫給大家的行銷書》', href: 'https://portaly.cc/billyselect4/product/FlzuxW1QbZpC79Op2zhE' },
      { label: '《流量騙局》', href: 'https://portaly.cc/billyselect4/product/khu55lTbwebNRjRtUCQ3' },
      { label: '《人人都做得到的知識變現》', href: 'https://portaly.cc/billyselect4/product/icSVZ0k6BHdItavIKf9X' },
      { label: '完整著作介紹', href: '/about/#books' },
    ],
    resources: [
      { label: 'Substack 電子報', href: 'https://billy4select.substack.com/' },
      { label: 'RSS 訂閱', href: '/rss.xml' },
      { label: '常見問題', href: '/faq/' },
      { label: '聯絡我', href: '/contact/' },
    ],
    company: [
      { label: 'Threads', href: 'https://www.threads.net/@billy4select' },
      { label: 'Instagram', href: 'https://www.instagram.com/billy4select' },
      { label: 'YouTube', href: 'https://www.youtube.com/@billyselect4' },
      { label: 'Portaly 作品頁', href: 'https://portaly.cc/billyselect4' },
      { label: '全部官方平台', href: '/about/#platforms' },
    ],
    legal: [
      { label: '隱私權政策', href: '/privacy/' },
      { label: '免責聲明', href: '/disclaimer/' },
      { label: '網站地圖', href: '/site-map/' },
    ],
  },
};
