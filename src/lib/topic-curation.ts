import { getThemeByName, topicUrl } from './themes';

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
  // === 1. 四大核心主題入門指南（4 篇） ===
  'ai-work-start-guide': '用「選任務、給背景、設分工、查產出」四步驟建立可重複使用的日常 AI 工作法。',
  'business-thinking-start-guide': '用四個核心問題看懂一門生意如何成立，也看懂怎麼替自己建立市場定位。',
  'learning-thinking-start-guide': '用「輸入、整理、輸出、判斷」四步驟，把讀過的書與筆記轉化為帶得走的能力。',

  // === 2. 打造 AI 工作團隊與工作流（14 篇） ===
  'ai-work-team-lesson-02': '依任務需求與風險等級挑選免費 AI 工具，不盲目訂閱多套重疊方案。',
  'ai-work-team-lesson-03': '替單一 AI 任務寫出角色、邊界與交付格式，讓輸出穩定可預期。',
  'ai-work-team-lesson-04': '把個人脈絡、偏好與禁忌整理成工作背景檔，減少每次重下指令的成本。',
  'ai-work-team-lesson-05': '把多個 AI 步驟串成可交接的流程，並清楚標記每個節點的人工檢查點。',
  'ai-work-team-lesson-06': '用試跑紀錄與退回原因持續微調流程，建立真正能長期運作的 AI 工作習慣。',
  'ai-work-team-workflows-content-creation': '從選題、大綱、初稿到社群改寫的內容產製工作流與人工審稿清單。',
  'ai-work-team-workflows-customer-reply': '安全可控的客戶詢問回覆、跟進郵件、客訴分類與 FAQ 生成模板。',
  'ai-work-team-workflows-market-research': '市場調查、競品掃描、客戶訪談整理到提案簡報架構的完整工作流。',
  'ai-work-team-workflows-meeting-notes': '從會前議程、會後決策紀錄、專案進度追蹤到週報與 SOP 的全週期模板。',
  'ai-work-team-resources-prompts': '可直接複製調整的日常研究、寫作、會議與整理提示詞範本庫。',
  'ai-work-team-resources-glossary': '用日常工作情境白話看懂 Prompt、幻覺、上下文視窗、Agent 等 15 個常用 AI 名詞。',
  'ai-work-team-resources-templates': '提供 12 組建立與管理 AI 工作方式的流程提示詞，涵蓋角色分工、跨工具交接、品質檢查、穩定性測試與成果紀錄。',

  // === 3. SEO 與數據分析（10 篇） ===
  'seo-how-seo-works': '看懂搜尋引擎爬取、索引、排序與呈現四階段，分清技術問題與內容問題。',
  'search-intent-guide': '判斷搜尋者背後的真實任務與頁面型態，避免寫出沒人想點的文章。',
  'seo-keywords': '從受眾問題與長尾情境出發建立關鍵字清單，而不是只盯著工具搜尋量數字。',
  'seo-on-page': '掌握標題前 30 字、首段承諾、H2 架構與內外鏈配置，讓文章結構清楚好讀。',
  'seo-internal-links': '用主題集群與自然內鏈把單篇文章串成互相拉抬權重的內容網絡。',
  'seo-self-study-guide': '依序理解搜尋引擎運作、判斷搜尋意圖與找關鍵字，完成第一次 SEO 實作並用 Google Search Console 觀察成效。',
  'gsc-crawled-not-indexed-fix': '排查「已探索未建立索引」與「已檢索未建立索引」常見原因並排出修復順序。',
  'website-speed-seo-checks': '用行動版體驗、載入效能與基礎技術檢核排除拖累搜尋表現的瓶頸。',
  'free-seo-tools': '用 Search Console、GA4 與免費工具建立日常搜尋與流量檢核習慣。',
  'ga4-bounce-rate-key-events-guide': '用每週 10 分鐘 GA4 診斷流程，靠跳出率與重要事件交叉比對找出流量或頁面瓶頸。',

  // === 4. Threads 與社群經營（5 篇） ===
  'threads-not-pro': '卸下「一定要像專家才敢發」的包袱，用真實觀察與對話感開始在 Threads 輸出。',
  'threads-what-to-post': '建立日常觀察、經驗拆解與提問互動的選題庫，不再每天對著空白框發呆。',
  'threads-no-traffic-diagnosis': '從分享主題方向、追蹤動機、日常互動對象與參與討論等面向逐項檢視，釐清自己要的是流量還是社交圈，找出沒流量的真正原因。',
  'threads-monetize': '在建立足夠信任與真實需求後，把內容互動順理成章接上電子報、諮詢或產品。',

  // === 5. 行銷策略、定位與廣告投放 ===
  'audience-is-not-a-label': '跳脫空泛的人口標籤，從既有客戶、購買行為，以及競品的價格、規格、通路、促銷與評價五個面向，找出真正會買單的目標客群。',
  'content-channel-trust-growth': '把單篇內容、社群互動與長期通路串起來，讓信任隨時間複利。',
  'content-to-product-knowledge-business': '從真實被反覆問到的問題出發，把經驗整理成可交付的知識產品或服務。',
  'digital-marketing-basics': '從消費者發現需求、比較選項到下單的決策路徑，理解數位行銷的通路與資源分配。',
  'marketing-diagnosis': '從流量、轉換率、客單價與回購率四個核心營運指標拆解問題，快速定位業績下滑的環節並決定排查順序。',
  'marketing-metrics-2026-what-to-track': '挑出真正能指導決策的指標，避免在虛榮數字與複雜報表裡迷失。',
  'marketing-positioning': '從品類與替代方案切入，找到讓顧客一眼記住的品牌與個人定位。',
  'personal-brand-trust-not-reach': '在工作之餘靠一致觀點與真實經驗累積信任，比盲目追求單篇觸及更長久。',
  'self-media-first-month-positioning-or-posting': '自媒體第一個月先求穩定輸出還是先打磨定位？給出務實的起步順序。',
  'substack-taiwan-newsletter-guide': '了解 Substack 經營與電子報留存做法，把公域讀者慢慢接進私域關係。',
  'writing-persuasion-logic': '把觀點、證據與反例串成有說服力的論述結構，讓文章更有份量。',

  // === 6. AI 工具、NotebookLM 與知識工作 ===
  'ai-batch-review-analysis': '用 AI 批次整理上百則客戶評論與留言，歸納高頻痛點並產出可排序的產品改善清單。',
  'ai-copywriting-mistakes': '從賣點提煉、餵真實受眾資料到修正 AI 長文案三大毛病的完整解法。',
  'ai-output-quality-check': '建立 AI 產出交付前的查證流程，掌握資料安全邊界、成果檢查、重新提問與交叉比對，確認內容能否直接使用。',
  'ai-work-efficiency-time-quality-cost': '從準備、溝通、檢查與修改四項隱性成本出發，區分從 0 到 1 與從 1 到 100 的任務差異，提供四個實際觀察問題，幫助上班族判斷導入 AI 後工作效率是否真的提升。',
  'claude-vs-chatgpt-proposal': '比較 Claude 與 ChatGPT 在長文梳理、結構拆解與提案草擬上的實際差異。',
  'google-ai-pro-vs-free-limits-family-sharing': '對照免費版與付費方案的額度、模型能力與使用場景，決定該不該升級。',
  'notebooklm-complete-guide-2026': '掌握 NotebookLM 的來源管理、引用查核與研究整理做法，避免變成剪藏倉庫。',
  'one-person-company-ai-work-system': '用角色分工、時間切塊與清楚交付邊界，建立可穩定運作的一人工作系統。',
  'personal-knowledge-system-minimal': '用「收集、理解、輸出」最小可行系統把閱讀與筆記變成可用資產。',

  // === 7. 商業思考與經營決策 ===
  'analyze-company-strategy-public-info': '從收入、顧客、成本、投資、定價五條公開線索拆解企業取捨，看懂一家公司的商業策略。',
  'free-zero-price-business-models': '拆解免費策略背後的商業邏輯與邊界，避免免費用戶拖垮成本結構。',
  'how-ai-changes-cost-and-competition': '看懂 AI 如何壓低產製成本、推升信任成本，幫中小企業重新配置資源與優勢。',
  'mvp-validation-and-break-even-guide': '先用 3 個低成本付費訊號驗證需求，再用損益兩平公式算出打平門檻，避免白忙三個月。',
  'pricing-strategy-value-based-guide': '跳脫成本加價陷阱，用價值定價三法與三層價格錨點設計，守住 60% 以上毛利空間。',
  'sales-forecast-4-methods': '認識四種常見業績預估方法與假設條件，讓目標設定更有根據。',
  'why-business-exists-nine-questions': '從需求、價值創造與成本結構拆解商業模式，看懂一門生意為什麼能長期成立。',

  // === 8. 閱讀、學習、職涯與書籍導讀 ===
  'ai-era-skill-selection-generalist': '從工作與生活的實際需求出發，判斷 AI 時代哪些技能值得花時間學，用「遇到問題再學」的方式培養通用型能力，不再為了防範未來而盲目焦慮。',
  'almanack-of-naval-ravikant-book-notes': '提煉《納瓦爾寶典》專屬知識、三種槓桿與產品化自己，思考 AI 時代的個人複利。',
  'busy-without-progress-time-energy-priorities': '拆解每天很忙卻沒進展的來源，從重要性排序、不追求每件事滿分、區分時間與精力，到善用零碎時間與回應臨時需求，建立不依賴複雜工具的取捨原則。',
  'career-opportunity-cost-decision': '用 6 個評估維度、隱形成本試算與可逆性測試，理性判斷新 Offer 值不值得轉職。',
  'career-strategy-after-35': '35 歲後盤點可攜帶能力與職涯選項，在變動中保留主動權與安全邊際。',
  'deliberate-practice-knowledge-work': '把寫作、分析與提案拆成可重複練習的子技能，用回饋迴路與作品集累積實力。',
  'expert-secrets-book-notes': '拆解《專家機密》的新機會、頓悟橋、銷售漏斗與價值階梯，打通知識變現路徑。',
  'judgment-in-ai-era': '避開 AI 迎合偏誤並核對證據與代價，用 4 行字決策紀錄表鍛鍊獨立判斷力。',
  'laws-of-communication-book-notes': '從《溝通法則》提煉說服與傾聽的底層原則，轉化為職場提案、向上彙報與日常對話技巧。',
  'learn-new-field-with-ai-30-days': '用 AI 從陌生領域建立知識框架、以真實任務導向學習，並透過追問原理與實作檢核確認理解，不需綁定固定天數進度。',
  'self-media-without-quitting-second-option': '從不離職經營自媒體的實務經驗出發，拆解嘗試變現的時間成本、AI 帶來的門檻與競爭變化，以及收入之外的整理思緒與回饋價值，協助上班族評估工作之外的第二種可能性。',
  'senior-employees-ai-upskilling-strategy-not-replaced': '資深工作者面對 AI 變化時，把經驗轉化為問題定義與品質把關優勢。',
  'seven-habits-book-notes': '整理《與成功有約》七個習慣、四象限與情感帳戶，放進行銷與自媒體日常決策。',
  'side-hustle-no-results-continue-or-stop': '從收入以外的能力成長、讀者回饋與最初的起心動念出發，檢視副業或個人計畫是否偏離原本想要的生活，協助判斷在短期沒成果時該繼續投入還是果斷停損。',
  'storytelling-marketing-book-notes': '從《故事行銷》提煉情境、轉折與意義連結，讓訊息更容易被記住。',
  'traffic-pool-book-notes': '從《流量池》理解公域流量與私域留存的差異，建立可反覆觸及的資產。',
  'visible-thinking-book-notes': '拆解《看得見的高效思考》結構化與圖解方法，把腦中想法轉成好懂的視覺表達。',
  'what-i-didnt-learn-in-business-school': '從《不只是件白襯衫》提煉組織、五力分析、VRIO 與綜效，補足行銷人的策略視野。',
  'working-professional-self-study-guide': '依時間長短切分通勤、零碎與下班時段，建立上班族不用硬撐也能持續的自學節奏。',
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
      'ai-work-team-lesson-02',
      'ai-work-team-lesson-03',
      'ai-work-team-lesson-04',
      'ai-work-team-lesson-05',
      'ai-work-team-lesson-06',
      'ai-output-quality-check',
      'ai-work-efficiency-time-quality-cost',
      'claude-vs-chatgpt-proposal',
      'google-ai-pro-vs-free-limits-family-sharing',
    ],
    series: { name: '打造 AI 工作團隊', href: '/topics/work-ai/' },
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
      'marketing-positioning',
      'audience-is-not-a-label',
      'content-channel-trust-growth',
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
      'sales-forecast-4-methods',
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
    series: { name: 'SEO 從零開始（完整 7 章教學）', href: '/topics/marketing-brand/' },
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
      'senior-employees-ai-upskilling-strategy-not-replaced',
      'learn-new-field-with-ai-30-days',
      'ai-era-skill-selection-generalist',
      'side-hustle-no-results-continue-or-stop',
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
      'learn-new-field-with-ai-30-days',
      'busy-without-progress-time-energy-priorities',
      'ai-era-skill-selection-generalist',
    ],
  },
  {
    slug: 'book-guides',
    name: '書籍導讀',
    category: '職涯與思考',
    intro:
      '把商業、行銷、溝通與個人成長的好書，拆成在職者看得懂、用得上的觀念與行動線索。不用整本死啃，先挑一本對你現在最有啟發的開始。',
    articleIds: [
      'storytelling-marketing-book-notes',
      'traffic-pool-book-notes',
      'laws-of-communication-book-notes',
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
      'self-media-without-quitting-second-option',
      'side-hustle-no-results-continue-or-stop',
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
      'self-media-without-quitting-second-option',
      'threads-not-pro',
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
      'threads-monetize',
      'substack-taiwan-newsletter-guide',
      'one-person-company-ai-work-system',
    ],
    series: { name: '品牌與個人定位', href: '/topics/marketing-brand/' },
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
      'threads-no-traffic-diagnosis',
      'threads-monetize',
      'content-channel-trust-growth',
      'laws-of-communication-book-notes',
    ],
    series: { name: 'Threads 經營教學', href: '/topics/marketing-brand/' },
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
    tags?: string[];
    publishedDate?: Date;
  };
}

