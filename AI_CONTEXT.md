# AI 專案工作上下文（virex1）

> **跨對話交接守則**：
> 1. **每次新對話動工前（Git 同步與閱讀順序）**：
>    - 動工前先執行 `git fetch origin`，取得最新遠端資訊。
>    - 確認目前分支、本地與 `origin/main` 的差異，以及工作目錄是否有未提交修改。
>    - 依照實際 Git 狀態決定是否需要同步；同步前必須保護未提交修改，不得覆蓋使用者尚未提交的工作。
>    - 禁止使用 `git reset --hard` 或 `git checkout --` 覆蓋未提交修改。
>    - 完成狀態確認後，**優先閱讀本檔**掌握網站定位、正式架構、內容現況、技術規則與待辦；若涉及前端畫面、版面或元件修改，須同步完整閱讀根目錄 `DESIGN.md`。
> 2. **何時需要更新 `AI_CONTEXT.md`**：
>    - 只有當修改影響以下事項時，才需要同步更新 `AI_CONTEXT.md`：網站定位與作者角色、網站架構與主要入口、文章數量／分類及內容現況、技術架構與開發規則、待辦事項及決策狀態、重要專案里程碑。
>    - 一般文章內容、圖片、文案、連結或局部修正，不需要因此更新 `AI_CONTEXT.md`。

- **最後更新**：2026-12-03（基準已上線 commit：`a32a8e7`，PR #87 已合併上線；本次完成知識地圖優化：頁首層級、代表文章調整與完整教學／系列專題入口）
- **專案倉庫**：`billy4select/virex1`
- **正式網站**：`https://www.billy4select.com`
- **品牌與主要作者**：比利陳｜行銷裡的路人甲（定義於 `src/config/site.ts`、`src/config/entity.ts`）
- **技術棧**：Astro 5 + Tailwind CSS v4 + Cloudflare Pages（Wrangler）+ Pagefind 全文檢索 + Satori OG 圖產生器
- **文章編輯與 SEO 權威規範**：根目錄 `AGENTS.md` 第 4 節（全站唯一文章編輯與 SEO 優化原則；修訂任何文章前必讀，嚴禁以 AI 一般 SEO 寫作習慣覆寫作者原意）
- **設計規範書**：根目錄 `DESIGN.md`（風格 B：俐落工具書／現代知識庫＋Emil Kowalski 設計工程原則；前端修改前必讀）

---

## 1. 網站核心定位與作者角色

### 網站存在的目的

網站希望讓職場人看見工作之外的其他可能性。

- **核心方向**：**不被工作限制的人生選擇權。**
- 優先希望幫助讀者**增加生活選擇**，也包含**增加工作選擇的能力**。
- 這不代表鼓勵每個人離職、創業或經營副業，而是讓人看見目前工作之外，還有不同的生活與發展方式。

### 作者角色

- 比利是一個**會持續探索工作與生活其他可能性的人**。
- 分享自己接觸、使用、學習與觀察的工具、方法和知識，希望幫助讀者找到自己的下一種選擇。
- 網站**不以塑造單一領域專家的形象**為主要目標；AI、行銷、SEO、個人品牌、商業思考、學習與職涯，都是持續探索與分享的領域。

### 定位演進與舊口號處理

- **「第三種選擇」**：可保留為網站理念的歷史表述，但**不再當成首頁或每篇文章都必須使用的固定口號**。
- **已停用口號**：第一階段已將「累積帶得走的能力」「閱讀整理、個人輸出與 AI 協作」等舊版全站統一口號自首頁、關於我、FAQ、知識地圖、這裡開始、Footer、`site.ts`、`entity.ts` 與 `llms.txt` 移除；未來撰文與改版請勿再將上述舊口號寫成全站定位。

---

## 2. 讀者進站體驗與 SEO／內容策略

### 讀者進站與理想閱讀體驗

