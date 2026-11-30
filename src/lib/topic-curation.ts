export interface Topic {
  slug: string;
  name: string;
  category: string;
  intro: string;
  articleIds: string[];
  series?: {
    name: string;
    href: string;
  };
}

export interface CategoryGroup {
  category: string;
  description: string;
  topics: Topic[];
}

/**
 * 每篇文章「讀完能帶走什麼」（一句話成果定位）
 */
export const articleOutcomes: Record<string, string> = {
  // === 1. 打造 AI 工作團隊（6 章） ===
  'ai-work-team-lesson-01': '用「花時間／可標準化／錯誤可承受」三指標挑出最適合先交給 AI 的工作。',
  'ai-work-team-lesson-02': '依任務需求與風險等級挑選免費 AI 工具，不盲目訂閱多套重疊方案。',
  'ai-work-team-lesson-03': '替單一 AI 任務寫出角色、邊界與交付格式，讓輸出穩定可預期。',
  'ai-work-team-lesson-04': '把個人脈絡、偏好與禁忌整理成工作背景檔，減少每次重下指令的成本。',
  'ai-work-team-lesson-05': '把多個 AI 步驟串成可交接的流程，並清楚標記每個節點的人工檢查點。',
  'ai-work-team-lesson-06': '用試跑紀錄與退回原因持續微調流程，建立真正能長期運作的 AI 工作習慣。',

  // === 2. 行銷從診斷開始（8 章） ===
  'marketing-three-corners': '用「需求、通路、訊息」三個角快速定位行銷卡點，避免盲目換工具或加預算。',
  'marketing-diagnosis-intro': '用「流量 × 轉換率 × 客單價 × 回購」四段乘法找出掉最多的一段並排出修復順序。',
  'marketing-value-and-offer': '把功能清單改寫成對客戶有感的價值承諾與清楚的方案邊界。',
  'marketing-positioning': '從品類與替代方案切入，找到讓顧客一眼記住的品牌與個人定位。',
  'marketing-channels': '依團隊資源與受眾習慣挑選主戰通路，不把力氣撒在無法持續的平台。',
  'marketing-content-and-trust': '用真實案例、清楚證據與一致觀點累積信任，讓內容自然帶動詢問。',
  'marketing-metrics-and-experiments': '設定可追蹤的關鍵指標與小規模實驗，用數據驗證假設而不是憑感覺猜。',
  'marketing-diagnosis': '把業績下滑拆解成四段乘法並搭配 90 天三階段修復節奏，找出真正掉的那一段。',

  // === 3. SEO 從零開始（7 章） ===
  'seo-how-seo-works': '看懂搜尋引擎爬取、索引、排序與呈現四階段，分清技術問題與內容問題。',
  'search-intent-guide': '判斷搜尋者背後的真實任務與頁面型態，避免寫出沒人想點的文章。',
  'seo-keywords': '從受眾問題與長尾情境出發建立關鍵字清單，而不是只盯著工具搜尋量數字。',
  'seo-on-page': '掌握標題前 30 字、首段承諾、H2 架構與內外鏈配置，讓文章結構清楚好讀。',
  'seo-internal-links': '用主題集群與自然內鏈把單篇文章串成互相拉抬權重的內容網絡。',
  'gsc-crawled-not-indexed-fix': '排查「已探索未建立索引」與「已檢索未建立索引」常見原因並排出修復順序。',
  'website-speed-seo-checks': '用行動版體驗、載入效能與基礎技術檢核排除拖累搜尋表現的瓶頸。',

  // === 4. Threads 經營教學（10 章） ===
  'threads-not-pro': '卸下「一定要像專家才敢發」的包袱，用真實觀察與對話感開始在 Threads 輸出。',
  'threads-what-to-post': '建立日常觀察、經驗拆解與提問互動的選題庫，不再每天對著空白框發呆。',
  'threads-writing': '掌握短文節奏、開頭鉤子與清楚段落，讓滑手機的讀者願意停下來看完。',
  'threads-rhythm': '設計可長期維持的發文與互動節奏，不被短期流量起伏牽著鼻子走。',
  'threads-persona': '讓帳號展現一致的觀點、語氣與取捨標準，建立讓人記得住的個人辨識度。',
  'threads-stage-vs-chat': '分清「對外分享觀點」與「一對一深度交流」的差異，自然拉近讀者距離。',
  'threads-monetize': '在建立足夠信任與真實需求後，把內容互動順理成章接上電子報、諮詢或產品。',
  'threads-about': '看懂 Threads 的平台特性與使用邊界，把它放進整體內容與信任累積的位置。',
  'threads-formula': '拆解高互動短文的結構邏輯，學會改寫成自己的觀點而不是生硬套公式。',
  'threads-frequency': '在產能與品質之間找到可持續的發文頻率，避免為了衝量而犧牲內容品質。',

  // === 5. AI 工作流程專區（5 篇） ===
  'ai-work-team-workflows-content-creation': '從選題、大綱、初稿到社群改寫的內容產製工作流與人工審稿清單。',
  'ai-work-team-workflows-customer-reply': '安全可控的客戶詢問回覆、跟進郵件、客訴分類與 FAQ 生成模板。',
  'ai-work-team-workflows-market-research': '市場調查、競品掃描、客戶訪談整理到提案簡報架構的完整工作流。',
  'ai-work-team-workflows-meeting-notes': '從會前議程、會後決策紀錄、專案進度追蹤到週報與 SOP 的全週期模板。',
  'ai-work-team-resources-prompts': '可直接複製調整的日常研究、寫作、會議與整理提示詞範本庫。',

  // === 6. 單篇實戰與深度指南（其餘已發布文章） ===
  'ad-budget-new-vs-returning': '區分新客獲取與舊客回購的預算邏輯，避免把回購紅利誤判成投放成效。',
  'ads-not-working-diagnosis': '廣告有花錢卻沒轉換時，依受眾、素材、到達頁與商品offer依序排查。',
  'ai-batch-review-analysis': '怎麼把大量評論，整理成可排序的改善清單。',
  'ai-copywriting-mistakes': '從賣點提煉、餵真實受眾資料到修正 AI 長文案三大毛病的完整解法。',
  'ai-knowledge-capture-meetings-projects': '用四欄沉澱模板與三步 AI 整理流程，把會議與專案討論留成可查閱的脈絡。',
  'ai-output-quality-check': '交付前四道審核關卡、去 AI 味編輯三動作，以及主管週報實戰流程。',
  'analyze-company-strategy-public-info': '從收入、顧客、成本、投資、定價五條線索看策略。',
  'audience-is-not-a-label': '從情境、任務、障礙、替代方案到五個低成本市場需求實測驗證。',
  'brand-marketing-basics-for-beginners': '看懂品牌與成效行銷的互補關係，建立不被短期數據綁架的品牌地基。',
  'cac-rising-5-checks': '獲客成本變高時，從素材疲勞、轉換率、新舊客口徑、競價與商品五點排查。',
  'career-strategy-after-35': '35 歲後盤點可攜帶能力與職涯選項，在變動中保留主動權與安全邊際。',
  'claude-objection-simulation': '用 AI 模擬客戶或利害關係人的反對意見，提前補齊提案盲點與證據。',
  'claude-vs-chatgpt-proposal': '比較 Claude 與 ChatGPT 在長文梳理、結構拆解與提案草擬上的實際差異。',
  'content-channel-trust-growth': '把單篇內容、社群互動與長期通路串起來，讓信任隨時間複利。',
  'content-to-product-knowledge-business': '從真實被反覆問到的問題出發，把經驗整理成可交付的知識產品或服務。',
  'domain-authority-guide': '理解網域權重與搜尋排名的真實關聯，不被第三方分數誤導優化方向。',
  'free-seo-tools': '用 Search Console、GA4 與免費工具建立日常搜尋與流量檢核習慣。',
  'free-zero-price-business-models': '拆解免費策略背後的商業邏輯與邊界，避免免費用戶拖垮成本結構。',
  'google-ai-pro-vs-free-limits-family-sharing': '對照免費版與付費方案的額度、模型能力與使用場景，決定該不該升級。',
  'growth-hacking-book-notes': '提煉成長實驗的核心思維：先找瓶頸與留存，再做小步快跑的驗證。',
  'how-to-write-compelling-copy-guide': '掌握說服文案的結構與切角，把產品好處翻譯成讀者願意行動的理由。',
  'laws-of-communication-book-notes': '把溝通與說服的底層原則轉化為日常提案、彙報與對話技巧。',
  'learn-marketing-roadmap': '零基礎自學行銷的五階段順序，先打底層判斷再學工具與投放。',
  'learn-new-field-with-ai-30-days': '用 30 天節奏搭配 AI 拆解陌生領域，從看懂名詞走到能做出小成果。',
  'marketing-calculator': '快速試算轉換率、客單價與獲客成本對營收的影響，看清數字背後的槓桿。',
  'marketing-metrics-2026-what-to-track': '挑出真正能指導決策的指標，避免在虛榮數字與複雜報表裡迷失。',
  'marketing-team-roles': '看懂行銷團隊常見角色分工與協作介面，一人做事也能借鏡清楚的職責切分。',
  'mid-career-portable-assets': '盤點離開職位後仍能帶走的能力、作品與人脈信任，降低單一雇主依賴。',
  'middle-manager-transition-to-ai-curator-3-stages': '從個人省時、團隊標準到資訊策展的三個階段，把經驗轉化為判斷與決策槓桿。',
  'naval-almanack-key-takeaways': '整理《納瓦爾寶典》關於專屬知識、槓桿與長期複利的重點與實踐提醒。',
  'notebooklm-complete-guide-2026': '掌握 NotebookLM 的來源管理、引用查核與研究整理做法，避免變成剪藏倉庫。',
  'notebooklm-problems-solutions': '針對 NotebookLM 常見的來源限制、摘要失真與整理卡點提供解法。',
  'notebooklm-vs-notion-ai-knowledge-base': '釐清 NotebookLM（研究消化）與 Notion（結構沉澱）的分工與搭配方式。',
  'notebooklm-workplace-research': '把會議逐字稿、報告與參考資料放進 NotebookLM 做快速交叉比對與研究。',
  'one-person-company-ai-work-system': '用角色分工、時間切塊與清楚交付邊界，建立可穩定運作的一人工作系統。',
  'personal-brand-trust-not-reach': '在工作之餘靠一致觀點與真實經驗累積信任，比盲目追求單篇觸及更長久。',
  'personal-knowledge-system-minimal': '用「收集、理解、輸出」最小可行系統把閱讀與筆記變成可用資產。',
  'sales-forecast-4-methods': '認識四種常見業績預估方法與假設條件，讓目標設定更有根據。',
  'self-media-first-month-positioning-or-posting': '自媒體第一個月先求穩定輸出還是先打磨定位？給出務實的起步順序。',
  'senior-employees-ai-upskilling-strategy-not-replaced': '資深工作者面對 AI 變化時，把經驗轉化為問題定義與品質把關優勢。',
  'storytelling-marketing-book-notes': '從《故事行銷》提煉情境、轉折與意義連結，讓訊息更容易被記住。',
  'substack-taiwan-newsletter-guide': '了解 Substack 經營與電子報留存做法，把公域讀者慢慢接進私域關係。',
  'threads-follower-growth-stagnant-strategy': 'Threads 漲粉卡關時，從選題切角、互動頻率與帳號定位排查原因。',
  'threads-new': '新手踏進 Threads 的起手式與常見心態陷阱，建立輕鬆可持續的節奏。',
  'traffic-pool-book-notes': '從《流量池》理解公域流量與私域留存的差異，建立可反覆觸及的資產。',
  'turn-expertise-into-market-value': '把累積的工作經驗整理成清楚的問題解法，逐步建立市場價值。',
  'website-speed-seo-checks': '檢查影響頁面載入與閱讀體驗的關鍵項目，守住搜尋與使用者體驗基本盤。',
  'writing-persuasion-logic': '把觀點、證據與反例串成有說服力的論述結構，讓文章更有份量。',
};

