# 全站文章完整盤點與內容健康度診斷報告

> **盤點基準日**：2026-12-02｜**目標網站**：`https://www.billy4select.com/`（`billy4select/virex1`）
> **盤點範圍**：`src/content/blog/` 全部文章（92 篇，0 篇草稿）及 `src/lib/`、`src/pages/`、`src/components/` 相關設定檔
> **後續修復狀態（2026-12-02）**：經使用者指示，本報告標出之 **24 篇分類／主題連結錯誤**、**6 篇書評日期倒置** 與 **`src/lib/themes.ts` 13 處脫鉤標題** 已批次修復完成並通過 `node tools/check-content.mjs`（0 致命錯誤）；下表保留初盤快照作為對照紀錄。

---

## 一、總覽摘要

### 1.1 規模與健康度快覽

- **文章總數**：**92 篇**（全部為 `draft: false`，無未發布草稿）
- **全站總字數（不含 frontmatter 與程式碼區塊）**：約 **276,891 字**（平均每篇 **3,010 字**，最短 766 字、最長 9,634 字）
- **OG 預覽圖覆蓋率**：**92 / 92 篇（100%）** 均已具備 `public/og/<slug>.png`
- **E-E-A-T 實測證據覆蓋率**：**56 / 92 篇（60.9%）** 具備 `testedAt`（36 篇未填，含書籍導讀、觀念型與 AI 工作團隊系列）
- **自動化腳本 `node tools/check-content.mjs` 現況**：**發現 24 個檔案共 48 項致命錯誤**（15 篇缺少 `category`、9 篇使用非四大領域 `category`、4 篇含舊版 `/topics/` 連結、20 篇缺連往四大主題頁連結），導致這 **24 篇文章目前無法顯示在四大主題頁與分類篩選結果中**。

### 1.2 各領域／分類分布

| 四大核心領域 | 實際可被篩選篇數（Frontmatter 合規） | 應歸屬總篇數（含缺漏／舊分類補齊後） | 占比（以 92 篇計） | 異常篇數 |
| --- | ---: | ---: | ---: | ---: |
| 工作方法與 AI | 20 篇 | 29 篇 | 31.5% | ⚠️ 9 篇 |
| 行銷與個人品牌 | 31 篇 | 42 篇 | 45.7% | ⚠️ 11 篇 |
| 商業與經營思考 | 9 篇 | 9 篇 | 9.8% | 0 篇 |
| 閱讀、學習與思考 | 8 篇 | 12 篇 | 13.0% | ⚠️ 4 篇 |
| **合計** | **68 篇** | **92 篇** | **100.0%** | **⚠️ 24 篇** |

> **關鍵發現**：`src/lib/themes.ts` 的 `getThemePosts()` 嚴格比對 `post.data.category === theme.name`，因此這 24 篇「缺 `category` 或使用舊版分類名」的文章（包含 `ai-work-start-guide`、`ai-work-team-lesson-01`~`06`、`seo-how-seo-works`、`threads-no-traffic-diagnosis` 等核心支柱文）目前在 `/topics/.../` 與 `/blog/?theme=...` 處於**隱形狀態**。

### 1.3 字數區間分布

| 字數區間（純文字估算） | 篇數 | 占比 | 定位說明 |
| --- | ---: | ---: | --- |
| `< 1,000 字`（偏薄短文） | 8 篇 | 8.7% | 建議優先檢視深化或與鄰近文章整併 |
| `1,000 – 1,499 字`（輕量實戰） | 24 篇 | 26.1% | 單點問題解法、工具比較或工作流模板 |
| `1,500 – 2,499 字`（標準長文） | 15 篇 | 16.3% | 結構完整的主力教學與診斷文 |
| `2,500 – 3,999 字`（深度指南） | 20 篇 | 21.7% | 旗艦教學、系統指南與高搜尋意圖長文 |
| `4,000 字以上`（重量級／書評） | 25 篇 | 27.2% | 深度書籍導讀、完整課程與入門總覽 |

### 1.4 最急需處理的 5 篇優先清單

| 優先序 | 文章（Slug） | 核心問題 | 建議處理動作 |
| :---: | --- | --- | --- |
| **01** | `ai-work-start-guide` | 四大主題入門旗艦文，卻同時出現 3 項致命錯：`category` 為舊名「AI 工作流程」、含無效連結 `/topics/ai-workflow/`、缺 `/topics/work-ai/` 主題連結；且 `themes.ts` 標題與摘要未同步 | 修正 `category` 為「工作方法與 AI」、將 `/topics/ai-workflow/` 改為 `/topics/work-ai/`，並同步 `src/lib/themes.ts` |
| **02** | `threads-no-traffic-diagnosis` | Threads 診斷主力文，但 `category` 為非標準「社群與 Threads 經營」、含舊版無效連結 `/topics/threads/`、缺 `/topics/marketing-brand/` 連結，且僅 1 篇站內入站連結 | 修正 `category` 為「行銷與個人品牌」、改連 `/topics/marketing-brand/`，並從 `threads-not-pro` / `threads-what-to-post` 補入站連結 |
| **03** | `ga4-bounce-rate-key-events-guide` & `gsc-crawled-not-indexed-fix` | 兩篇高搜尋意圖 SEO/數據長文同時使用非標準分類（「數據分析與 GA4」「搜尋引擎最佳化與 SEO」）、含無效 `/topics/seo/` 連結、缺 `/topics/marketing-brand/` 主題連結 | 批次將 `category` 改為「行銷與個人品牌」，將 `/topics/seo/` 修正為 `/topics/marketing-brand/` |
| **04** | `ai-work-team-lesson-01`（連帶 `02`–`06`） | 6 篇系列核心課全部缺少 `category` 與 `/topics/work-ai/` 連結（全系列在主題頁隱形）；且 `lesson-01/03/04` 改寫後與 `src/lib/themes.ts` 顯示的舊標題／切角矛盾 | 批次補上 `category: "工作方法與 AI"` 與主題頁內鏈，並同步更新 `src/lib/themes.ts` 與 `src/pages/start-here.astro` 的標題與摘要 |
| **05** | `ai-work-team-resources-glossary` | 全站唯一「零入站內鏈」孤島頁（`inbound = 0`），且字數僅 1,013 字 | 從 `ai-work-start-guide` 與 `ai-work-team-lesson-01`~`02` 補上指向名詞表的情境內鏈 |

---

## 二、全站 92 篇文章完整盤點表

> 依「四大核心領域（以應歸屬領域分組）→ Slug 字母順序」排列。字數為扣除 frontmatter 與程式碼區塊後的純文字估算（中文字數＋英文詞數）。