讀者通常是搜尋具體問題進站（例如 AI 工具、SEO、個人品牌、Threads、工作能力或職涯發展），因此**每篇文章首先要解決讀者當下的問題**。

網站長期希望建立的理想閱讀關係（屬長期方向，不代表每位讀者都必須走過相同路徑）：

1. 因為搜尋某個問題而找到網站。
2. 從文章中得到實際幫助。
3. 發現網站還有其他值得探索的內容。
4. 逐漸理解不同領域之間的關係。
5. 開始看見工作之外的其他可能性。
6. 因為認同比利持續探索的方式，而願意繼續追蹤。

### SEO 原則與各頁面分工

SEO 仍然是重要的流量入口。每個主題都需要清楚的搜尋意圖、完整的內容、適當的內部連結與主題深度。各頁面職責明確區分如下：

- **單篇文章**：解決讀者眼前的具體問題。
- **分類頁（`/topics/<slug>/`）**：整理同一領域的內容、子主題分組與閱讀入口。
- **知識地圖（`/topics/`）**：讓讀者理解網站有哪些領域與子主題可以探索。
- **延伸閱讀**：在內容確實相關時，帶領讀者接觸其他文章。
- **首頁（`/`）**：讓讀者理解網站方向、作者角色與主要內容。
- **關於我（`/about/`）**：讓讀者認識比利的背景、經驗、著作與持續探索的方向。
- **這裡開始（`/start-here/`）**：協助第一次進站的讀者理解網站怎麼逛並開始閱讀。

### 文章編輯與 SEO 優化原則（權威規範引用）

- **唯一權威來源**：所有文章（`src/content/blog/*.md`）的編輯、修訂與 SEO 優化一律以根目錄 **[`AGENTS.md`](./AGENTS.md) 第 4 節**為唯一權威規範，本檔不另行重複維護細則。
- **核心底線**：修改文章前必先理解原文並區分文章類型（搜尋需求型／觀察與思考型／知識整理型），採局部修改優先、不得編造未提供之經驗或數據、不得為了迎合固定模板或 AI 的一般 SEO 寫作習慣而覆寫作者原意。

### 跨領域邊界與品牌規範

- **主題深度與連結邊界**：保留四大分類的多領域探索，**不要為了 SEO 看起來更集中而縮減成單一領域**；但也**不要因為有共同理念就把所有文章勉強串在一起或強制互相連結**。
- **品牌統一**：全站統一稱呼為 **「比利陳｜行銷裡的路人甲」**。
- **電子報連結**：一律使用 **Substack**（`https://billy4select.substack.com/`），**禁止使用已停用的 `kit.com`**。
- **付費工具標示**：**NARRATIVE ENGINE**（`/narrative-engine/`）為付費工具，不可標示為免費（已於第二階段自全站 Footer 移出，僅保留原網址）。

---

## 3. 正式網站架構與內容現況（第二階段已上線）

> 第一階段「首頁定位與全站敘述統一」（PR #83）、第二階段「網站架構與內容入口優化」（PR #84）、第三階段「`AI_CONTEXT.md` 核心定位整合」（PR #85）與第四階段「電子書推薦、文章底部導覽與舊定位殘留清理」（PR #86）均已合併至 `main` 並正式上線。

### 內容現況快照

- **文章總數**：**75 篇**（`src/content/blog/*.md`，全數 `draft: false`）。
- **文章矩陣與索引**：`75/75` 篇具備 `pillar` 與 `matrixRole`；`src/lib/topic-curation.ts` 涵蓋 `75/75` 篇 `articleOutcomes`；`src/lib/content-matrix.ts` 提供 `getMatrixNavigation()`；全站零入站孤島歸零。
- **視覺與 OG 圖**：`public/og/` 涵蓋 `75/75` 篇文章（100%）。
- **實測證據欄位**：`45/75` 篇具備 `testedAt`（其餘 30 篇多為書籍導讀、觀念型與 AI 工作團隊系列，無需為補齊欄位而虛構測試日期）。

