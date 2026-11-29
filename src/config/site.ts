/**
 * Site Configuration
 *
 * @description
 * Core site metadata and branding settings.
 */

import type { SocialLinks, LegalConfig } from '../lib/types';

/** 網站名稱：顯示在標題、頁尾和 SEO 標籤中 */
export const name = '比利陳 | 行銷裡的路人甲';

/** 網站描述：SEO 用，出現在搜尋結果 */
export const description =
  '陪你在工作之餘透過閱讀整理與個人輸出，用行銷視角與 AI 協作累積長期資產。分享經過實戰消化後的思考框架、AI 工作流、行銷策略與深度書單拆解。';

/** 正式網址 */
export const url = 'https://www.billy4select.com';

/** 作者名稱 */
export const author = '比利陳 Billy Chen';

/** 文章作者盒用的短自介 */
export const authorBio =
  '十多年 PM、品牌、整合行銷與廣告投放實戰經驗，做過商品企劃、會員經營與內容製作，並獨立出版五本電子書。內容來自工作經驗、閱讀研究與親自實測。';

/** Logo 路徑：已換成你的個人頭像 */
export const logo = '/avatar.webp';

/** Open Graph 預覽圖路徑 (建議之後也把這張圖換成你的頭像或品牌圖) */
export const ogImage = '/og-default.png';

/** 社群連結 */
export const social: SocialLinks = {
  youtube: 'https://www.youtube.com/@billyselect4',
  instagram: 'https://www.instagram.com/billy4select',
  x: 'https://www.threads.net/@billy4select', 
  github: '',
  discord: '',
};

/** 法律資訊與更新日期 */
export const legal: LegalConfig = {
  privacyEmail: 'billy4select@gmail.com',
  legalEmail: 'billy4select@gmail.com',
  lastUpdated: '2026-11-25',
};