| # | 文章標題 | 網址／路徑 | 發布／更新日期 | 所屬領域／分類 | 字數估算 | 核心摘要（一句話） | 內容狀態／健康度標籤 |
| ---: | --- | --- | --- | --- | ---: | --- | --- |
| 01 | AI 分析客戶評論與留言：從上百則評論抓出真正值得改的方向 | `/blog/ai-batch-review-analysis/` | 2026-10-06<br>更新：2026-11-27 | 工作方法與 AI | 766 | 怎麼把大量評論，整理成可排序的改善清單。 | 篇幅偏薄(<1000字) |
| 02 | AI 寫廣告文案的 3 個常見問題：短文案還行，長文越寫越容易出錯 | `/blog/ai-copywriting-mistakes/` | 2026-04-19<br>更新：2026-11-27 | 工作方法與 AI | 1,777 | 從賣點提煉、餵真實受眾資料到修正 AI 長文案三大毛病的完整解法。 | 長青核心 |
| 03 | 會議與專案資料怎麼沉澱成知識庫？四欄模板與 AI 整理法 | `/blog/ai-knowledge-capture-meetings-projects/` | 2026-11-20<br>更新：2026-12-01 | 工作方法與 AI | 1,798 | 用四欄沉澱模板與三步 AI 整理流程，把會議與專案討論留成可查閱的脈絡。 | 主題重疊／需分工 |
| 04 | AI 產出怎麼檢查才不出包？交付四道關卡、資安 5 底線與數據防誤判清單 | `/blog/ai-output-quality-check/` | 2026-11-20<br>更新：2026-11-30 | 工作方法與 AI | 2,705 | 交付前四道審核關卡、去 AI 味編輯三動作，以及主管週報實戰流程。 | 長青核心 |
| 05 | 上班族 AI 入門（2027）：如何把 AI 用進日常工作？從一件麻煩事開始 | `/blog/ai-work-start-guide/` | 2026-12-02<br>更新：2026-12-03 | ⚠️ AI 工作流程（應歸：工作方法與 AI） | 3,720 | 用「選任務、給背景、設分工、查產出」四步驟建立可重複使用的日常 AI 工作法。 | 非標準分類(致命)、舊版主題連結(致命)、需補主題頁內鏈(致命)、主題重疊／需分工 |
| 06 | 怎麼開始用 AI 工作？從 ChatGPT 問出第一個問題開始 | `/blog/ai-work-team-lesson-01/` | 2026-10-08 | ⚠️ 缺漏（應歸：工作方法與 AI） | 4,513 | 用「花時間／可標準化／錯誤可承受」三指標挑出最適合先交給 AI 的工作。 | 缺分類(致命)、需補主題頁內鏈(致命)、主題重疊／需分工 |
| 07 | 免費 AI 工具推薦與比較：ChatGPT、Gemini、Claude、Grok、Perplexity 怎麼選？ | `/blog/ai-work-team-lesson-02/` | 2026-10-10 | ⚠️ 缺漏（應歸：工作方法與 AI） | 3,885 | 依任務需求與風險等級挑選免費 AI 工具，不盲目訂閱多套重疊方案。 | 缺分類(致命)、需補主題頁內鏈(致命) |
| 08 | AI 角色分工怎麼設？讓 AI 訪問你，建立適合自己的工作角色 | `/blog/ai-work-team-lesson-03/` | 2026-10-12 | ⚠️ 缺漏（應歸：工作方法與 AI） | 4,365 | 替單一 AI 任務寫出角色、邊界與交付格式，讓輸出穩定可預期。 | 缺分類(致命)、需補主題頁內鏈(致命) |
| 09 | AI 背景說明書怎麼寫？用 AI 訪談建立數位分身，讓 AI 理解你的思考與決策 | `/blog/ai-work-team-lesson-04/` | 2026-10-14 | ⚠️ 缺漏（應歸：工作方法與 AI） | 4,474 | 把個人脈絡、偏好與禁忌整理成工作背景檔，減少每次重下指令的成本。 | 缺分類(致命)、需補主題頁內鏈(致命) |
| 10 | 多個 AI 工具怎麼協作？從工作交接到跨 AI 接力的實際做法 | `/blog/ai-work-team-lesson-05/` | 2026-10-16 | ⚠️ 缺漏（應歸：工作方法與 AI） | 3,684 | 把多個 AI 步驟串成可交接的流程，並清楚標記每個節點的人工檢查點。 | 缺分類(致命)、需補主題頁內鏈(致命) |
| 11 | AI 工作流怎麼測試與優化？從實際錯誤找原因，讓 AI 修正工作規範 | `/blog/ai-work-team-lesson-06/` | 2026-10-19 | ⚠️ 缺漏（應歸：工作方法與 AI） | 4,202 | 用試跑紀錄與退回原因持續微調流程，建立真正能長期運作的 AI 工作習慣。 | 缺分類(致命)、需補主題頁內鏈(致命) |
| 12 | AI 常用名詞白話字典：Prompt、幻覺、上下文視窗與工作流一次看懂 | `/blog/ai-work-team-resources-glossary/` | 2026-11-24 | 工作方法與 AI | 1,013 | 用日常工作情境白話看懂 Prompt、幻覺、上下文視窗、Agent 等 15 個常用 AI 名詞。 | 零入站孤島 |
| 13 | 職場 AI Prompt 指令範本庫：研究、寫作、會議與客服可直接複製 | `/blog/ai-work-team-resources-prompts/` | 2026-11-24 | 工作方法與 AI | 1,394 | 可直接複製調整的日常研究、寫作、會議與整理提示詞範本庫。 | 長青核心 |
| 14 | AI 工作流程模板大全：13 組可直接複製的 AI 提示詞 | `/blog/ai-work-team-resources-templates/` | 2026-10-20 | ⚠️ 缺漏（應歸：工作方法與 AI） | 6,687 | 取得 13 份可直接複製的背景說明書、七欄位交接摘要與交付品質檢查空白模板。 | 缺分類(致命)、需補主題頁內鏈(致命) |
| 15 | AI 內容與行銷產製工作流：長文大綱、社群貼文、電子報與視覺企劃模板 | `/blog/ai-work-team-workflows-content-creation/` | 2026-11-24<br>更新：2026-11-30 | 工作方法與 AI | 1,394 | 從選題、大綱、初稿到社群改寫的內容產製工作流與人工審稿清單。 | 長青核心 |
| 16 | AI 客戶溝通與客服工作流：詢問回覆、跟進郵件、客訴分類與 FAQ 模板 | `/blog/ai-work-team-workflows-customer-reply/` | 2026-11-24<br>更新：2026-11-30 | 工作方法與 AI | 1,150 | 安全可控的客戶詢問回覆、跟進郵件、客訴分類與 FAQ 生成模板。 | 長青核心 |
| 17 | AI 市場研究、訪談整理與簡報提案工作流：角色分工、Prompt 與實戰模板 | `/blog/ai-work-team-workflows-market-research/` | 2026-11-24<br>更新：2026-11-30 | 工作方法與 AI | 1,056 | 市場調查、競品掃描、客戶訪談整理到提案簡報架構的完整工作流。 | 長青核心 |
| 18 | AI 會議與專案管理工作流：議程、會議紀錄、進度追蹤、週報與 SOP 模板 | `/blog/ai-work-team-workflows-meeting-notes/` | 2026-11-24<br>更新：2026-12-01 | 工作方法與 AI | 1,261 | 從會前議程、會後決策紀錄、專案進度追蹤到週報與 SOP 的全週期模板。 | 主題重疊／需分工 |
| 19 | Claude 簡報演練：提案前用「反對意見模擬」壓力測試客戶簡報 | `/blog/claude-objection-simulation/` | 2026-04-15<br>更新：2026-11-27 | 工作方法與 AI | 833 | 用 AI 模擬客戶或利害關係人的反對意見，提前補齊提案盲點與證據。 | 篇幅偏薄(<1000字) |
| 20 | Claude vs ChatGPT 怎麼選（2027）？寫提案與長文實測比較 | `/blog/claude-vs-chatgpt-proposal/` | 2026-04-20<br>更新：2026-11-27 | 工作方法與 AI | 1,911 | 比較 Claude 與 ChatGPT 在長文梳理、結構拆解與提案草擬上的實際差異。 | 時效敏感／定期覆核 |
| 21 | Google AI Pro（Gemini）值得買嗎（2027）？費用與額度實測 | `/blog/google-ai-pro-vs-free-limits-family-sharing/` | 2026-11-27<br>更新：2026-11-28 | 工作方法與 AI | 4,375 | 對照免費版與付費方案的額度、模型能力與使用場景，決定該不該升級。 | 時效敏感／定期覆核 |
| 22 | 中階主管轉型 AI 策展人的三個階段：從執行監督到策略槓桿 | `/blog/middle-manager-transition-to-ai-curator-3-stages/` | 2026-03-15<br>更新：2026-12-01 | 工作方法與 AI | 1,244 | 從個人省時、團隊標準到資訊策展的三個階段，把經驗轉化為判斷與決策槓桿。 | 主題重疊／需分工 |
| 23 | NotebookLM 教學（2027）：功能實測、提問指令與知識庫 | `/blog/notebooklm-complete-guide-2026/` | 2026-04-23<br>更新：2026-11-27 | 工作方法與 AI | 3,489 | 掌握 NotebookLM 的來源管理、引用查核與研究整理做法，避免變成剪藏倉庫。 | 時效敏感／定期覆核、主題重疊／需分工 |
| 24 | NotebookLM PDF 讀不到？免費 OCR 轉換法與常見問題排錯 | `/blog/notebooklm-problems-solutions/` | 2026-04-10<br>更新：2026-11-27 | 工作方法與 AI | 3,404 | 針對 NotebookLM 常見的來源限制、摘要失真與整理卡點提供解法。 | 時效敏感／定期覆核 |
| 25 | NotebookLM vs Claude（2027）：內部文件與報告怎麼分工？ | `/blog/notebooklm-vs-claude-internal-docs/` | 2026-04-22<br>更新：2026-11-27 | 工作方法與 AI | 1,381 | 比較 NotebookLM 與 Claude 處理內部文件與報告的強項，建立跨工具分工流程。 | 時效敏感／定期覆核、主題重疊／需分工 |
| 26 | NotebookLM vs Notion AI（2027）：知識庫怎麼選？ | `/blog/notebooklm-vs-notion-ai-knowledge-base/` | 2026-04-21<br>更新：2026-11-27 | 工作方法與 AI | 1,410 | 釐清 NotebookLM（研究消化）與 Notion（結構沉澱）的分工與搭配方式。 | 時效敏感／定期覆核、主題重疊／需分工 |
| 27 | NotebookLM 職場應用：做研究、讀財報，把資料拆成自己的判斷 | `/blog/notebooklm-workplace-research/` | 2026-04-24<br>更新：2026-11-27 | 工作方法與 AI | 1,049 | 把會議逐字稿、報告與參考資料放進 NotebookLM 做快速交叉比對與研究。 | 主題重疊／需分工 |
| 28 | 一人公司怎麼運作？從 AI 協作、工作流程到時間管理（2027） | `/blog/one-person-company-ai-work-system/` | 2026-10-24 | ⚠️ 缺漏（應歸：工作方法與 AI） | 5,187 | 用角色分工、時間切塊與清楚交付邊界，建立可穩定運作的一人工作系統。 | 缺分類(致命)、需補主題頁內鏈(致命) |
| 29 | 極簡個人知識管理系統：別再讓筆記變成數位垃圾場，用 3 個步驟建立會產出的第二大腦 | `/blog/personal-knowledge-system-minimal/` | 2026-04-12<br>更新：2026-12-02 | 工作方法與 AI | 2,155 | 用「收集、理解、輸出」最小可行系統把閱讀與筆記變成可用資產。 | 主題重疊／需分工 |
| 30 | 廣告預算怎麼分配？新客與再行銷比例、自動化投放的預算邏輯（2027） | `/blog/ad-budget-new-vs-returning/` | 2026-03-11<br>更新：2026-11-27 | 行銷與個人品牌 | 1,171 | 區分新客獲取與舊客回購的預算邏輯，避免把回購紅利誤判成投放成效。 | 長青核心 |
| 31 | 廣告疲勞怎麼辦？頻次多高要換素材？FB／Meta 受眾飽和判斷 | `/blog/ad-fatigue-frequency-creative-rotation/` | 2026-04-18<br>更新：2026-12-02 | 行銷與個人品牌 | 2,206 | 看懂 Meta 廣告頻次與受眾飽和訊號，建立有依據的素材輪替與止血節奏。 | 時效敏感／定期覆核、主題重疊／需分工 |
| 32 | 廣告成效報告怎麼寫？給老闆看的週報，直接講轉換率與下一步 | `/blog/ad-performance-reporting-stakeholders/` | 2026-03-25<br>更新：2026-11-27 | 行銷與個人品牌 | 910 | 把複雜廣告報表整理成主管看得懂的週報，直接聚焦轉換率、瓶頸與下一步。 | 篇幅偏薄(<1000字) |
| 33 | 廣告沒效果、有流量沒轉單怎麼辦？用轉換率與 GA4 跳出率排查卡點 | `/blog/ads-not-working-diagnosis/` | 2023-05-09<br>更新：2026-11-27 | 行銷與個人品牌 | 960 | 廣告有花錢卻沒轉換時，依受眾、素材、到達頁與商品 offer 依序排查。 | 篇幅偏薄(<1000字)、主題重疊／需分工 |
| 34 | 目標客群要廣還是窄？利基市場 vs 大眾市場，先看市場、差異化與資源 | `/blog/audience-broad-or-focused/` | 2023-04-13<br>更新：2026-12-01 | 行銷與個人品牌 | 1,461 | 從市場需求、競爭差異與資源三維度，判斷目標客群該收斂在利基還是擴大。 | 需補內部連結、主題重疊／需分工 |
| 35 | 目標客群 TA 怎麼找？受眾分析從情境、任務與替代方案開始 | `/blog/audience-is-not-a-label/` | 2026-11-20<br>更新：2026-11-27 | 行銷與個人品牌 | 2,826 | 從情境、任務、障礙、替代方案到五個低成本市場需求實測驗證。 | 主題重疊／需分工 |
| 36 | 內容行銷、通路到品牌信任：曝光之後，關係如何延續 | `/blog/content-channel-trust-growth/` | 2026-11-20<br>更新：2026-11-26 | 行銷與個人品牌 | 1,261 | 把單篇內容、社群互動與長期通路串起來，讓信任隨時間複利。 | 長青核心 |
| 37 | 知識變現怎麼做（2027）？從現有專業開始，找到第一個願意付費的客戶 | `/blog/content-to-product-knowledge-business/` | 2026-10-22 | ⚠️ 缺漏（應歸：行銷與個人品牌） | 4,878 | 從真實被反覆問到的問題出發，把經驗整理成可交付的知識產品或服務。 | 缺分類(致命)、需補主題頁內鏈(致命) |
| 38 | CTR 點擊率、ROAS 多少算好？廣告基準與 A/B 測試判斷 | `/blog/ctr-benchmarks-what-counts-as-good/` | 2023-04-18<br>更新：2026-11-27 | 行銷與個人品牌 | 1,959 | 拆解 CTR、ROAS 基準該怎麼比，並用 A/B 測試邏輯判斷數據是否真的有效。 | 長青核心 |
| 39 | 數位行銷是什麼？入門先從消費者決策理解需求、通路與訊息 | `/blog/digital-marketing-basics/` | 2023-03-14<br>更新：2026-11-26 | 行銷與個人品牌 | 1,592 | 從消費者發現需求、比較選項到下單的決策路徑，理解數位行銷的通路與資源分配。 | 長青核心 |
| 40 | 網站權重（DA／DR）是什麼？別把第三方分數當 Google 評分 | `/blog/domain-authority-guide/` | 2023-03-27<br>更新：2026-11-27 | 行銷與個人品牌 | 814 | 理解網域權重與搜尋排名的真實關聯，不被第三方分數誤導優化方向。 | 篇幅偏薄(<1000字) |
| 41 | 《專家機密》重點整理與心得：銷售漏斗、價值階梯與知識變現 | `/blog/expert-secrets-book-notes/` | 2026-11-28<br>更新：2026-11-27 | 行銷與個人品牌 | 9,634 | 拆解《專家機密》的新機會、頓悟橋、銷售漏斗與價值階梯，打通知識變現路徑。 | 更新日早於發布日 |
| 42 | FB／Meta 廣告越來越貴怎麼辦（2027）？拆解成本結構與改善順序 | `/blog/facebook-ads-cost-rising/` | 2023-06-06<br>更新：2026-11-27 | 行銷與個人品牌 | 1,836 | 拆解 FB／Meta 廣告成本上升的結構原因，排出從素材、受眾到頁面轉換的改善順序。 | 時效敏感／定期覆核、主題重疊／需分工 |
| 43 | 免費 SEO 工具推薦：GSC、GA4 搭配 AI，先把網站看懂 | `/blog/free-seo-tools/` | 2026-10-30 | ⚠️ 缺漏（應歸：行銷與個人品牌） | 5,457 | 用 Search Console、GA4 與免費工具建立日常搜尋與流量檢核習慣。 | 缺分類(致命)、需補主題頁內鏈(致命) |
| 44 | GA4 跳出率怎麼看？計算方式、正常值與改善方法，附重要事件設定教學 | `/blog/ga4-bounce-rate-key-events-guide/` | 2026-12-02<br>更新：2026-12-03 | ⚠️ 數據分析與 GA4（應歸：行銷與個人品牌） | 4,414 | 用每週 10 分鐘 GA4 診斷流程，靠跳出率與重要事件交叉比對找出流量或頁面瓶頸。 | 非標準分類(致命)、舊版主題連結(致命)、需補主題頁內鏈(致命)、時效敏感／定期覆核 |
| 45 | SEO 文章沒收錄怎麼辦？GSC 未建立索引、沒排名與流量診斷教學 | `/blog/gsc-crawled-not-indexed-fix/` | 2026-12-02<br>更新：2026-12-03 | ⚠️ 搜尋引擎最佳化與 SEO（應歸：行銷與個人品牌） | 3,735 | 排查「已探索未建立索引」與「已檢索未建立索引」常見原因並排出修復順序。 | 非標準分類(致命)、舊版主題連結(致命)、需補主題頁內鏈(致命)、時效敏感／定期覆核 |
| 46 | IG 洞察報告怎麼看（2027）？6 個指標與 3 步驟診斷 | `/blog/ig-insights-report-guide/` | 2026-04-07<br>更新：2026-12-02 | 行銷與個人品牌 | 2,621 | 聚焦 IG 洞察後台真正影響決策的 6 個指標與 3 步驟診斷順序，避開誤讀陷阱。 | 時效敏感／定期覆核 |
| 47 | 網紅合作怎麼評估？曝光型 vs 導購型 KOL，別搞錯任務目標 | `/blog/influencer-marketing-next-step/` | 2023-05-16<br>更新：2026-11-27 | 行銷與個人品牌 | 1,043 | 區分曝光型與導購型 KOL 的任務目標，避免用錯指標評估網紅合作成效。 | 長青核心 |
| 48 | 自學行銷怎麼學？零基礎先從理解生意、顧客與數據開始 | `/blog/learn-marketing-roadmap/` | 2026-10-29 | ⚠️ 缺漏（應歸：行銷與個人品牌） | 4,336 | 零基礎自學行銷的五階段順序，先打底層判斷再學工具與投放。 | 缺分類(致命)、需補主題頁內鏈(致命) |
| 49 | ROAS 計算公式與行銷計算機：損益平衡與 6 大指標換算 | `/blog/marketing-calculator/` | 2023-04-24<br>更新：2026-11-27 | 行銷與個人品牌 | 2,789 | 快速試算轉換率、客單價與獲客成本對營收的影響，看清數字背後的槓桿。 | 長青核心 |
| 50 | 業績掉了先查哪一段？四段乘法診斷＋90 天修復行動計畫 | `/blog/marketing-diagnosis/` | 2026-11-20<br>更新：2026-11-30 | 行銷與個人品牌 | 1,315 | 把業績下滑拆解成四段乘法並搭配 90 天三階段修復節奏，找出真正掉的那一段。 | 主題重疊／需分工 |
| 51 | 行銷指標有哪些（2027）？只追 5 個影響決策的數字 | `/blog/marketing-metrics-2026-what-to-track/` | 2026-05-04 | 行銷與個人品牌 | 1,433 | 挑出真正能指導決策的指標，避免在虛榮數字與複雜報表裡迷失。 | 時效敏感／定期覆核、主題重疊／需分工 |
| 52 | 行銷與個人品牌新手入門（2027）：從目標開始，找到適合自己的經營方式 | `/blog/marketing-personal-brand-start-guide/` | 2026-12-02<br>更新：2026-12-03 | 行銷與個人品牌 | 4,281 | 先判斷自己在哪個階段，再照 3 階段閱讀順序系統性建立行銷與個人品牌基礎。 | 長青核心 |
| 53 | 品牌定位怎麼做？從品類與競品比較，找到顧客記住你的理由 | `/blog/marketing-positioning/` | 2026-11-20<br>更新：2026-11-30 | 行銷與個人品牌 | 1,106 | 從品類與替代方案切入，找到讓顧客一眼記住的品牌與個人定位。 | 長青核心 |
| 54 | 行銷團隊怎麼分工？3 人小團隊也能跑完整條漏斗的編制分法 | `/blog/marketing-team-roles/` | 2026-04-12 | 行銷與個人品牌 | 947 | 看懂行銷團隊常見角色分工與協作介面，一人做事也能借鏡清楚的職責切分。 | 篇幅偏薄(<1000字) |
| 55 | 個人品牌怎麼做才有效（2027）？從喜歡分享的事開始，找到真正的受眾 | `/blog/personal-brand-trust-not-reach/` | 2026-10-26 | ⚠️ 缺漏（應歸：行銷與個人品牌） | 3,283 | 在工作之餘靠一致觀點與真實經驗累積信任，比盲目追求單篇觸及更長久。 | 缺分類(致命)、需補主題頁內鏈(致命)、主題重疊／需分工 |
| 56 | 搜尋意圖是什麼？4 種類型與判斷方法，先看搜尋者要完成什麼事 | `/blog/search-intent-guide/` | 2023-04-11<br>更新：2026-11-26 | 行銷與個人品牌 | 1,452 | 判斷搜尋者背後的真實任務與頁面型態，避免寫出沒人想點的文章。 | 長青核心 |
| 57 | 自媒體第一個月做什麼（2027）？先找到初心，再拆解第一個行動 | `/blog/self-media-first-month-positioning-or-posting/` | 2026-12-02<br>更新：2026-12-03 | ⚠️ 自媒體與個人品牌（應歸：行銷與個人品牌） | 3,808 | 自媒體第一個月先求穩定輸出還是先打磨定位？給出務實的起步順序。 | 非標準分類(致命)、主題重疊／需分工 |
| 58 | SEO 是什麼？用圖書館理解爬取、索引、排序與搜尋結果呈現 | `/blog/seo-how-seo-works/` | 2026-10-31 | ⚠️ 缺漏（應歸：行銷與個人品牌） | 4,280 | 看懂搜尋引擎爬取、索引、排序與呈現四階段，分清技術問題與內容問題。 | 缺分類(致命)、需補主題頁內鏈(致命)、主題重疊／需分工 |
| 59 | SEO 內部連結怎麼做？用主題集群把網站權重集中到核心頁面 | `/blog/seo-internal-links/` | 2026-11-20<br>更新：2026-11-30 | 行銷與個人品牌 | 1,055 | 用主題集群與自然內鏈把單篇文章串成互相拉抬權重的內容網絡。 | 長青核心 |
| 60 | 關鍵字怎麼找？從購買前的煩惱挖，不要從工具清單挑 | `/blog/seo-keywords/` | 2026-11-20<br>更新：2026-11-30 | 行銷與個人品牌 | 1,055 | 從受眾問題與長尾情境出發建立關鍵字清單，而不是只盯著工具搜尋量數字。 | 長青核心 |
| 61 | SEO 文章結構怎麼寫？標題、首段、H2、圖片與 On-Page 六項檢查 | `/blog/seo-on-page/` | 2026-11-20<br>更新：2026-11-30 | 行銷與個人品牌 | 1,029 | 掌握標題前 30 字、首段承諾、H2 架構與內外鏈配置，讓文章結構清楚好讀。 | 長青核心 |
| 62 | SEO 自學怎麼開始？先理解 Google 原理，再從用戶搜尋需求開始 | `/blog/seo-self-study-guide/` | 2026-10-31 | ⚠️ 缺漏（應歸：行銷與個人品牌） | 4,109 | 依 5 階段順序與 30 天四週行動表，從零系統性自學 SEO 並盯住每週 3 個關鍵指標。 | 缺分類(致命)、需補主題頁內鏈(致命)、主題重疊／需分工 |
| 63 | 《故事行銷》重點整理與心得：怎麼用好故事拉高商品價值與文案說服力？ | `/blog/storytelling-marketing-book-notes/` | 2026-11-30<br>更新：2026-11-27 | 行銷與個人品牌 | 6,080 | 從《故事行銷》提煉情境、轉折與意義連結，讓訊息更容易被記住。 | 更新日早於發布日 |
| 64 | Substack 台灣怎麼用（2027）？適合誰經營、如何累積讀者與收費限制 | `/blog/substack-taiwan-newsletter-guide/` | 2026-12-02<br>更新：2026-12-03 | ⚠️ 內容與電子報經營（應歸：行銷與個人品牌） | 3,966 | 了解 Substack 經營與電子報留存做法，把公域讀者慢慢接進私域關係。 | 非標準分類(致命)、需補主題頁內鏈(致命)、時效敏感／定期覆核 |
| 65 | Threads 發文頻率、留言互動與自然變現：從穩定更新到不推銷導流 | `/blog/threads-monetize/` | 2026-11-19<br>更新：2026-11-30 | 行銷與個人品牌 | 2,137 | 在建立足夠信任與真實需求後，把內容互動順理成章接上電子報、諮詢或產品。 | 長青核心 |
| 66 | Threads 沒流量怎麼辦？從內容定位、受眾到互動，找出流量低的原因 | `/blog/threads-no-traffic-diagnosis/` | 2026-12-02<br>更新：2026-12-03 | ⚠️ 社群與 Threads 經營（應歸：行銷與個人品牌） | 3,207 | 用症狀對照表判斷 Threads 卡在哪個階段，再用 5 個原因與兩週排查法逐項修正。 | 非標準分類(致命)、舊版主題連結(致命)、需補主題頁內鏈(致命)、時效敏感／定期覆核 |
| 67 | Threads 新手入門與定位指南：不靠專家頭銜也能開始（含人設與 IG 分工） | `/blog/threads-not-pro/` | 2026-11-19<br>更新：2026-12-01 | 行銷與個人品牌 | 2,466 | 卸下「一定要像專家才敢發」的包袱，用真實觀察與對話感開始在 Threads 輸出。 | 主題重疊／需分工 |
| 68 | Threads 要發什麼？10 個選題切入點、對話感寫法與三步互動公式 | `/blog/threads-what-to-post/` | 2026-11-19<br>更新：2026-11-30 | 行銷與個人品牌 | 2,364 | 建立日常觀察、經驗拆解與提問互動的選題庫，不再每天對著空白框發呆。 | 長青核心 |
| 69 | 《流量池》重點整理與心得：楊飛談獲客、裂變、留存到品牌私域 | `/blog/traffic-pool-book-notes/` | 2026-11-29<br>更新：2026-11-27 | 行銷與個人品牌 | 7,327 | 從《流量池》理解公域流量與私域留存的差異，建立可反覆觸及的資產。 | 更新日早於發布日 |
| 70 | 網站速度怎麼檢查？PageSpeed Insights 與 Core Web Vitals 看卡點 | `/blog/website-speed-seo-checks/` | 2026-05-04<br>更新：2026-12-02 | 行銷與個人品牌 | 2,206 | 用行動版體驗、載入效能與基礎技術檢核排除拖累搜尋表現的瓶頸。 | 長青核心 |
| 71 | 有說服力的文章怎麼寫？從具體故事切入、用邏輯證據站穩的寫法 | `/blog/writing-persuasion-logic/` | 2023-04-06<br>更新：2026-11-30 | 行銷與個人品牌 | 1,331 | 把觀點、證據與反例串成有說服力的論述結構，讓文章更有份量。 | 長青核心 |
| 72 | 如何分析一家公司？用公開資訊看懂商業策略與企業的選擇 | `/blog/analyze-company-strategy-public-info/` | 2026-11-20<br>更新：2026-12-02 | 商業與經營思考 | 2,028 | 從收入、顧客、成本、投資、定價五條線索看策略。 | 長青核心 |
| 73 | 商業思考入門：從品牌如何賣東西，學會如何行銷自己 | `/blog/business-thinking-start-guide/` | 2026-12-02<br>更新：2026-12-03 | 商業與經營思考 | 3,027 | 用四個核心問題看懂一門生意如何成立，也看懂怎麼替自己建立市場定位。 | 長青核心 |
| 74 | 《免費！揭開零定價的獲利祕密》重點整理與心得：四種免費商業模式解析 | `/blog/free-zero-price-business-models/` | 2026-11-25<br>更新：2026-11-27 | 商業與經營思考 | 5,351 | 拆解免費策略背後的商業邏輯與邊界，避免免費用戶拖垮成本結構。 | 長青核心 |
| 75 | AI 改變商業模式：哪些成本與競爭優勢正在改變？中小企業怎麼看 | `/blog/how-ai-changes-cost-and-competition/` | 2026-11-20<br>更新：2026-11-29 | 商業與經營思考 | 1,118 | 看懂 AI 如何壓低產製成本、推升信任成本，幫中小企業重新配置資源與優勢。 | 需補內部連結 |
| 76 | MVP 驗證與損益兩平計算：怎麼測產品需求、付費意願與回本門檻？ | `/blog/mvp-validation-and-break-even-guide/` | 2026-12-02<br>更新：2026-12-03 | 商業與經營思考 | 3,349 | 先用 3 個低成本付費訊號驗證需求，再用損益兩平公式算出打平門檻，避免白忙三個月。 | 長青核心 |
| 77 | 產品定價策略怎麼訂？成本、競爭與價值定價比較與實戰建議 | `/blog/pricing-strategy-value-based-guide/` | 2026-12-02<br>更新：2026-12-03 | 商業與經營思考 | 3,224 | 跳脫成本加價陷阱，用價值定價三法與三層價格錨點設計，守住 60% 以上毛利空間。 | 長青核心 |
| 78 | 業績預估怎麼做？4 種營收預估方法、公式與可直接套用的試算範例 | `/blog/sales-forecast-4-methods/` | 2026-04-25<br>更新：2026-12-02 | 商業與經營思考 | 2,083 | 認識四種常見業績預估方法與假設條件，讓目標設定更有根據。 | 長青核心 |
| 79 | 《不只是件白襯衫》重點整理與心得：商學院沒教的策略實戰與行銷判斷 | `/blog/what-i-didnt-learn-in-business-school/` | 2026-11-26<br>更新：2026-11-27 | 商業與經營思考 | 6,639 | 從《不只是件白襯衫》提煉組織、五力分析、VRIO 與綜效，補足行銷人的策略視野。 | 長青核心 |
| 80 | 商業模式怎麼分析？從需求、價值與成本看一門生意為什麼成立 | `/blog/why-business-exists-nine-questions/` | 2026-11-20<br>更新：2026-11-27 | 商業與經營思考 | 2,100 | 從需求、價值創造與成本結構拆解商業模式，看懂一門生意為什麼能長期成立。 | 長青核心 |
| 81 | 《納瓦爾寶典》重點整理與心得：專屬知識、三種槓桿，怎麼放大個人價值？ | `/blog/almanack-of-naval-ravikant-book-notes/` | 2026-11-28<br>更新：2026-11-27 | 閱讀、學習與思考 | 8,723 | 提煉《納瓦爾寶典》專屬知識、三種槓桿與產品化自己，思考 AI 時代的個人複利。 | 更新日早於發布日 |
| 82 | 轉職機會成本怎麼評估（2027）？新工作值得去嗎？先比較現況與生活代價 | `/blog/career-opportunity-cost-decision/` | 2026-12-02<br>更新：2026-12-03 | ⚠️ 職涯與生活決策（應歸：閱讀、學習與思考） | 4,090 | 用 6 個評估維度、隱形成本試算與可逆性測試，理性判斷新 Offer 值不值得轉職。 | 非標準分類(致命)、主題重疊／需分工 |
| 83 | 35 歲職涯規劃怎麼做（2027）？中年轉職前，先想清楚家庭、風險與市場價值 | `/blog/career-strategy-after-35/` | 2026-10-28 | ⚠️ 缺漏（應歸：閱讀、學習與思考） | 6,211 | 35 歲後盤點可攜帶能力與職涯選項，在變動中保留主動權與安全邊際。 | 缺分類(致命)、需補主題頁內鏈(致命)、主題重疊／需分工 |
| 84 | 知識工作如何刻意練習？寫作與提案從回饋迴路到作品集 | `/blog/deliberate-practice-knowledge-work/` | 2026-11-20 | 閱讀、學習與思考 | 937 | 把寫作、分析與提案拆成可重複練習的子技能，用回饋迴路與作品集累積實力。 | 篇幅偏薄(<1000字) |
| 85 | AI 時代如何培養判斷力？從問題、證據到後果的決策訓練 | `/blog/judgment-in-ai-era/` | 2026-11-20<br>更新：2026-11-29 | 閱讀、學習與思考 | 1,285 | 避開 AI 迎合偏誤並核對證據與代價，用 4 行字決策紀錄表鍛鍊獨立判斷力。 | 長青核心 |
| 86 | 《溝通的黃金法則》重點整理與心得：麥斯威爾 16 項溝通法則與職場應用 | `/blog/laws-of-communication-book-notes/` | 2026-11-27<br>更新：2026-11-27 | 閱讀、學習與思考 | 7,834 | 把溝通與說服的底層原則轉化為日常提案、彙報與對話技巧。 | 更新日早於發布日 |
| 87 | 用 AI 學新領域：從陌生到能交付的 30 天學習計畫 | `/blog/learn-new-field-with-ai-30-days/` | 2026-11-20 | 閱讀、學習與思考 | 805 | 用 30 天節奏搭配 AI 拆解陌生領域，從看懂名詞走到能做出小成果。 | 篇幅偏薄(<1000字) |
| 88 | 讀書總是記不住？從閱讀、思考到輸出，找到適合自己的讀書方法 | `/blog/learning-thinking-start-guide/` | 2026-12-02<br>更新：2026-12-03 | ⚠️ 學習與成長思考（應歸：閱讀、學習與思考） | 3,937 | 用「輸入、整理、輸出、判斷」四步驟，把讀過的書與筆記轉化為帶得走的能力。 | 非標準分類(致命) |
| 89 | AI 會取代我的工作嗎？資深員工不被取代的能力與重新定位方法 | `/blog/senior-employees-ai-upskilling-strategy-not-replaced/` | 2026-04-10 | 閱讀、學習與思考 | 3,871 | 資深工作者面對 AI 變化時，把經驗轉化為問題定義與品質把關優勢。 | 主題重疊／需分工 |
| 90 | 《與成功有約》重點整理與心得：高效能人士的七個習慣與職場實戰 | `/blog/seven-habits-book-notes/` | 2026-11-27<br>更新：2026-11-27 | 閱讀、學習與思考 | 9,150 | 整理《與成功有約》七個習慣、四象限與情感帳戶，放進行銷與自媒體日常決策。 | 更新日早於發布日 |
| 91 | 《看得見的高效思考》重點整理與心得：劉奕酉教你把想法變成好懂的視覺表達 | `/blog/visible-thinking-book-notes/` | 2026-11-26<br>更新：2026-11-27 | 閱讀、學習與思考 | 5,904 | 拆解《看得見的高效思考》結構化與圖解方法，把腦中想法轉成好懂的視覺表達。 | 長青核心 |
| 92 | 上班族自學怎麼安排？從解決問題開始，比硬排學習時間更重要 | `/blog/working-professional-self-study-guide/` | 2026-12-02<br>更新：2026-12-03 | ⚠️ 學習與成長思考（應歸：閱讀、學習與思考） | 2,803 | 依時間長短切分通勤、零碎與下班時段，建立上班族不用硬撐也能持續的自學節奏。 | 非標準分類(致命) |