### 六大主要入口與功能定位

依第二階段上線後的正式程式碼與 `src/config/navigation.ts`：

1. **首頁（`/`，`src/pages/index.astro`）**：主視覺為「十年行銷人的經驗與分享／找到讓工作與生活變得更好的方法。」搭配簡潔副標；下方依序呈現四大知識主題卡片、長期精選文章 3 篇（「精選文章／值得花時間讀的幾篇文章」）、最新文章 6 篇（自動排除精選 3 篇）、讀者回饋無縫輪播，以及對齊四大主題定位的「關於比利陳」與統一產製說明的 Substack 電子報入口。
2. **這裡開始（`/start-here/`，`src/pages/start-here.astro`）**：協助第一次來訪的讀者用 30 秒看懂網站怎麼逛，並提供 **4 條情境閱讀路徑（15 個精選起點）**與底部快捷入口。
3. **知識地圖（`/topics/`，`src/pages/topics/index.astro`）**：呈現全站 4 大領域、15 組子主題（含各組篇數與直連連結）、代表文章（`startGuide` + `featuredSlugs`），以及具備完整連貫內容的教學／系列專題入口（`打造 AI 工作團隊`、`SEO 從零開始`）。
4. **全部文章（`/blog/`，`src/pages/blog/index.astro`）**：瀏覽與全文搜尋完整 75 篇文章，支援 Pagefind 檢索、四大分類篩選與分頁。
5. **免費資源（`/resources/`，`src/pages/resources.astro`）**：提供可直接使用的工具、模板與輔助資源，分為四大區塊：`01 AI 提示詞與指令`、`02 AI 工作流程與模板`、`03 行銷與 SEO 工具`、`04 學習與工作輔助資源`（各區塊附對應主題教學連結）。
6. **關於我（`/about/`，`src/pages/about.astro`）**：介紹作者背景、十多年跨產業實戰經驗（`#experience`）、內容來源、五本獨立出版電子書著作（`#books`）與全部官方平台（`#platforms`）。Footer 亦已補齊 RSS（`/rss.xml`）與著作／平台路徑。

### 四大分類與 15 組不重疊子主題

保留目前四大分類（不新增、不刪除、不更名），既有 `/topics/<slug>/` 網址維持不變；四大分類頁（`src/pages/topics/[topic].astro`）依 `src/lib/themes.ts` 完成 **15 組不重疊子主題分組**（75/75 篇完整歸類、相容舊 `?sub=<slug>` 參數），並於各分類頁頂部提供有序學習路線（`themeLearningPaths`）：

1. **工作方法與 AI**（`work-ai`，`/topics/work-ai/`）— **22 篇**（4 組子主題）
   - `AI 工具應用`（`ai-tools`）：6 篇
   - `AI 工作流程`（`ai-workflows`）：6 篇
   - `提示詞與模板`（`ai-templates`）：6 篇
   - `AI 學習與知識管理`（`pkm`）：4 篇
2. **個人品牌與內容經營**（`marketing-brand`，`/topics/marketing-brand/`）— **24 篇**（4 組子主題）
   - `SEO 與網站經營`（`content-seo`）：9 篇
   - `社群與內容經營`（`threads`）：6 篇
   - `個人品牌與定位`（`personal-brand`）：4 篇
   - `行銷與成效分析`（`marketing-diagnosis`）：5 篇
3. **商業思考與自我經營**（`business-thinking`，`/topics/business-thinking/`）— **12 篇**（4 組子主題）
   - `商業模式`（`business-models`）：4 篇
   - `產品與定價`（`validation-pricing`）：2 篇
   - `創業與個人事業`（`solo-monetization`）：2 篇
   - `營收與經營分析`（`market-strategy`）：4 篇