export const topics: Topic[] = [
  // =========================================================================
  // 類別 A：AI 工作流與知識管理（5 個主題）
  // =========================================================================
  {
    slug: 'ai-workflow',
    name: 'AI 工作流程與工具',
    category: 'AI 工作流與知識管理',
    intro:
      '兼顧正職與個人輸出，靠的是把重複整理交給 AI、把判斷留給自己。這區整理研究、寫作、會議與品質檢查流程，幫你在有限時間裡省下內耗。',
    articleIds: [
      'ai-work-team-lesson-01',
      'ai-work-team-lesson-02',
      'ai-work-team-lesson-03',
      'ai-work-team-lesson-04',
      'ai-work-team-lesson-05',
      'ai-work-team-lesson-06',
      'ai-output-quality-check',
      'claude-vs-chatgpt-proposal',
      'google-ai-pro-vs-free-limits-family-sharing',
    ],
    series: { name: '打造 AI 工作團隊', href: '/topics/ai-workflow/' },
  },
  {
    slug: 'ai-tool-stack',
    name: 'AI 工具實測與選型',
    category: 'AI 工作流與知識管理',
    intro:
      '不用急著把所有 AI 工具都訂閱一遍。這區從實際工作任務出發，比較不同工具與方案的強項、限制與使用邊界，幫你挑出真正順手的一套。',
    articleIds: [
      'ai-work-team-lesson-02',
      'claude-vs-chatgpt-proposal',
      'google-ai-pro-vs-free-limits-family-sharing',
      'ai-work-team-resources-prompts',
    ],
  },
  {
    slug: 'ai-meetings-proposals',
    name: 'AI 會議、週報與提案',
    category: 'AI 工作流與知識管理',
    intro:
      '在上班與個人專案之間，怎麼用 AI 處理會議紀錄、週報整理、提案與知識沉澱？這區提供清楚的拆解與檢查點，讓日常雜務更快收尾、留下可用脈絡。',
    articleIds: [
      'ai-output-quality-check',
      'claude-vs-chatgpt-proposal',
      'claude-objection-simulation',
      'ai-knowledge-capture-meetings-projects',
      'ai-work-team-workflows-meeting-notes',
      'ai-work-team-workflows-market-research',
      'ai-work-team-workflows-customer-reply',
    ],
  },
  {
    slug: 'ai-copywriting',
    name: 'AI 文案與內容產製',
    category: 'AI 工作流與知識管理',
    intro:
      '下班後想寫文章、貼文或電子報，卻怕寫出滿篇 AI 腔？這區整理選題、大綱、初稿與改寫流程，幫你保留自己的觀點與語氣，而不是只產出看起來很順的空話。',
    articleIds: [
      'ai-copywriting-mistakes',
      'ai-work-team-workflows-content-creation',
      'how-to-write-compelling-copy-guide',
      'writing-persuasion-logic',
      'ai-work-team-resources-prompts',
    ],
  },
  {
    slug: 'notebooklm',
    name: 'NotebookLM 實戰',
    category: 'AI 工作流與知識管理',
    intro:
      '閱讀與研究資料一多就容易淹沒在筆記裡。這區整理 NotebookLM 的來源管理、交叉比對與排錯方法，幫你在有限時間裡更快消化資料、抽出自己的觀點。',
    articleIds: [
      'notebooklm-complete-guide-2026',
      'notebooklm-workplace-research',
      'notebooklm-problems-solutions',
      'notebooklm-vs-notion-ai-knowledge-base',
    ],
  },

  // =========================================================================
  // 類別 B：行銷策略與診斷（4 個主題）
  // =========================================================================
  {
    slug: 'marketing',
    name: '行銷策略與診斷',
    category: '行銷策略與診斷',
    intro:
      '行銷不只是賣貨，也是把你的價值講清楚、讓人看懂為什麼選你。這區從需求、通路與訊息切入，帶你找出卡住轉換或信任的那一段，做出有依據的判斷。',
    articleIds: [
      'marketing-three-corners',
      'marketing-positioning',
      'learn-marketing-roadmap',
      'audience-is-not-a-label',
      'brand-marketing-basics-for-beginners',
      'content-channel-trust-growth',
      'marketing-team-roles',
      'marketing-metrics-2026-what-to-track',
    ],
  },
  {
    slug: 'marketing-diagnosis',
    name: '行銷成效不好怎麼查',
    category: '行銷策略與診斷',
    intro:
      '沒人看、沒轉換或成效掉下來時，別急著盲目加碼或推倒重來。這區用拆解與排查順序幫你定位真正的漏水點，先修對地方再動手。',
    articleIds: [
      'marketing-diagnosis',
      'ads-not-working-diagnosis',
      'cac-rising-5-checks',
      'ad-budget-new-vs-returning',
      'marketing-calculator',
      'sales-forecast-4-methods',
    ],
  },
  {
    slug: 'brand-positioning',
    name: '品牌與個人定位',
    category: '行銷策略與診斷',
    intro:
      '在別人眼裡，你代表什麼、適合解決哪種問題？這區陪你從真實替代方案與取捨出發，寫出站得住腳的定位，不再靠空泛形容詞賣自己。',
    articleIds: [
      'marketing-positioning',
      'audience-is-not-a-label',
      'brand-marketing-basics-for-beginners',
      'personal-brand-trust-not-reach',
      'content-to-product-knowledge-business',
    ],
  },
  {
    slug: 'growth-metrics',
    name: '數據指標、預算與商業模式',
    category: '行銷策略與診斷',
    intro:
      '看懂數字背後的商業邏輯，才不會被短期波動或表象指標牽著走。這區整理指標挑選、預算分配、營收預估與商業模式拆解，幫你把決策建立在清楚的假設上。',
    articleIds: [
      'marketing-metrics-2026-what-to-track',
      'marketing-calculator',
      'sales-forecast-4-methods',
      'ad-budget-new-vs-returning',
      'free-zero-price-business-models',
      'analyze-company-strategy-public-info',
    ],
  },

  // =========================================================================
  // 類別 C：內容與 SEO（3 個主題）
  // =========================================================================
  {
    slug: 'seo-from-zero',
    name: 'SEO 從零開始',
    category: '內容與 SEO',
    intro:
      '在工作之餘花時間寫出來的文章，不該發完就沉入大海。這區從搜尋原理、搜尋意圖、文章結構到收錄排查，帶你一步步把內容變成能被看見的長青資產。',
    articleIds: [
      'seo-how-seo-works',
      'search-intent-guide',
      'seo-keywords',
      'seo-on-page',
      'seo-internal-links',
      'gsc-crawled-not-indexed-fix',
      'website-speed-seo-checks',
    ],
    series: { name: 'SEO 從零開始（完整 7 章教學）', href: '/topics/marketing/seo-from-zero/' },
  },
  {
    slug: 'seo-content-structure',
    name: '搜尋意圖、關鍵字與文章結構',
    category: '內容與 SEO',
    intro:
      '寫作前先想清楚誰在找這個答案、卡在什麼情境，文章才不會自說自話。這區聚焦搜尋意圖、長尾選題、標題與段落結構，讓好內容更容易被讀懂與看見。',
    articleIds: [
      'search-intent-guide',
      'seo-keywords',
      'seo-on-page',
      'seo-internal-links',
      'writing-persuasion-logic',
    ],
  },
  {
    slug: 'seo-authority-tools',
    name: 'SEO 權重與工具',
    category: '內容與 SEO',
    intro:
      '不用被複雜報表與工具數字綁架。這區幫你看懂權重訊號、免費工具用法與技術地雷，把心力留在真正影響被搜尋與被點擊的關鍵環節。',
    articleIds: [
      'free-seo-tools',
      'domain-authority-guide',
      'gsc-crawled-not-indexed-fix',
      'website-speed-seo-checks',
    ],
  },

  // =========================================================================
  // 類別 D：職涯與思考（3 個主題）
  // =========================================================================
  {
    slug: 'career',
    name: '職涯與 AI 轉型',
    category: '職涯與思考',
    intro:
      '在上班與離開之間，先看清自己手上的籌碼與代價。這區整理 35 歲後的市場價值盤點、可攜帶能力與決策判斷，幫你在職場變化裡穩住節奏、長出選擇權。',
    articleIds: [
      'career-strategy-after-35',
      'mid-career-portable-assets',
      'middle-manager-transition-to-ai-curator-3-stages',
      'senior-employees-ai-upskilling-strategy-not-replaced',
      'learn-new-field-with-ai-30-days',
    ],
  },
  {
    slug: 'learning',
    name: '學習與能力',
    category: '職涯與思考',
    intro:
      '下班時間有限，學東西不能只靠硬撐。這區把閱讀拆解、知識整理與 AI 輔助學習串起來，幫你把零散資訊變成真正用得上的思考與輸出能力。',
    articleIds: [
      'personal-knowledge-system-minimal',
      'ai-knowledge-capture-meetings-projects',
      'learn-new-field-with-ai-30-days',
      'learn-marketing-roadmap',
      'notebooklm-vs-notion-ai-knowledge-base',
    ],
  },
  {
    slug: 'book-guides',
    name: '書籍導讀',
    category: '職涯與思考',
    intro:
      '把商業、行銷、溝通與個人成長的好書，拆成在職者看得懂、用得上的觀念與行動線索。不用整本死啃，先挑一本對你現在最有啟發的開始。',
    articleIds: [
      'naval-almanack-key-takeaways',
      'storytelling-marketing-book-notes',
      'traffic-pool-book-notes',
      'laws-of-communication-book-notes',
      'growth-hacking-book-notes',
    ],
  },

  // =========================================================================
  // 類別 E：自媒體與個人事業（3 個主題）
  // =========================================================================
  {
    slug: 'personal-business',
    name: '自媒體與個人事業',
    category: '自媒體與個人事業',
    intro:
      '不一定要辭職創業，也能在工作之餘把經驗慢慢寫出來、累積信任。這區整理自媒體起步、內容節奏、知識變現與一人工作系統，陪你走出可持續的第三條路。',
    articleIds: [
      'personal-brand-trust-not-reach',
      'self-media-first-month-positioning-or-posting',
      'substack-taiwan-newsletter-guide',
      'content-channel-trust-growth',
      'laws-of-communication-book-notes',
    ],
  },
  {
    slug: 'start-self-media',
    name: '開始經營自媒體',
    category: '自媒體與個人事業',
    intro:
      '剛想在工作之外開始經營自媒體，最怕卡在『不知道寫什麼、怕沒人看』。這區陪你先選對起點、建立低負擔節奏，把第一批內容穩穩發出來。',
    articleIds: [
      'personal-brand-trust-not-reach',
      'self-media-first-month-positioning-or-posting',
      'threads-not-pro',
      'threads-new',
      'threads-what-to-post',
      'substack-taiwan-newsletter-guide',
    ],
  },
  {
    slug: 'monetize-expertise',
    name: '專業變現與知識產品',
    category: '自媒體與個人事業',
    intro:
      '當你開始在工作之外整理觀點與經驗，怎麼把專業轉成有價值的服務、諮詢或電子報與產品？這區從真實問題與信任基礎出發，提供穩健而不是硬銷的思路。',
    articleIds: [
      'content-to-product-knowledge-business',
      'turn-expertise-into-market-value',
      'threads-monetize',
      'substack-taiwan-newsletter-guide',
      'one-person-company-ai-work-system',
    ],
    series: { name: '品牌與個人定位', href: '/topics/marketing/brand-positioning/' },
  },
  {
    slug: 'threads-growth',
    name: 'Threads 經營實戰',
    category: '自媒體與個人事業',
    intro:
      '從零開始把帳號養起來，重點不在追爆文，而在找到同頻的人並建立對話感。這區整理起號心態、貼文切角與互動節奏，讓你在下班後也能穩定輸出。',
    articleIds: [
      'threads-not-pro',
      'threads-what-to-post',
      'threads-writing',
      'threads-rhythm',
      'threads-persona',
      'threads-stage-vs-chat',
      'threads-monetize',
      'threads-about',
      'threads-formula',
      'threads-frequency',
      'threads-follower-growth-stagnant-strategy',
      'threads-new',
      'content-channel-trust-growth',
      'laws-of-communication-book-notes',
    ],
    series: { name: 'Threads 經營教學', href: '/topics/personal-business/threads-growth/' },
  },
];