---

## 三、診斷與優化建議

### 3.1 主題重疊與內部連結機會

全站文章矩陣（Pillar × MatrixRole）架構完整，但有以下 **6 組高度相關或角度重疊的文章群**，建議明確區分「起點篇 vs. 進階篇」並強化雙向互導，以及修復 3 篇連結薄弱文章：

| 組別 | 相關文章（Slug） | 重疊／關聯原因 | 具體建議（分工／互導） |
| --- | --- | --- | --- |
| **A. AI 起步入門** | `ai-work-start-guide` vs. `ai-work-team-lesson-01` | 兩篇都在回答「上班族怎麼開始用 AI」且改寫後都改走「從一件想解決的事開始問」路線，角度高度重合 | **定位分工**：`ai-work-start-guide` 當「全景地圖＋工具心法起點篇」，`ai-work-team-lesson-01` 專攻「第一輪提問與 4 類卡關修正實戰（進階篇）」，並在兩篇首段互設角色指引與雙向連結 |
| **B. 會議與專案知識沉澱** | `ai-knowledge-capture-meetings-projects` vs. `ai-work-team-workflows-meeting-notes` | 同樣談用 AI 整理會議紀錄與專案決策 | **定位分工**：`workflows-meeting-notes` 當「直接複製的模板工具頁」，`ai-knowledge-capture-meetings-projects` 當「長期知識沉澱架構篇」，互導連結避免搶同一關鍵字 |
| **C. NotebookLM 與知識庫** | `notebooklm-complete-guide-2026`、`notebooklm-workplace-research`、`notebooklm-vs-claude-internal-docs`、`notebooklm-vs-notion-ai-knowledge-base`、`personal-knowledge-system-minimal` | 5 篇圍繞 NotebookLM 與第二大腦，但 `notebooklm-workplace-research`（1,049 字，僅 1 入站）與 `notebooklm-problems-solutions`（僅 1 入站）曝光不足 | 以 `notebooklm-complete-guide-2026` 為 Hub 樞紐頁，文內用「功能速查表」分別導流至職場研究、排錯、與 Claude/Notion 比較篇 |
| **D. 廣告成效與預算診斷** | `ads-not-working-diagnosis`（960 字）、`facebook-ads-cost-rising`、`ad-fatigue-frequency-creative-rotation`、`marketing-diagnosis` | 皆切入「廣告沒效／變貴怎麼查」 | `marketing-diagnosis` 為全漏斗「起點篇」，`ads-not-working-diagnosis` 為廣告層「快速排查篇」（建議擴充案例至 1,500 字以上），再分流至成本結構與素材疲乏「進階篇」 |
| **E. 受眾與定位起步** | `audience-is-not-a-label` vs. `audience-broad-or-focused`；`personal-brand-trust-not-reach` vs. `self-media-first-month-positioning-or-posting` vs. `threads-not-pro` | 皆在解決「新手不知道要寫給誰、該先定位還是先發」 | `audience-broad-or-focused` 目前僅 1 條出站內鏈，應補回連 `audience-is-not-a-label` 與 `marketing-positioning`；自媒體 3 篇建議以 `self-media-first-month` 為「第 1 個月總起點」，分流至 `threads-not-pro`（平台實戰）與 `personal-brand-trust-not-reach`（長期心法） |
| **F. 35 歲職涯與 AI 轉型** | `career-strategy-after-35`、`career-opportunity-cost-decision`、`middle-manager-transition-to-ai-curator-3-stages`、`senior-employees-ai-upskilling-strategy-not-replaced` | 同屬「資深上班族／中階主管面對 AI 與轉職焦慮」 | `career-strategy-after-35` 作為職涯總盤點「起點篇」，分別導向轉職試算（`opportunity-cost`）與不離職升級（`middle-manager` / `senior-employees`），目前 `career-opportunity-cost-decision` 僅 1 入站，急需從主文導流 |