4. **學習、職涯與個人成長**（`learning-thinking`，`/topics/learning-thinking/`）— **17 篇**（3 組子主題）
   - `學習方法與思考`（`learning-methods`）：6 篇
   - `工作能力與職涯`（`career-options`）：5 篇
   - `書籍導讀與個人成長`（`book-notes`）：6 篇

---

## 4. 網站設計與介面規範（參照 `DESIGN.md`）

- 根目錄 `DESIGN.md` 為全站視覺、版面、色票、字體編號、Emil Kowalski 動效工程原則、行動端原生體驗與高頻微文案（Microcopy）的**唯一設計規範來源**。
- **必讀原則**：凡涉及 `.astro`、`.css`、版面調整或互動元件的新增與修改，動手前必須完整閱讀 `DESIGN.md`。
- 結構底線：保留 `data-pagefind-ignore`、`#site-header`（`h-16`）、`#main-content`、每頁單一 `<h1>`、`@media (hover: hover)` 隔離與 `prefers-reduced-motion` 相容性。
- 職責邊界：網站定位與內容策略由本檔維護，`DESIGN.md` 僅維護視覺與介面規範。

---

## 5. 技術架構、開發指令與執行限制

### 核心技術與設定檔索引

- **框架與部署**：Astro 5 + Tailwind CSS v4 + Cloudflare Pages（正式建置與部署由 Cloudflare Pages 負責）。
- **內容與架構設定**：
  - `src/lib/themes.ts`：四大分類、15 組子主題（`postIds`）與各主題有序學習路線。
  - `src/lib/topic-curation.ts`：75 篇文章摘要（`articleOutcomes`）與主題叢集對應。
  - `src/lib/content-matrix.ts`：文章矩陣導覽（`getMatrixNavigation()`）。
  - `src/config/navigation.ts`：導覽列與 Footer 結構。
  - `src/config/site.ts`、`src/config/entity.ts`：網站基本資訊、作者身分、著作與 JSON-LD 實體定義。

### 常用指令與驗證分級

- **輕量文章與文件檢查（約 0.1 秒、零依賴，內容任務首選）**：`node tools/check-content.mjs`
- **全站超連結、錨點與 301 轉址檢查**：`npm run check:links`（`node tools/check-links.mjs`，含 `dist/` 掃描並已納入 `npm run build`）
- **外部網址線上檢查（選配）**：`npm run check:links:external`
- **開發預覽**：`npm run dev`
- **靜態型別與格式檢查（僅修改 `.astro`/`.ts`/`.css` 等程式碼時視需要執行）**：`npm run check`
- **正式建置（含 prebuild 轉址／OG 檢查 + Pagefind + 全站連結檢查）**：`npm run build`
- **單獨補齊 OG 圖**：`npm run og`

### 省算力與執行限制

- **依範圍驗證**：僅修改 Markdown 文章、圖片／SVG、內鏈或文件（如 `AI_CONTEXT.md`、`DESIGN.md`、`AGENTS.md`、`public/llms.txt`）時，**一律只執行 `node tools/check-content.mjs`**，**嚴禁無故執行 `npm install`、`npm ci`、`npm run check` 或 `npm run build`**。
- **程式碼變更才跑完整檢查**：只有在 Astro 元件、頁面結構、資料引用或程式邏輯變更時，才依需要執行 `npm run check` 或 `npm run build`。
- **禁止擴張修改範圍**：不要每次修改都無條件跑完所有檢查、不要無故重裝套件、不要順手修正與本次任務無關的既存問題（發現問題請記錄並回報）。
- **批次處理紀律**：單次任務修改超過 3 個檔案時，寫臨時 Node.js 腳本一次批次處理，並於驗證後立即刪除臨時腳本。
- **Git 與上線鐵律**：
  - 動工前先執行 `git fetch origin`，確認目前分支、與 `origin/main` 差異及工作目錄是否有未提交修改後，再依實際狀態決定是否同步；同步前必須保護未提交修改，禁止 `git reset --hard`、`git checkout --` 覆蓋未提交修改或 `git push --force`。
  - 未獲得使用者明確回覆 **「可以上線」** 前，**禁止執行 `git push`、`npm run deploy`、`wrangler deploy`**。
  - 若直接推送 `main` 受分支保護阻擋，開 feature branch 並以 `gh pr create` 建立 Pull Request 交給使用者合併。