/**
 * 文章頁的主題延伸區塊改以四大主要分類為準，
 * 不再把舊版多層主題書櫃當成文章的主要導覽。
 */
export function getArticleTopicCluster(
  postId: string,
  categoryName: string | undefined,
  publishedPosts: MinimalPost[],
  excludeId?: string
): ArticleTopicCluster | undefined {
  if (!categoryName) return undefined;

  const theme = getThemeByName(categoryName);
  const currentPost = publishedPosts.find((post) => post.id === postId);
  if (!theme || !currentPost) return undefined;

  const currentTags = new Set((currentPost.data.tags ?? []).map((tag) => String(tag).trim()));
  const relatedPosts = publishedPosts
    .filter((post) => post.id !== postId && post.id !== excludeId && post.data.category === theme.name)
    .map((post) => {
      const sharedTags = (post.data.tags ?? []).filter((tag) => currentTags.has(String(tag).trim())).length;
      return { post, sharedTags };
    })
    .sort((a, b) =>
      b.sharedTags - a.sharedTags ||
      (b.post.data.publishedDate?.getTime() ?? 0) - (a.post.data.publishedDate?.getTime() ?? 0)
    )
    .slice(0, 2)
    .map(({ post }) => ({
      id: post.id,
      title: post.data.title,
      summary: articleOutcomes[post.id] || post.data.description,
      href: `/blog/${post.id}/`,
    }));

  return {
    pillarName: theme.name,
    pillarHref: topicUrl(theme.slug),
    pillarLead: theme.description,
    areaName: '主要分類',
    areaHref: '/topics/',
    relatedPosts,
  };
}