**孤島與低連結補強清單**：
- **零入站孤島（1 篇）**：`ai-work-team-resources-glossary`（`in = 0`）→ 建議在 `ai-work-start-guide`、`ai-work-team-lesson-01`、`ai-work-team-lesson-02` 首次出現 Prompt／幻覺／上下文視窗處加上內鏈。
- **出站內鏈偏少（2 篇，僅 1 條 `/blog/` 連結）**：`audience-broad-or-focused`、`how-ai-changes-cost-and-competition` → 建議文末各補 2–3 篇同主題延伸閱讀。
- **薄內容優先深化清單（8 篇 `< 1,000 字`）**：`ai-batch-review-analysis`（766 字）、`learn-new-field-with-ai-30-days`（805 字）、`domain-authority-guide`（814 字）、`claude-objection-simulation`（833 字）、`ad-performance-reporting-stakeholders`（910 字）、`deliberate-practice-knowledge-work`（937 字）、`marketing-team-roles`（947 字）、`ads-not-working-diagnosis`（960 字）。

### 3.2 時效性、過期資訊與日期異常檢核

#### 1. 高時效風險文章（工具方案／模型版本／平台規則，建議每季覆核）
- **AI 方案與工具實測（6 篇）**：`google-ai-pro-vs-free-limits-family-sharing`（含訂閱費用與配額）、`notebooklm-complete-guide-2026`（slug 含 `2026`、標題為 `2027`）、`notebooklm-problems-solutions`、`notebooklm-vs-claude-internal-docs`、`notebooklm-vs-notion-ai-knowledge-base`、`claude-vs-chatgpt-proposal`。工具上限、免費額度與模型迭代極快，建議每季核對官方頁面並刷新 `testedAt`。
- **平台演算法與後台指標（6 篇）**：`ga4-bounce-rate-key-events-guide`（內文提及已退場的 Universal Analytics 對照，屬合理背景說明，但需定期確認 GA4 報表名稱）、`gsc-crawled-not-indexed-fix`、`ig-insights-report-guide`、`facebook-ads-cost-rising`、`ad-fatigue-frequency-creative-rotation`、`threads-no-traffic-diagnosis`。
- **平台收費規則（1 篇）**：`substack-taiwan-newsletter-guide`（涉及台灣 Stripe 收費限制與 Substack 政策，需留意是否開放）。
- **Slug 年份與標題年份差異（2 篇）**：`notebooklm-complete-guide-2026` 與 `marketing-metrics-2026-what-to-track` 的網址含 `2026` 而標題已標為 `（2027）`；**依 SEO 安全鐵律不可更改 slug**，維持現狀即可，但建議 `marketing-metrics-2026-what-to-track`（`publishedDate: 2026-05-04`，無 `updatedDate`）下次覆核時補上 `updatedDate`。