- **受保護檔案（禁區）**：除非使用者明確點名要求調整，以下檔案一律禁止修改或刪除：
  - `astro.config.mjs`、`src/config/site.ts`（`url`）、`wrangler.jsonc`、`src/pages/robots.txt.ts`
  - `public/_redirects`、`tools/check-redirects.mjs`
  - `public/ads.txt`、`googlec0026ef1195a0d98.html`（含 `public/`）、`src/layouts/BaseLayout.astro` 內的 GTM／廣告追蹤碼

---

## 6. 目前待辦事項（重新評估分類）

> 本節是待辦事項的評估與決策紀錄，不代表所有「目前值得繼續做」的項目都已排定執行時間。開始執行前仍須依當下需求確認。
>
> 過去的 P0、P1、P2 及多數 P3 結構修復皆已完成並上線（見第 7 節摘要）。以下針對剩餘未完成項目，依最新網站核心定位重新評估分類，作為後續決策依據。

### 目前值得繼續做

- [ ] **P3-2（轉換動線 CTA 優化）**：盤點 4 篇 `*-start-guide.md` 與高意向文章，將文末／文中 CTA 調整為貼合該篇問題的自然導流（連往第二階段已整頓完成的 `/resources/` 對應資源或 Substack 電子報）。
  - *判斷原因*：符合「先解決當下問題 → 發現其他實用內容 → 願意持續追蹤」的理想閱讀體驗，且能直接銜接新版免費資源頁，投入小、實用價值高。
- [ ] **P3-6 ③（14 篇時效文章季度覆核）**：按季確認工具、平台與 SEO 規則相關的時效文章資訊是否仍有效；僅於確實有親自實測或可核實紀錄時更新或補填 `testedAt`，絕不為補齊欄位而虛構日期。
  - *判斷原因*：工具與平台資訊過期會直接傷害搜尋信任度與文章實用性，屬於維護核心內容品質的必要工作。
  - *原始 14 篇清單（依據 `reports/articles-audit.md` 第 2 節盤點表與第 3.2 節「時效敏感／定期覆核」標記）*：
    - **目前仍存在於正式網站 70 篇中（8 篇，實際覆核對象）**：
      1. `claude-vs-chatgpt-proposal` — Claude vs ChatGPT 怎麼選（2027）？寫提案與長文實測比較
      2. `google-ai-pro-vs-free-limits-family-sharing` — Google AI Pro（Gemini）值得買嗎（2027）？費用與額度實測
      3. `notebooklm-complete-guide-2026` — NotebookLM 教學（2027）：功能實測、提問指令與知識庫
      4. `ga4-bounce-rate-key-events-guide` — GA4 跳出率怎麼看？計算方式、正常值與改善方法，附重要事件設定教學
      5. `gsc-crawled-not-indexed-fix` — SEO 文章未被 Google 收錄怎麼辦？GSC 索引問題檢查教學
      6. `marketing-metrics-2026-what-to-track` — 行銷 KPI 有哪些？常見行銷指標與 5 個決策數字（2027）
      7. `substack-taiwan-newsletter-guide` — Substack 台灣怎麼用（2027）？適合誰經營、如何累積讀者與收費限制
      8. `threads-no-traffic-diagnosis` — Threads 沒流量怎麼辦？從內容定位、受眾到互動，找出流量低的原因
    - **已於 92 → 70 篇內容重整（PR #80）整併或下架（6 篇，無須再覆核）**：
      9. `notebooklm-problems-solutions`（原：NotebookLM PDF 讀不到？免費 OCR 轉換法與常見問題排錯）
      10. `notebooklm-vs-claude-internal-docs`（原：NotebookLM vs Claude（2027）：內部文件與報告怎麼分工？）
      11. `notebooklm-vs-notion-ai-knowledge-base`（原：NotebookLM vs Notion AI（2027）：知識庫怎麼選？）
      12. `ad-fatigue-frequency-creative-rotation`（原：廣告疲勞怎麼辦？頻次多高要換素材？FB／Meta 受眾飽和判斷）
      13. `facebook-ads-cost-rising`（原：FB／Meta 廣告越來越貴怎麼辦（2027）？拆解成本結構與改善順序）
      14. `ig-insights-report-guide`（原：IG 洞察報告怎麼看（2027）？6 個指標與 3 步驟診斷）

