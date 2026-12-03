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
            description: 'AI 入門、工作團隊、品質檢查、工作流與知識管理',
          },
          {
            label: '個人品牌與內容經營',
            href: '/topics/marketing-brand/',
            description: '個人品牌、自媒體、Threads、Substack、寫作與 SEO',
          },
          {
            label: '商業思考與自我經營',
            href: '/topics/business-thinking/',
            description: '商業模式、定價、MVP、一人公司與知識變現',
          },
          {
            label: '學習、職涯與個人成長',
            href: '/topics/learning-thinking/',
            description: '閱讀、自學、判斷力、溝通與 AI 時代職涯選擇權',
          },
        ],
      },
      { label: '文章', href: '/blog/' },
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
      { label: '文章', href: '/blog/' },
      { label: '免費資源', href: '/resources/' },
      { label: '網站地圖', href: '/site-map/' },
      { label: '關於我', href: '/about/' },
      { label: '讀者回饋', href: '/testimonials/' },
    ],
    solutions: [
      { label: '《AI時代職場生存法則》', href: 'https://portaly.cc/billyselect4/product/jLrib0ZgLmXWs2WOTiy8' },
      { label: '《從零開始自媒體》', href: 'https://portaly.cc/billyselect4/product/ioeupgO66jK7vB24yJzY' },
      { label: '《寫給大家的行銷書》', href: 'https://portaly.cc/billyselect4/product/FlzuxW1QbZpC79Op2zhE' },
      { label: '《流量騙局》', href: 'https://portaly.cc/billyselect4/product/khu55lTbwebNRjRtUCQ3' },
      { label: '《人人都做得到的知識變現》', href: 'https://portaly.cc/billyselect4/product/icSVZ0k6BHdItavIKf9X' },
    ],
    resources: [
      { label: '訂閱電子報', href: 'https://billy4select.substack.com/' },
      { label: 'NARRATIVE ENGINE', href: '/narrative-engine/' },
    ],
    company: [
      { label: 'YouTube', href: 'https://www.youtube.com/@billyselect4' },
      { label: 'Instagram', href: 'https://www.instagram.com/billy4select' },
      { label: 'Threads', href: 'https://www.threads.net/@billy4select' },
    ],
    legal: [
      { label: '隱私權政策', href: '/privacy/' },
      { label: '免責聲明', href: '/disclaimer/' },
      { label: '網站地圖', href: '/site-map/' },
    ],
  },
};