#### 2. 6 篇書籍導讀出現 `updatedDate` 早於 `publishedDate`（時間倒置）
以下 6 篇文章的 `updatedDate` 統一被填為 `2026-11-27T00:00:00+08:00`，早於其 `publishedDate`（`2026-11-27` 白天至 `2026-11-30`），會影響結構化資料（`dateModified < datePublished`）判讀：
- `src/content/blog/almanack-of-naval-ravikant-book-notes.md`（pub `2026-11-28` / upd `2026-11-27`）
- `src/content/blog/expert-secrets-book-notes.md`（pub `2026-11-28` / upd `2026-11-27`）
- `src/content/blog/laws-of-communication-book-notes.md`（pub `2026-11-27T09:20` / upd `2026-11-27T00:00`）
- `src/content/blog/seven-habits-book-notes.md`（pub `2026-11-27T09:50` / upd `2026-11-27T00:00`）
- `src/content/blog/storytelling-marketing-book-notes.md`（pub `2026-11-30` / upd `2026-11-27`）
- `src/content/blog/traffic-pool-book-notes.md`（pub `2026-11-29` / upd `2026-11-27`）

#### 3. 10 篇 2023 年原始發布文章
`ads-not-working-diagnosis`、`audience-broad-or-focused`、`ctr-benchmarks-what-counts-as-good`、`digital-marketing-basics`、`domain-authority-guide`、`facebook-ads-cost-rising`、`influencer-marketing-next-step`、`marketing-calculator`、`search-intent-guide`、`writing-persuasion-logic` 均已於 2026-11/12 刷新 `updatedDate`，時效已更新；惟其中 `domain-authority-guide`（814 字）、`ads-not-working-diagnosis`（960 字）、`influencer-marketing-next-step`（1,043 字）字數偏短，可納入下一波深化。