### 可以延後觀察

- [ ] **P3-6 ①（8 篇短篇薄內容深化，內文少於 1,000 字）**：先觀察搜尋表現與讀者需求，日後逐篇判斷搜尋意圖與是否有值得補充的實務素材再決定是否擴寫，不以字數作為擴寫理由。
  - *判斷原因*：篇幅短不代表未完成搜尋任務，目前無須急於全面擴寫。
- [ ] **P3-6 ④（`topic-curation.ts`／`themes.ts` 短摘要檢查）**：確認其餘短摘要是否已足以說明文章內容與讀者收穫，日後更新文章時再順手微調，不以湊滿 35–55 字為目的。
  - *判斷原因*：目前 70/70 篇皆已有摘要，非當下必要工程。

### 已經沒有必要

- **舊策略下的機械式補齊習慣（已淘汰，不另立待辦）**：包含「為了讓 25 篇書籍導讀／觀念型文章補齊欄位而硬填 `testedAt`」「單純因字數偏短就硬湊篇幅」「為了統一舊口號（第三種選擇／累積帶得走的能力）而回頭改寫文章」。
  - *說明*：過去尚未確認的既有待辦均未由 AI 擅自取消，而是依性質歸入「可以延後觀察」或「需要比利決定」。

### 需要比利決定

- [ ] **P3-3（商業思考與自我經營進階擴充）**：原規劃於「商業思考與自我經營」（目前 12 篇）補寫 3 篇長文（一人公司最小財報、免費與付費內容邊界、以終為始／離錢最近專案取捨）。
  - *判斷原因*：涉及後續選題方向與作者寫作時間投入，需由比利決定是否要寫及優先順序。
- [ ] **P3-4（長尾流量互動工具）**：原規劃新增 1 支輕量前端互動計算機（如損益兩平 ROAS／定價試算器），並將結果導向對應教學與電子報。
  - *判斷原因*：涉及前端開發與長期維護投入，以及是否將互動工具納入流量與轉換策略，需由比利拍板。
- [ ] **`public/_redirects` 內 `/threads/frequency/`（`@pending-confirm`）**：目前暫時保留並標記待確認。
  - *判斷原因*：屬於受保護的轉址設定與舊網址去向決策，資訊不足且不可由 AI 擅自修改，需由比利確認最終處理方式。

---

## 7. 歷史成果摘要與最近修改紀錄

### 已完成且已上線的歷史里程碑摘要

