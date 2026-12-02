/**
 * 網站四大核心主題與「文章矩陣」推薦配置（單一真實來源）
 *
 * 維護規則：
 * - 所有主題色、首頁精選與文章頁「延伸閱讀／下一步」皆從此檔或 themes.ts 讀取，嚴禁在各頁面散落硬編碼色票。
 * - 新增文章時，只需在 `articleOutcomes` 補上一句「讀完這篇能帶走什麼具體成果」，並確認文章 frontmatter 已填寫 `pillar` 與 `matrixRole`。
 */

import { getThemeByName, type ThemeMeta } from './themes';

export type PillarId =
  | 'positioning'
  | 'ai-workflow'
  | 'threads'
  | 'seo'
  | 'monetization';

export type MatrixRole = 'hub' | 'diagnosis' | 'howto' | 'tool';

export interface TopicCardMeta {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  /** Tailwind 漸層與邊框強調色（與 themes.ts 主題色系呼應） */
  accentClass: string;
  badgeClass: string;
  /** 該主題代表性核心文章 slug（用於知識地圖快速起點） */
  featuredSlugs: string[];
}

export interface PillarMeta {
  id: PillarId;
  label: string;
  shortLabel: string;
  description: string;
  /** 該 Pillar 預設的 Hub 總覽文章 slug */
  hubSlug: string;
  /** 對應的主題分類頁路徑 */
  topicHref: string;
}

/**
 * 首頁「知識地圖 / 四大核心主題」卡片設定（與 themes.ts 四大主題一一對應）
 */
export const TOPIC_CARDS: TopicCardMeta[] = [
  {
    slug: 'work-ai',
    title: '工作方法與 AI',
    shortTitle: '工作與 AI',
    tagline: '把 AI 變成穩定工作夥伴，而不是只會陪聊的玩具',
    description:
      '涵蓋 AI 工作流起手式、角色分工與提示詞設計、NotebookLM 知識整理、簡報與內容產出實戰，以及 AI 產出品質與資安把關。',
    accentClass: 'border-sky-500/30 hover:border-sky-400/60',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    featuredSlugs: [
      'ai-work-start-guide',
      'ai-work-team-lesson-01',
      'notebooklm-complete-guide-2026',
      'ai-output-quality-check',
    ],
  },
  {
    slug: 'marketing-brand',
    title: '行銷與個人品牌',
    shortTitle: '行銷與品牌',
    tagline: '先看懂需求與漏斗，再談流量放大與自然變現',
    description:
      '涵蓋數位行銷基礎、受眾與定位、Threads 實戰與不靠專家頭銜起號、SEO 搜尋意圖與站內結構、廣告成效診斷與 GA4 關鍵指標。',
    accentClass: 'border-amber-500/30 hover:border-amber-400/60',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    featuredSlugs: [
      'marketing-personal-brand-start-guide',
      'threads-not-pro',
      'seo-self-study-guide',
      'marketing-diagnosis',
    ],
  },
  {
    slug: 'business-thinking',
    title: '商業與經營思考',
    shortTitle: '商業經營',
    tagline: '用第一性原理拆解生意本質、定價與資源配置',
    description:
      '從商學院沒教的實戰視角切入，拆解商業模式、公開資訊策略解讀、免費模式與定價邏輯、營收預估方法與知識產品化。',
    accentClass: 'border-emerald-500/30 hover:border-emerald-400/60',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    featuredSlugs: [
      'business-thinking-start-guide',
      'why-business-exists-nine-questions',
      'analyze-company-strategy-public-info',
      'content-to-product-knowledge-business',
    ],
  },
  {
    slug: 'learning-thinking',
    title: '閱讀、學習與思考',
    shortTitle: '學習思考',
    tagline: '建立可攜帶的思考與決策系統，不被資訊雜訊淹沒',
    description:
      '涵蓋自學路線與刻意練習、最小個人知識管理、商業與心理經典拆解，以及 AI 時代的判斷力、溝通邏輯與 35 歲後職涯策略。',
    accentClass: 'border-violet-500/30 hover:border-violet-400/60',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    featuredSlugs: [
      'learning-thinking-start-guide',
      'personal-knowledge-system-minimal',
      'judgment-in-ai-era',
      'career-strategy-after-35',
    ],
  },
];

/**
 * 依據文章分類或 slug 取得所屬的主題群組資訊（供文章頁顯示所屬主題與導流）
 */