---

### 3.3 文案與格式防呆檢核（對照 `DESIGN.md` 第 6 節）

#### A. 全形數字（`０`–`９`）檢查
- **檢核結果**：✅ **0 筆違規**（全站 92 篇文章 `title`／`description`／內文標題，以及 `src/lib/`、`src/pages/`、`src/components/` 均已使用半形數字）。

#### B. 編號前綴混用檢查（「階段 01 / 關卡 01 / 第 01 章 / Step 01」）
- **檢核結果**：✅ **0 筆違規**（全站 UI 元件、設定檔與文章標題均未混用上述禁用前綴；`/topics/[topic]/` 已統一為 `步驟 01`，四大領域維持純 `01`–`04`）。

#### C. 摘要字數規範（`DESIGN.md` 第 6 節：卡片摘要應控制在 35–55 字內直指解決的問題）

1. **`src/lib/topic-curation.ts`（`articleOutcomes`）共 45 筆低於 35 字**（全數落在 20–34 字，無超過 55 字者），其中最偏短的指標項目如下：
   - `src/lib/topic-curation.ts:38`（30 字，`ai-work-team-workflows-content-creation`）：`從選題、大綱、初稿到社群改寫的內容產製工作流與人工審稿清單。`
   - `src/lib/topic-curation.ts:40`（30 字，`ai-work-team-workflows-market-research`）：`市場調查、競品掃描、客戶訪談整理到提案簡報架構的完整工作流。`
   - `src/lib/topic-curation.ts:42`（28 字，`ai-work-team-resources-prompts`）：`可直接複製調整的日常研究、寫作、會議與整理提示詞範本庫。`
   - `src/lib/topic-curation.ts:48`（30 字，`search-intent-guide`）：`判斷搜尋者背後的真實任務與頁面型態，避免寫出沒人想點的文章。`
   - `src/lib/topic-curation.ts:51`（29 字，`seo-internal-links`）：`用主題集群與自然內鏈把單篇文章串成互相拉抬權重的內容網絡。`
   - `src/lib/topic-curation.ts:54`（30 字，`website-speed-seo-checks`）：`用行動版體驗、載入效能與基礎技術檢核排除拖累搜尋表現的瓶頸。`
   - `src/lib/topic-curation.ts:72`（29 字，`audience-is-not-a-label`）：`從情境、任務、障礙、替代方案到五個低成本市場需求實測驗證。`
   - `src/lib/topic-curation.ts:73`（28 字，`content-channel-trust-growth`）：`把單篇內容、社群互動與長期通路串起來，讓信任隨時間複利。`
   - `src/lib/topic-curation.ts:79`（28 字，`learn-marketing-roadmap`）：`零基礎自學行銷的五階段順序，先打底層判斷再學工具與投放。`
   - `src/lib/topic-curation.ts:82`（29 字，`marketing-metrics-2026-what-to-track`）：`挑出真正能指導決策的指標，避免在虛榮數字與複雜報表裡迷失。`
   - `src/lib/topic-curation.ts:83`（29 字，`marketing-positioning`）：`從品類與替代方案切入，找到讓顧客一眼記住的品牌與個人定位。`
   - `src/lib/topic-curation.ts:88`（29 字，`writing-persuasion-logic`）：`把觀點、證據與反例串成有說服力的論述結構，讓文章更有份量。`
   - `src/lib/topic-curation.ts:91`（20 字，`ai-batch-review-analysis`）：`怎麼把大量評論，整理成可排序的改善清單。`
   - `src/lib/topic-curation.ts:104`（30 字，`personal-knowledge-system-minimal`）：`用「收集、理解、輸出」最小可行系統把閱讀與筆記變成可用資產。`
   - `src/lib/topic-curation.ts:107`（23 字，`analyze-company-strategy-public-info`）：`從收入、顧客、成本、投資、定價五條線索看策略。`
   - `src/lib/topic-curation.ts:108`（30 字，`free-zero-price-business-models`）：`拆解免費策略背後的商業邏輯與邊界，避免免費用戶拖垮成本結構。`
   - `src/lib/topic-curation.ts:112`（28 字，`sales-forecast-4-methods`）：`認識四種常見業績預估方法與假設條件，讓目標設定更有根據。`
   - `src/lib/topic-curation.ts:122`（27 字，`laws-of-communication-book-notes`）：`把溝通與說服的底層原則轉化為日常提案、彙報與對話技巧。`
   - `src/lib/topic-curation.ts:127`（30 字，`storytelling-marketing-book-notes`）：`從《故事行銷》提煉情境、轉折與意義連結，讓訊息更容易被記住。`
   - （其餘 26 筆落在 31–34 字，略低於 35 字下限，可於後續微調時補足具體產出或痛點。）