- **P0–P2 基礎建設與深化（已完成上線）**：整併 Threads 重疊文、補齊全站 OG 圖與知識沉澱 SVG、清理舊 `/topics/` 內鏈、建立 `pillar`/`topic-curation.ts` 結構、為 19 篇工具／數據文補齊實測證據、深化 7 篇薄內容、清理 116 個 Virex SaaS 殘留檔。
- **全站內容重整 92 → 70 篇（PR #80、PR #81 已上線）**：整併 18 篇至 11 篇目標文並建立 36 條 301 轉址（修正 20 條既有轉址消除 redirect chain）、下架 4 篇、確立現行四大分類名稱、批次優化 42 篇文章標題並同步全站引用與 `llms.txt`。
- **結構與連結體檢（PR #82 已上線）**：完成 P3-0/P3-1/P3-5 自動化防呆與結構修復、第一輪 6 組重疊文（22 篇檢查、11 篇修訂）、全站 `author` 統一為「比利陳｜行銷裡的路人甲」、修復 12 條失效轉址與 35 條多重跳轉、新增 `tools/check-links.mjs` 並整合進 `npm run build`。
- **第一階段：首頁定位與全站敘述統一（PR #83 已上線）**：重寫首頁第一屏為三段獨立結構，並統一全站定位敘述、移除舊版全站定位口號。
- **第二階段：網站架構與內容入口優化（PR #84 已上線）**：完成六大入口功能區隔、四大分類頁 15 組不重疊子主題分組、`resources.astro` 四大免費資源重整、導覽列與 Footer 清理（移出 `NARRATIVE ENGINE`、補入 RSS 與著作／平台路徑）與 44 篇文章延伸閱讀內鏈整理（零入站孤島歸零）。
- **第三、四階段：文件定位整合與舊殘留清理（PR #85、PR #86 已上線）**：完成 `AI_CONTEXT.md` 核心定位整合，並修正電子書推薦對應、文章底部導覽、系列導覽與舊定位文字殘留。

### 最近修改紀錄（保留最近 10 筆）