export function getArticleTopicCluster(category?: string, slug?: string): ThemeMeta {
  const byCategory = getThemeByName(category);
  if (byCategory) return byCategory;

  const s = (slug || '').toLowerCase();
  if (
    s.startsWith('ai-') ||
    s.includes('notebooklm') ||
    s.includes('claude') ||
    s.includes('chatgpt') ||
    s.includes('judgment-in-ai-era') ||
    s.includes('one-person-company-ai-work-system')
  ) {
    return getThemeByName('工作方法與 AI')!;
  }

  if (
    s.startsWith('business-') ||
    s.includes('why-business-exists') ||
    s.includes('business-school') ||
    s.includes('company-strategy') ||
    s.includes('zero-price') ||
    s.includes('sales-forecast') ||
    s.includes('knowledge-business') ||
    s.includes('pricing-strategy') ||
    s.includes('mvp-validation')
  ) {
    return getThemeByName('商業與經營思考')!;
  }

  if (
    s.includes('learning') ||
    s.includes('knowledge-system') ||
    s.includes('self-study') ||
    s.includes('deliberate-practice') ||
    s.includes('career-') ||
    s.includes('book-notes')
  ) {
    return getThemeByName('閱讀、學習與思考')!;
  }

  return getThemeByName('行銷與個人品牌')!;
}

/**
 * 五大內容支柱（Pillar）設定：用於文章矩陣推薦與跨領域串聯
 */
export const PILLARS: Record<PillarId, PillarMeta> = {
  positioning: {
    id: 'positioning',
    label: '定位與商業切角',
    shortLabel: '定位切角',
    description: '先想清楚為誰解決什麼問題、憑什麼被選擇，再決定內容與產品怎麼做。',
    hubSlug: 'business-thinking-start-guide',
    topicHref: '/topics/business-thinking/',
  },
  'ai-workflow': {
    id: 'ai-workflow',
    label: 'AI 工作流與系統',
    shortLabel: 'AI 工作流',
    description: '用可重複的角色設定、提示詞與檢查清單，把 AI 放進日常工作流。',
    hubSlug: 'ai-work-start-guide',
    topicHref: '/topics/work-ai/',
  },
  threads: {
    id: 'threads',
    label: 'Threads 與社群內容',
    shortLabel: 'Threads 內容',
    description: '從真實經驗與切角出發，建立穩定發文節奏、互動對話與自然導流。',
    hubSlug: 'threads-not-pro',
    topicHref: '/topics/marketing-brand/',
  },
  seo: {
    id: 'seo',
    label: 'SEO 與搜尋資產',
    shortLabel: 'SEO 資產',
    description: '對齊搜尋意圖與頁面結構，讓高品質內容在搜尋引擎累積長期複利。',
    hubSlug: 'seo-self-study-guide',
    topicHref: '/topics/marketing-brand/',
  },
  monetization: {
    id: 'monetization',
    label: '漏斗轉換與知識變現',
    shortLabel: '轉換變現',
    description: '從需求診斷、關鍵指標到知識產品設計，把注意力轉化為實質信任與營收。',
    hubSlug: 'marketing-personal-brand-start-guide',
    topicHref: '/topics/marketing-brand/',
  },
};

export const MATRIX_ROLE_LABELS: Record<MatrixRole, string> = {
  hub: '總覽指南',
  diagnosis: '問題診斷',
  howto: '實戰步驟',
  tool: '範本與工具',
};

/**
 * 每篇文章的「一句話成果摘要」：用於文章頁延伸閱讀與下一步卡片，讓讀者一眼知道點進去能獲得什麼
 */