2. **`src/lib/themes.ts`（`startGuide.summary` 與 `themeLearningPaths` `outcome`）共 31 筆低於 35 字**，重點列舉如下：
   - `src/lib/themes.ts:50`（`summary`，25 字）：`從選任務到檢查產出，先建立一套可以重複使用的做法。`
   - `src/lib/themes.ts:141`（`summary`，21 字）：`先判斷自己在哪個階段，再決定該先讀哪一篇。`
   - `src/lib/themes.ts:245`（`summary`，19 字）：`同一套問題，也能拿來看懂怎麼行銷自己。`
   - `src/lib/themes.ts:326`（`summary`，23 字）：`從輸入、整理、輸出到判斷，把讀過的東西用出來。`
   - `src/lib/themes.ts:438`（`outcome`，22 字）：`學會寫出可重複使用、跨工具通用的任務規格書。`
   - `src/lib/themes.ts:488`（`outcome`，21 字）：`建立消費者從產生需求到下單的完整決策地圖。`
   - `src/lib/themes.ts:560`（`outcome`，20 字）：`學會從搜尋結果反推讀者真正想解決的任務。`
   - `src/lib/themes.ts:566`（`outcome`，17 字）：`建立貼近真實需求的長尾關鍵字清單。`
   - `src/lib/themes.ts:572`（`outcome`，19 字）：`拿到寫作與上架前的六項頁面優化檢查表。`
   - `src/lib/themes.ts:595`（`outcome`，19 字）：`看懂價值創造與成本結構之間的獲利引擎。`
   - `src/lib/themes.ts:607`（`outcome`，22 字）：`取得四種可直接套用的營收預估公式與試算邏輯。`
   - `src/lib/themes.ts:624`（`outcome`，21 字）：`建立不靠意志力、能嵌進日常作息的學習節奏。`
   - `src/lib/themes.ts:630`（`outcome`，21 字）：`用四步驟框架把看過的書轉化成可提取的觀點。`
   - `src/lib/themes.ts:636`（`outcome`，21 字）：`把抽象的寫作與分析拆成可反覆練習的子技能。`