| 日期 | 任務摘要 | 改動檔案 | 狀態 |
| --- | --- | --- | --- |
| 2026-12-04 | 新增 5 篇核心文章收尾（PR #90）：補齊 5 篇 frontmatter（`author`、`pillar`、`matrixRole`、單行 `description`）與 `/topics/` 主題頁內鏈，登記進 `topic-curation.ts` 與 `themes.ts`，補齊 5 張 `public/og/*.png` 與 `tools/og-manifest.json`（全站 70 → 75 篇） | `src/content/blog/*.md` (5 篇), `src/lib/topic-curation.ts`, `src/lib/themes.ts`, `public/og/*.png` (5 張), `tools/og-manifest.json`, `AI_CONTEXT.md` | 已推送 PR (#90) |
| 2026-12-03 | 知識地圖優化：調整頁首眉標（「探索本站內容」）、副標與動態統計資訊；重新評估並替換「工作方法與 AI」（改為 `ai-work-team-lesson-06`）與「學習、職涯與個人成長」（改為 `judgment-in-ai-era`）代表文章；新增「打造 AI 工作團隊」完整教學與「SEO 從零開始」系列專題入口 | `src/pages/topics/index.astro`, `src/lib/themes.ts`, `AI_CONTEXT.md` | 已提交 PR (#88) |
| 2026-12-03 | 全站整合任務：於 `AGENTS.md` 第 4 節建立全站唯一「文章編輯與 SEO 優化原則」權威規範並消解與 `AI_CONTEXT.md` 衝突；同步完成首頁主視覺、精選文章區塊、關於比利陳與電子報產製描述統一優化 | `AGENTS.md`, `AI_CONTEXT.md`, `src/pages/index.astro`, `src/components/home/ThinkingSection.astro`, `src/components/home/AboutSection.astro`, `src/lib/homepage.ts` | 已上線 (PR #87) |
| 2026-12-03 | 第四階段第二步：修正電子書推薦、文章底部導覽、系列導覽與舊定位文字殘留 | `public/llms.txt`, `src/components/blog/BlogSearch.astro`, `src/components/blog/MatrixNavFooter.astro`, `src/config/entity.ts`, `src/layouts/BlogLayout.astro`, `src/lib/content-matrix.ts`, `src/lib/themes.ts`, `src/pages/blog/[...slug].astro`, `src/pages/positioning-guide.astro`, `src/pages/start-here.astro` | 已上線 (PR #86) |
| 2026-12-03 | 第三階段：`AI_CONTEXT.md` 核心定位整合與專案文件整理（整合網站核心定位、作者角色、閱讀體驗與 SEO 分工；記錄六大入口與 15 組子主題並重新評估待辦） | `AI_CONTEXT.md` | 已上線 (PR #85) |
| 2026-12-03 | 第二階段網站架構與內容入口優化：區隔六大主要入口、於 `themes.ts` 與 `topics/[topic].astro` 建立四大分類頁內 15 組不重疊子主題分組（70/70 歸類、相容舊 `?sub=`）、重整 `resources.astro` 四大免費資源區塊、清理導覽列與 Footer（移出 `NARRATIVE ENGINE`、補入 RSS 與著作／平台路徑）、整理 44 篇文章延伸閱讀內鏈（零入站孤島歸零） | `src/lib/themes.ts`, `src/lib/homepage.ts`, `src/components/home/TopicGrid.astro`, `src/components/home/AboutSection.astro`, `src/pages/start-here.astro`, `src/pages/topics/index.astro`, `src/pages/topics/[topic].astro`, `src/pages/blog/index.astro`, `src/pages/resources.astro`, `src/pages/about.astro`, `src/config/navigation.ts`, `src/components/layout/Header.astro`, `src/components/layout/Footer.astro`, `src/content/blog/*.md` (44 篇), `AI_CONTEXT.md` | 已上線 (PR #84) |
| 2026-12-03 | 第一階段首頁定位與全站敘述統一：首頁第一屏改為三段獨立結構，同步更新關於我、FAQ、知識地圖、這裡開始、頁尾、`site.ts`、`entity.ts` 與 `llms.txt` 全站定位敘述，移除舊版全站定位口號並維持既有四大分類與品牌統一 | `src/pages/index.astro`, `src/components/sections/marketing/Hero.astro`, `src/pages/about.astro`, `src/pages/faq.astro`, `src/pages/topics/index.astro`, `src/pages/start-here.astro`, `src/components/layout/Footer.astro`, `src/config/site.ts`, `src/config/entity.ts`, `public/llms.txt`, `AI_CONTEXT.md` | 已上線 (PR #83) |
| 2026-12-03 | 全站網站修正：盤點 70 篇文章延伸閱讀並修正 68 篇、移除 `robots.txt.ts` 不存在的子站 sitemap、修正 `site-map.astro` 統計、`resources.astro` 新增 `#ai-workflows` 區塊、統一全站品牌名稱與 `Header.astro`／`SEO.astro` 邏輯 | `src/content/blog/*.md` (68 篇), `src/pages/robots.txt.ts`, `src/pages/site-map.astro`, `src/pages/resources.astro`, `src/config/site.ts`, `src/components/common/SEO.astro`, `src/components/layout/Header.astro`, `AI_CONTEXT.md` | 已上線 (PR #82) |
| 2026-12-03 | 修復全站超連結與 301 轉址：修正 `public/_redirects` 12 條失效目的地、標記 `/threads/frequency/` 為 `@pending-confirm`、消除 35 條多重跳轉、修正 `public/narrative-engine/index.html` 連結、新增 `tools/check-links.mjs` 並整合至 `npm run build` | `public/_redirects`, `public/narrative-engine/index.html`, `tools/check-links.mjs`, `package.json`, `AI_CONTEXT.md` | 已上線 (PR #82) |
| 2026-12-03 | 同步全站起點卡片、主題學習路線與 `llms.txt` 內 42 處手動標題對齊最新文章標題（`themes.ts` 25 處、`start-here.astro` 13 處、`llms.txt` 4 處） | `src/lib/themes.ts`, `src/pages/start-here.astro`, `public/llms.txt`, `AI_CONTEXT.md` | 已上線 (PR #81) |