export const ARTICLE_OUTCOMES: Record<string, string> = {
  'ai-work-start-guide': '掌握把 AI 導入日常工作的完整起手式與 4 階段學習地圖',
  'ai-work-team-lesson-01': '學會盤點最適合交給 AI 的日常任務，避免一開始就用錯場景',
  'ai-work-team-lesson-02': '建立可重複使用的 AI 角色設定與任務說明書，讓產出更穩定',
  'ai-work-team-lesson-03': '用實戰工作流把零散指令串成每天都能跑的自動化流程',
  'ai-work-team-lesson-04': '掌握用 AI 整理資料、做研究與摘要的提問與交叉驗證技巧',
  'ai-work-team-lesson-05': '把 AI 融入寫作、企劃與簡報草稿產出，保留個人觀點不變味',
  'ai-work-team-lesson-06': '建立 AI 產出驗收、資安底線與持續迭代的團隊協作習慣',
  'ai-work-team-resources-glossary': '快速查懂 AI 工作流常見專有名詞，不再被技術黑話嚇住',
  'ai-work-team-resources-prompts': '直接套用經過實測的提示詞範本，減少從零下指令的摸索時間',
  'ai-work-team-resources-templates': '拿現成 AI 工作說明書與檢核表模板，快速建立自己的工作流',
  'ai-work-team-workflows-content-creation': '看懂從選題、蒐集、起草到潤稿的 AI 內容創作協作流程',
  'ai-work-team-workflows-customer-reply': '建立兼顧效率與溫度的 AI 客服與常見問題回覆工作流',
  'ai-work-team-workflows-market-research': '用 AI 加速競品與市場資料蒐集、分類與重點摘要',
  'ai-work-team-workflows-meeting-notes': '把冗長會議逐字稿快速轉成決策重點、待辦事項與行動負責人',
  'ai-output-quality-check': '建立 AI 產出品質與資安檢查清單，降低幻覺、錯誤與外洩風險',
  'ai-batch-review-analysis': '學會用 AI 批次檢視與歸納大量回饋、留言或資料的實用方法',
  'ai-copywriting-mistakes': '避開 AI 寫作最常見的腔調與空泛句型，讓文字更有真人感',
  'ai-knowledge-capture-meetings-projects': '把會議與專案過程中的零散討論，沉澱成可複用的知識庫',
  'claude-vs-chatgpt-proposal': '比較不同 AI 模型在提案、結構發想與長文協作上的實戰差異',
  'claude-objection-simulation': '用 AI 模擬客戶反對意見與提問，提前演練簡報與銷售話術',
  'google-ai-pro-vs-free-limits-family-sharing': '搞懂免費與付費方案額度差異與共用規則，把預算花在刀口上',
  'how-ai-changes-cost-and-competition': '從成本結構與競爭門檻視角，看懂 AI 正在改變哪些工作與生意',
  'judgment-in-ai-era': '在 AI 產出變快變多的時代，守住提問、取捨與最終拍板判斷力',
  'middle-manager-transition-to-ai-curator-3-stages': '看懂中階主管從盯進度轉向 AI 工作流策展人的三階段轉型',
  'notebooklm-complete-guide-2026': '完整掌握 NotebookLM 以來源為本的筆記整理、研究與內容產出用法',
  'notebooklm-problems-solutions': '排查 NotebookLM 常見匯入、引用與回答偏差問題並找到解法',
  'notebooklm-vs-claude-internal-docs': '釐清 NotebookLM 與 Claude 在處理內部文件與知識庫時的分工',
  'notebooklm-vs-notion-ai-knowledge-base': '比較 NotebookLM 與 Notion AI 在個人知識管理與專案庫的定位',
  'notebooklm-workplace-research': '用 NotebookLM 加速職場專題研究、報告彙整與多份文件比對',
  'one-person-company-ai-work-system': '用輕量 AI 工具組合打造一人公司可持續運作的日常工作系統',
  'senior-employees-ai-upskilling-strategy-not-replaced': '資深工作者善用領域經驗與 AI 協作，放大價值而不是被取代',
  'marketing-personal-brand-start-guide': '掌握行銷與個人品牌的整體地圖，先建立定位與漏斗再衝擴散',
  'digital-marketing-basics': '用白話搞懂數位行銷核心架構，不再把工具操作當成行銷策略',
  'marketing-diagnosis': '當流量、轉換或業績卡關時，用系統化方法找出真正漏水的環節',
  'marketing-metrics-2026-what-to-track': '挑出真正影響決策的關鍵行銷指標，不被報表數字牽著鼻子走',
  'marketing-calculator': '快速試算行銷漏斗關鍵數字與目標推估，讓預算規劃更有依據',
  'marketing-positioning': '找到清楚的市場切角與差異化主張，讓受眾一眼看懂你的價值',
  'marketing-team-roles': '釐清行銷團隊常見分工與協作介面，避免權責重疊或無人負責',
  'audience-broad-or-focused': '判斷受眾該抓廣還是切窄，找到兼顧擴散潛力與精準度的起點',
  'audience-is-not-a-label': '跳脫人口統計標籤思維，從真實情境與任務切入理解受眾',
  'self-media-first-month-positioning-or-posting': '回答自媒體第一個月該先定調還是先發文，建立可持續的起跑節奏',
  'personal-brand-trust-not-reach': '看懂個人品牌長期累積的核心在於信任與辨識度，而非短暫爆紅',
  'content-channel-trust-growth': '規劃內容與渠道分工，讓每一次輸出都能累積信任與長期資產',
  'threads-not-pro': '沒有專家頭銜也能在 Threads 開始寫作，用真實視角建立連結',
  'threads-what-to-post': '掌握 Threads 選題方向與短文節奏，解決每天不知道發什麼的困擾',
  'threads-monetize': '看懂 Threads 從互動累積到自然導流與變現的銜接邏輯',
  'threads-no-traffic-diagnosis': '當 Threads 曝光與互動低迷時，逐項排查選題、開頭與互動結構',
  'ig-insights-report-guide': '看懂 IG 洞察報告關鍵數據代表什麼訊號，用來調整下一輪內容',
  'substack-taiwan-newsletter-guide': '了解 Substack 電子報在台灣經營的定位、節奏與讀者關係經營',
  'influencer-marketing-next-step': '跳脫單次業配思維，規劃更具延續性的創作者與口碑合作',
  'writing-persuasion-logic': '強化文章與文案的論證與說服結構，讓觀點更容易被理解與認同',
  'seo-self-study-guide': '建立自學 SEO 的清楚順序與優先級，不迷失在零散教學與工具裡',
  'seo-how-seo-works': '搞懂搜尋引擎爬取、索引與排序的基本運作，建立正確 SEO 心智模型',
  'seo-keywords': '學會從搜尋需求與意圖出發挑關鍵字，而不是只看搜尋量數字',
  'search-intent-guide': '判斷搜尋者背後真正想完成的任務，讓內容精準對齊搜尋意圖',
  'seo-on-page': '掌握標題、段落結構、內鏈與語意等站內優化重點，提升搜尋體質',
  'seo-internal-links': '用內部連結串起主題文章與核心指南，強化權重傳遞與閱讀動線',
  'free-seo-tools': '盤點實用的免費 SEO 工具與適用情境，用低成本完成日常檢查',
  'domain-authority-guide': '正確認識網域權重指標的參考價值與限制，不被單一分數誤導',
  'gsc-crawled-not-indexed-fix': '診斷 Google Search Console「已爬取但尚未索引」的常見原因與解法',
  'website-speed-seo-checks': '用 SEO 視角檢查網站載入速度與體驗瓶頸，抓出真正影響體驗的項目',
  'ads-not-working-diagnosis': '廣告沒有成效時，從受眾、素材、著陸頁與轉換追蹤逐層排查',
  'ad-budget-new-vs-returning': '規劃新客開發與舊客再行銷的預算比例，兼顧擴量與轉換效率',
  'ad-fatigue-frequency-creative-rotation': '辨識廣告疲勞訊號與頻次變化，建立有節奏的素材輪替機制',
  'ad-performance-reporting-stakeholders': '把廣告數據轉化成主管或客戶能快速做決策的重點彙報',
  'ctr-benchmarks-what-counts-as-good': '理解點擊率基準背後的版位與受眾差異，不拿錯誤標準自我懷疑',
  'facebook-ads-cost-rising': '拆解廣告成本墊高的結構性原因與可行的因應調整方向',
  'ga4-bounce-rate-key-events-guide': '在 GA4 中看懂互動率、跳出率與關鍵事件，精準追蹤有效行為',
  'business-thinking-start-guide': '用第一性原理與商業視角看懂生意怎麼運作，建立經營思考起點',
  'why-business-exists-nine-questions': '透過九個核心提問重新檢視事業存在的價值、護城河與取捨',
  'what-i-didnt-learn-in-business-school': '對照理論與實務落差，補上商學院課本之外的真實經營判斷',
  'analyze-company-strategy-public-info': '從徵才、產品、定價與公開資訊蛛絲馬跡，拆解一家公司的策略動向',
  'free-zero-price-business-models': '看懂免費與低門檻策略背後的商業算盤，避免免錢做到虧損',
  'sales-forecast-4-methods': '認識四種常見營收預估方法的假設與限制，做出更務實的預測',
  'content-to-product-knowledge-business': '把內容影響力轉化為可交付的知識產品或服務，建立變現路徑',
  'pricing-strategy-value-based-guide': '看懂成本、競爭與價值定價的差異，用三階價格錨點抓住主力客群',
  'mvp-validation-and-break-even-guide': '用 3 個真實付費訊號驗證 MVP 需求，並算出固定成本與毛利損益兩平點',
  'learning-thinking-start-guide': '建立適合自己的閱讀、筆記與思考系統，讓輸入真正轉化為輸出',
  'personal-knowledge-system-minimal': '用最小可行的個人知識管理系統保存靈感與經驗，避免陷入工具焦慮',
  'learn-new-field-with-ai-30-days': '用 30 天計畫搭配 AI 輔助，快速建立陌生領域的基礎架構與實作能力',
  'working-professional-self-study-guide': '在忙碌工作節奏下安排有效自學，把零散時間變成長期能力複利',
  'deliberate-practice-knowledge-work': '把刻意練習應用在知識工作與寫作表達，針對弱點做有回饋的訓練',
  'career-strategy-after-35': '盤點 35 歲後的職涯籌碼、風險承受度與轉型選項，做出不後悔的選擇',
  'career-opportunity-cost-decision': '用機會成本視角評估職涯與重大選擇，看清楚放棄了什麼與換來什麼',
  'almanack-of-naval-ravikant-book-notes': '提煉《納瓦爾寶典》關於槓桿、專長與長期累積的核心觀念',
  'expert-secrets-book-notes': '整理《專家機密》中將經驗轉化為教學與溝通框架的實用啟發',
  'laws-of-communication-book-notes': '掌握《溝通的黃金法則》重點，提升日常對齊、說服與衝突處理品質',
  'seven-habits-book-notes': '重溫《與成功有約》核心習慣，對齊個人原則、角色與優先順序',
  'storytelling-marketing-book-notes': '學習用故事結構傳遞品牌與產品價值，讓訊息更容易被記住',
  'traffic-pool-book-notes': '拆解《流量池》關於公域、私域與用戶資產經營的關鍵觀念',
  'visible-thinking-book-notes': '把抽象思考過程視覺化，讓團隊討論與個人推演更清晰聚焦',
};