3. **文章 Frontmatter `description` 字數分布**：全站 92 篇介於 53–118 字（僅 1 篇在 35–55 字、69 篇在 56–90 字、22 篇在 91–120 字）。就 SEO Meta Description 而言 60–110 字屬健康範圍，但若卡片元件直接渲染 `description` 建議維持 `line-clamp-2` 或優先採用 `articleOutcomes`。

#### D. 高頻導引微文案（「從這篇開始」／「全部 {N} 篇」）與設定檔一致性

以下幾處跨頁導引按鈕使用近義詞（「查看全部…」「瀏覽全部文章」「閱讀所有文章」），建議評估是否統一對齊 `DESIGN.md` 第 6 節的「全部 {N} 篇」語彙：
- `src/pages/index.astro:74`：`<span>閱讀所有文章</span>`
- `src/pages/start-here.astro:53`：`footerLabel: '查看全部「工作方法與 AI」文章',`
- `src/pages/start-here.astro:78`：`footerLabel: '查看全部「行銷與個人品牌」文章',`
- `src/pages/start-here.astro:103`：`footerLabel: '查看全部「行銷與個人品牌」文章',`
- `src/pages/topics/[topic].astro:357`：`瀏覽全部文章 →`
- `src/components/layout/Header.astro:133`：`查看全部{item.label}總覽 →`
- `src/components/layout/Header.astro:139`：`依時間看全部文章 →`

#### E. 額外發現：設定檔標題脫鉤、舊版 `series.href` 與作者名不一致

1. **`src/lib/themes.ts` 有 13 處標題與文章最新 `title` 脫鉤**（例如 `src/lib/themes.ts:425` 仍寫「先盤點最值得交給 AI 的 3 類日常任務」，但 `ai-work-team-lesson-01.md` 已改寫為「從 ChatGPT 問出第一個問題開始」）：
   - `src/lib/themes.ts:49`（`ai-work-start-guide`）、`L140`（`marketing-personal-brand-start-guide`）、`L244` & `L588`（`business-thinking-start-guide`）、`L325` & `L629`（`learning-thinking-start-guide`）、`L425`（`ai-work-team-lesson-01`）、`L431`（`ai-work-team-lesson-04`）、`L437`（`ai-work-team-lesson-03`）、`L505`（`content-to-product-knowledge-business`）、`L520`（`self-media-first-month-positioning-or-posting`）、`L553`（`seo-how-seo-works`）、`L623`（`working-professional-self-study-guide`）。
2. **`src/lib/topic-curation.ts` 殘留 4 處舊版 `series.href`**：
   - `src/lib/topic-curation.ts:155`：`href: '/topics/ai-workflow/'`
   - `src/lib/topic-curation.ts:292`：`href: '/topics/marketing/seo-from-zero/'`
   - `src/lib/topic-curation.ts:408`：`href: '/topics/marketing/brand-positioning/'`
   - `src/lib/topic-curation.ts:424`：`href: '/topics/personal-business/threads-growth/'`
3. **Frontmatter `author` 品牌名稱未完全統一**：76 篇為 `比利陳 Billy Chen`，16 篇為 `比利陳｜行銷裡的路人甲`（對照 `AGENTS.md` 第 4 節品牌規範，後續可批次統一）。

---

### 3.4 附錄：`node tools/check-content.mjs` 既有 24 檔致命錯誤速查（待授權後批次修復）

| 檔案路徑 | 問題類型 | 建議修正方向 |
| --- | --- | --- |
| `src/content/blog/ai-work-start-guide.md` | 非標準 `category`（AI 工作流程）；無效連結 `/topics/ai-workflow/`；缺四大主題頁內鏈 | 補／改為 `工作方法與 AI`；連回 `/topics/work-ai/` |
| `src/content/blog/ai-work-team-lesson-01.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `工作方法與 AI`；連回 `/topics/work-ai/` |
| `src/content/blog/ai-work-team-lesson-02.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `工作方法與 AI`；連回 `/topics/work-ai/` |
| `src/content/blog/ai-work-team-lesson-03.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `工作方法與 AI`；連回 `/topics/work-ai/` |
| `src/content/blog/ai-work-team-lesson-04.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `工作方法與 AI`；連回 `/topics/work-ai/` |
| `src/content/blog/ai-work-team-lesson-05.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `工作方法與 AI`；連回 `/topics/work-ai/` |
| `src/content/blog/ai-work-team-lesson-06.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `工作方法與 AI`；連回 `/topics/work-ai/` |
| `src/content/blog/ai-work-team-resources-templates.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `工作方法與 AI`；連回 `/topics/work-ai/` |
| `src/content/blog/one-person-company-ai-work-system.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `工作方法與 AI`；連回 `/topics/work-ai/` |
| `src/content/blog/content-to-product-knowledge-business.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `行銷與個人品牌`；連回 `/topics/marketing-brand/` |
| `src/content/blog/free-seo-tools.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `行銷與個人品牌`；連回 `/topics/marketing-brand/` |
| `src/content/blog/ga4-bounce-rate-key-events-guide.md` | 非標準 `category`（數據分析與 GA4）；無效連結 `/topics/seo/`；缺四大主題頁內鏈 | 補／改為 `行銷與個人品牌`；連回 `/topics/marketing-brand/` |
| `src/content/blog/gsc-crawled-not-indexed-fix.md` | 非標準 `category`（搜尋引擎最佳化與 SEO）；無效連結 `/topics/seo/`；缺四大主題頁內鏈 | 補／改為 `行銷與個人品牌`；連回 `/topics/marketing-brand/` |
| `src/content/blog/learn-marketing-roadmap.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `行銷與個人品牌`；連回 `/topics/marketing-brand/` |
| `src/content/blog/personal-brand-trust-not-reach.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `行銷與個人品牌`；連回 `/topics/marketing-brand/` |
| `src/content/blog/self-media-first-month-positioning-or-posting.md` | 非標準 `category`（自媒體與個人品牌） | 補／改為 `行銷與個人品牌` |
| `src/content/blog/seo-how-seo-works.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `行銷與個人品牌`；連回 `/topics/marketing-brand/` |
| `src/content/blog/seo-self-study-guide.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `行銷與個人品牌`；連回 `/topics/marketing-brand/` |
| `src/content/blog/substack-taiwan-newsletter-guide.md` | 非標準 `category`（內容與電子報經營）；缺四大主題頁內鏈 | 補／改為 `行銷與個人品牌`；連回 `/topics/marketing-brand/` |
| `src/content/blog/threads-no-traffic-diagnosis.md` | 非標準 `category`（社群與 Threads 經營）；無效連結 `/topics/threads/`；缺四大主題頁內鏈 | 補／改為 `行銷與個人品牌`；連回 `/topics/marketing-brand/` |
| `src/content/blog/career-opportunity-cost-decision.md` | 非標準 `category`（職涯與生活決策） | 補／改為 `閱讀、學習與思考` |
| `src/content/blog/career-strategy-after-35.md` | 缺少 `category`；缺四大主題頁內鏈 | 補／改為 `閱讀、學習與思考`；連回 `/topics/learning-thinking/` |
| `src/content/blog/learning-thinking-start-guide.md` | 非標準 `category`（學習與成長思考） | 補／改為 `閱讀、學習與思考` |
| `src/content/blog/working-professional-self-study-guide.md` | 非標準 `category`（學習與成長思考） | 補／改為 `閱讀、學習與思考` |