export function getTopicsByArea(areaSlug: string): Topic[] {
  const normalized = areaSlug.toLowerCase();
  return topics.filter((topic) => {
    const categorySlug = topic.category
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w\u4e00-\u9fa5-]/g, '');
    return categorySlug === normalized || topic.slug.toLowerCase() === normalized;
  });
}

export interface ArticleTopicCluster {
  pillarName: string;
  pillarHref: string;
  pillarLead: string;
  areaName: string;
  areaHref: string;
  relatedPosts: Array<{
    id: string;
    title: string;
    summary: string;
    href: string;
  }>;
}

interface MinimalPost {
  id: string;
  data: {
    title: string;
    description: string;
    category?: string;
  };
}

/**
 * 幫單篇文章找出所屬的主題書櫃與 2 篇同主題延伸文章。
 */
export function getArticleTopicCluster(
  postId: string,
  categoryName: string | undefined,
  publishedPosts: MinimalPost[],
  excludeId?: string
): ArticleTopicCluster | undefined {
  const postById = new Map(publishedPosts.map((post) => [post.id, post]));
  const matchedTopic =
    topics.find((topic) => topic.articleIds.includes(postId)) ??
    topics.find((topic) => categoryName && topic.category === categoryName);

  if (!matchedTopic) {
    return undefined;
  }

  const currentIndex = matchedTopic.articleIds.indexOf(postId);
  const orderedCandidates =
    currentIndex >= 0
      ? [
          ...matchedTopic.articleIds.slice(currentIndex + 1),
          ...matchedTopic.articleIds.slice(0, currentIndex),
        ]
      : matchedTopic.articleIds;

  const filteredCandidates = orderedCandidates.filter(
    (id) => id !== postId && postById.has(id)
  );
  const preferred = filteredCandidates.filter((id) => id !== excludeId);
  const pickedIds = (preferred.length >= 2 ? preferred : filteredCandidates).slice(0, 2);

  const relatedPosts = pickedIds
    .map((id) => {
      const item = postById.get(id);
      if (!item) return null;
      return {
        id: item.id,
        title: item.data.title,
        summary: articleOutcomes[item.id] || item.data.description,
        href: `/blog/${item.id}/`,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return {
    pillarName: matchedTopic.name,
    pillarHref: `/topics/${matchedTopic.slug}/`,
    pillarLead: matchedTopic.intro,
    areaName: matchedTopic.category,
    areaHref: '/topics/',
    relatedPosts,
  };
}