/**
 * 依據文章的 pillar 與 matrixRole，挑出互補的「下一步矩陣推薦」
 */
export function getMatrixRecommendations(params: {
  currentSlug: string;
  pillar?: string;
  matrixRole?: string;
  crossPillars?: string[];
  allPosts: Array<{
    slug: string;
    title: string;
    description: string;
    pillar?: string;
    matrixRole?: string;
    category: string;
  }>;
}) {
  const { currentSlug, pillar, matrixRole, crossPillars = [], allPosts } = params;
  const candidates = allPosts.filter((p) => p.slug !== currentSlug);

  const rolePriority: Record<string, MatrixRole[]> = {
    hub: ['diagnosis', 'howto', 'tool'],
    diagnosis: ['howto', 'tool', 'hub'],
    howto: ['tool', 'diagnosis', 'hub'],
    tool: ['howto', 'diagnosis', 'hub'],
  };

  const desiredRoles = rolePriority[matrixRole || 'howto'] || ['howto', 'diagnosis', 'tool'];
  const picked: typeof candidates = [];
  const usedSlugs = new Set<string>([currentSlug]);

  // 1. 同 Pillar 內優先補齊互補角色（diagnosis / howto / tool / hub）
  if (pillar) {
    for (const role of desiredRoles) {
      const match = candidates.find(
        (p) => !usedSlugs.has(p.slug) && p.pillar === pillar && p.matrixRole === role
      );
      if (match) {
        picked.push(match);
        usedSlugs.add(match.slug);
      }
      if (picked.length >= 2) break;
    }

    // 若同 Pillar 角色不足，補同 Pillar 其他文章
    if (picked.length < 2) {
      for (const p of candidates) {
        if (!usedSlugs.has(p.slug) && p.pillar === pillar) {
          picked.push(p);
          usedSlugs.add(p.slug);
        }
        if (picked.length >= 2) break;
      }
    }
  }

  // 2. 跨 Pillar 串聯（第 3 張卡片優先從 crossPillars 挑選）
  for (const cp of crossPillars) {
    const match = candidates.find((p) => !usedSlugs.has(p.slug) && p.pillar === cp);
    if (match) {
      picked.push(match);
      usedSlugs.add(match.slug);
      break;
    }
  }

  // 3. 若仍不足 3 篇，從剩餘文章補足
  for (const p of candidates) {
    if (picked.length >= 3) break;
    if (!usedSlugs.has(p.slug)) {
      picked.push(p);
      usedSlugs.add(p.slug);
    }
  }

  return picked.slice(0, 3).map((item) => ({
    ...item,
    roleLabel: item.matrixRole ? MATRIX_ROLE_LABELS[item.matrixRole as MatrixRole] : undefined,
    outcome: ARTICLE_OUTCOMES[item.slug] || item.description,
  }));
}
