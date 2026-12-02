# AI 協作快速導讀與進度總表（AI_CONTEXT.md）

> **強制規則（詳見 `AGENTS.md`）**：
> 1. **每次新對話動工前**：同步 `origin/main` 後，**優先閱讀本檔**即可掌握全站架構與最新進度，無需重掃全站檔案。
> 2. **每次修改完成後**：**必須同步更新本檔**（更新「最後更新日期」「內容現況快照」「待辦清單狀態」與「最近修改紀錄」），確保不同 AI 對話之間進度 100% 一致。

- **最後更新**：2026-12-02（基準 commit：`7ff80da`）
- **專案倉庫**：`billy4select/virex1`
- **正式網站**：`https://www.billy4select.com`（比利陳｜行銷裡的路人甲）
- **技術棧**：Astro 5 + Tailwind CSS v4 + Cloudflare Pages（Wrangler）+ Pagefind 全文檢索 + Satori OG 圖產生器

---

## 1. 常用指令與驗證方式

- **輕量文章檢查（首選，約 0.1 秒、零依賴）**：`node tools/check-content.mjs`
- 開發預覽：`npm run dev`
- 靜態檢查（Lint + Prettier + Astro Type Check，僅改程式碼時使用）：`npm run check`
- 正式建置（含 prebuild 轉址/OG 檢查 + Pagefind，正式部署由 Cloudflare Pages 負責）：`npm run build`
- 單獨補齊 OG 圖：`npm run og`

> **省算力鐵律**：凡「僅修改 Markdown 文章、圖片/SVG、內鏈或文件」的任務，一律**只執行 `node tools/check-content.mjs`** 驗證，**嚴禁無故執行 `npm install`、`npm ci`、`npm run check` 與 `npm run build`**；單次修改超過 3 個檔案一律寫臨時腳本批次處理並於執行後刪除。
> **上線鐵律**：未經使用者明確回覆「可以上線」，**禁止** `git push`、`npm run deploy`、`wrangler deploy`。
> **禁區檔案**：`astro.config.mjs`、`src/config/site.ts`（`url`）、`wrangler.jsonc`、`src/pages/robots.txt.ts`、`public/_redirects`、`tools/check-redirects.mjs`、`public/ads.txt`、`googlec0026ef1195a0d98.html`（含 `public/`）、`BaseLayout.astro` 的 GTM／廣告碼一律禁止更動。

---

## 2. 全站架構速查（Single Source of Truth）

### 2.1 四大核心主題（目前唯一主分類）
定義於 `src/lib/themes.ts`（`blogThemes`、`themeLearningPaths`）：

| 主題名稱 (`category`) | 主題網址 | 起始入門文 (`startGuide`) | 目前篇數 |
| --- | --- | --- | ---: |
| **工作方法與 AI** | `/topics/work-ai/` | `ai-work-start-guide` | 29 |
| **行銷與個人品牌** | `/topics/marketing-brand/` | `marketing-personal-brand-start-guide` | 42 |
| **商業與經營思考** | `/topics/business-thinking/` | `business-thinking-start-guide` | 7 |
| **閱讀、學習與思考** | `/topics/learning-thinking/` | `learning-thinking-start-guide` | 12 |
| **合計** | — | 4 篇入門指南（皆已深化） | **90**（0 草稿） |

### 2.2 關鍵資料與設定檔
- `src/lib/themes.ts`：四大主題、子題關鍵字動態歸類、`startGuide`、`themeLearningPaths`（1-2-3-4 學習路徑）。
- `src/lib/content-matrix.ts`：文章底部「同支柱深化／跨支柱連動」矩陣導覽（5 支柱：`positioning` / `ai-workflow` / `threads` / `seo` / `monetization`）。
- `src/lib/topic-curation.ts`：**舊版轉址與摘要對照檔**，目前用於：
  - `articleOutcomes`（文章頁延伸區塊的一句話摘要，已與 90 篇文章 100% 對齊、0 dead slug）
  - `getArticleTopicCluster()`（已改為依四大主分類運作）
  - `src/pages/topics/[topic].astro` 與 `[topic]/[slug].astro`（舊網址 301 轉址來源，已清掉 17 個 dead `articleIds`）
- `src/config/navigation.ts`：Header／Footer 導覽（Substack 電子報：`https://billy4select.substack.com/`；NARRATIVE ENGINE 為付費工具 `/narrative-engine/`）。
- `src/pages/` 核心頁面：`/`、`/start-here/`、`/topics/`、`/topics/[topic]/`、`/blog/`、`/blog/[...slug]/`、`/resources/`、`/positioning-guide/`、`/about/`、`/testimonials/`、`/faq/`、`/contact/`、`/site-map/`、`/privacy/`、`/disclaimer/`。
- `public/narrative-engine/index.html`：付費工具靜態頁；`public/llms.txt`：AI 檢索說明檔（已對齊四大主題與直連網址）。

### 2.3 品牌與寫作規範速記
- 品牌稱呼統一：**「比利陳｜行銷裡的路人甲」**
- 電子報連結統一：`https://billy4select.substack.com/`（禁用 `kit.com`）
- **NARRATIVE ENGINE**（`/narrative-engine/`）為**付費工具**，不可寫成免費
- 新文章／大幅改寫必檢：`testedAt` + `testNotes` + `sources`、開頭結論／3 秒速查表、至少 1 條連往四大 `/topics/.../` 的內鏈、登記 `articleOutcomes`、補齊 OG 圖

---

## 3. 全站盤點待辦清單（依優先級排序）

> 下次對話可直接從此清單挑選項目執行；完成後請打勾 `[x]` 並記錄到第 4 節。

### P0｜高優先：明顯內容重疊與壞連結／缺圖修復
- [x] **Threads 沒流量重疊整併**：精簡 `threads-not-pro.md` 第四節與標題／摘要（聚焦新手起步、人設與 IG 分工，並補 `pillar: threads`），導流至 `threads-no-traffic-diagnosis.md` 專攻沒流量排查。
- [x] **補齊 6 篇缺失的 OG 預覽圖**（並同步更新 `threads-not-pro.png` 與 `tools/og-manifest.json`）：`ai-work-start-guide`、`business-thinking-start-guide`、`learning-thinking-start-guide`、`marketing-personal-brand-start-guide`、`threads-no-traffic-diagnosis`、`working-professional-self-study-guide`。
- [x] **修復既有文章缺圖（2 張）**：補齊 `public/images/blog/ai-knowledge-capture-flow.svg` 與 `public/images/blog/ai-knowledge-capture-3-traps.svg`（對齊全站暖色卡片 SVG 風格）。
- [x] **清理文章內的舊版 `/topics/...` 內鏈**：批次更新 84 篇文章共 116 條舊路徑（含 `threads-not-pro.md` 共 118 條），全部直連四大主題 `/topics/work-ai/`、`/topics/marketing-brand/`、`/topics/business-thinking/`、`/topics/learning-thinking/`。

### P1｜中優先：新舊架構對齊與 SEO 補強
- [x] **統一「四大主題」敘事，淘汰舊版「8 主題／19 小主題」殘留**：
  - `src/pages/about.astro`、`src/components/home/AboutSection.astro` 改讀 `blogThemes`，並同步更新 `src/pages/faq.astro` 與 `src/lib/themes.ts`（同步 `threads-not-pro` 新標題）。
  - `public/llms.txt` 全面更新為四大核心主題與直連網址。
  - `src/lib/topic-curation.ts` 清理 `articleOutcomes` 22 筆與 `topics[*].articleIds` 19 筆（17 個不重複）dead slug，並補齊 28 篇新文章的 `articleOutcomes`（90/90 完整對齊）。
- [x] **補齊 25 篇缺少 `pillar` 的文章**：全部 90 篇文章均已設定 `pillar`、`matrixRole` 與 `crossPillars`（文章底部 `MatrixNavFooter` 矩陣導覽全面啟用）。
- [x] **釐清並區隔 5 組中度重疊文章的角色定位與雙向導流**：
  - **AI 入門**：`ai-work-team-lesson-01` / `lesson-04` 開頭補角色定位與回連 `ai-work-start-guide`。
  - **AI 會議與知識沉澱**：`ai-work-team-workflows-meeting-notes` vs `ai-knowledge-capture-meetings-projects` 雙向標明「會議當下模板 vs 會後知識庫沉澱」分工。
  - **新手學行銷**：`learn-marketing-roadmap` 補 5 階段速查檢核表，並明確區隔並互連 `marketing-personal-brand-start-guide` 與 `digital-marketing-basics`。
  - **受眾分析**：`audience-broad-or-focused` 補「利基 vs 大眾」3 秒決策表，並於首段標明與 `audience-is-not-a-label` 的分工。
  - **中階主管／資深員工 AI 轉型**：`middle-manager-transition-to-ai-curator-3-stages` 補三階段速查表，並於首段與文末明確區隔並互連 `senior-employees-ai-upskilling-strategy-not-replaced`。

### P2｜長期優化：分批深化與收尾
- [x] **批次 A（E-E-A-T 實測證據補齊）**：已為 19 篇工具／AI 工作流（11 篇）、Threads 平台操作（4 篇）與數據分析／漏斗診斷（4 篇）文章批次補齊 `testedAt`、`testNotes` 與官方 `sources`（保留既有一兩項原值）；全站目前 67/90 篇具 `testedAt`/`testNotes`、64/90 篇具官方 `sources`（其餘 23 篇屬閱讀心得、職涯心態或策略概念文，不強塞實測卡）。
- [x] **批次 B（行銷/SEO 薄內容 4 篇深化）**：已深化 `free-seo-tools`、`ig-insights-report-guide`、`website-speed-seo-checks`、`ad-fatigue-frequency-creative-rotation` 共 4 篇高搜尋價值文章（補開頭結論、3 秒速查表、實戰診斷案例、明確門檻／操作 SOP，並更新 `updatedDate` 至 `2026-12-02`）。
- [x] **批次 C（商業/知識管理薄內容 3 篇深化）**：已深化 `sales-forecast-4-methods`、`analyze-company-strategy-public-info`、`personal-knowledge-system-minimal` 共 3 篇商業與知識管理偏短文章（補開頭結論、3 秒速查表、具體數字演算／拆解流程／4 欄知識卡模板，並更新 `updatedDate` 至 `2026-12-02`；全站 P0–P2 盤點待辦已全數完成）。
- [x] **批次 D（SaaS 模板殘留清理）**：已完成第 1–3 類無效／孤兒檔與 Virex 原生 SaaS 模板殘留清理（共 116 個檔案，並移除 `src/content.config.ts` 未使用的 `changelog` 集合）；後續若再發現零星殘留可於此批次收尾。

---

## 4. 最近修改紀錄（每次修改完必填，保留最近 10 筆）

| 日期 | 任務摘要 | 改動檔案 | 狀態 |
| --- | --- | --- | --- |
| 2026-12-02 | 重構 `/start-here/`「開始這裡」頁面：由 4 條路線擴充為 5 條學習路徑（15 個起點，已核對並自動修正 3 個實際對應 slug：`ai-work-team-lesson-03`、`search-intent-guide`、`content-to-product-knowledge-business`），更新主標題區數據標籤與底部 4 個分流入口及頁尾備註 | `src/pages/start-here.astro`, `AI_CONTEXT.md` | 已上線 |
| 2026-12-02 | 完成 P2 批次 C（全站盤點收官）：深化 3 篇商業與知識管理偏短文章（`sales-forecast-4-methods`、`analyze-company-strategy-public-info`、`personal-knowledge-system-minimal`），補齊開頭結論、3 秒速查表、實戰演算／拆解案例與知識卡模板（`check-content.mjs` 90 篇 0 致命錯誤） | `src/content/blog/sales-forecast-4-methods.md`, `analyze-company-strategy-public-info.md`, `personal-knowledge-system-minimal.md`, `AI_CONTEXT.md` | 已上線 (`7ff80da`) |
| 2026-12-02 | 完成 P2 批次 B：深化 4 篇行銷／SEO 偏短文章（`free-seo-tools`、`ig-insights-report-guide`、`website-speed-seo-checks`、`ad-fatigue-frequency-creative-rotation`），補齊開頭結論、3 秒速查表、實戰案例與明確判斷門檻（`check-content.mjs` 90 篇 0 致命錯誤） | `src/content/blog/free-seo-tools.md`, `ig-insights-report-guide.md`, `website-speed-seo-checks.md`, `ad-fatigue-frequency-creative-rotation.md`, `AI_CONTEXT.md` | 已上線 (`69acd1b`) |
| 2026-12-01 | 完成 P2 批次 A：為 19 篇工具／AI 工作流、Threads 平台與數據分析文章批次補齊 `testedAt`、`testNotes` 與官方 `sources`（67/90 具實測條件、64/90 具官方來源，`check-content.mjs` 0 致命錯誤） | `src/content/blog/*.md` (19 篇), `AI_CONTEXT.md` | 已上線 (`838ac43`) |
| 2026-12-01 | 建立 0.1 秒零依賴文章檢查腳本 `tools/check-content.mjs`（90 篇全數通過、0 致命錯誤）；將省算力鐵律寫入 `AGENTS.md` 與 `AI_CONTEXT.md`，並將 P2 待辦拆分為批次 A–D | `tools/check-content.mjs`, `AGENTS.md`, `AI_CONTEXT.md` | 已上線 (`229f725`) |
| 2026-12-01 | 完成 P1 全三項：統一四大主題敘事與 `llms.txt`、清理並補齊 `topic-curation.ts`（90/90）、補齊 25 篇文章 `pillar`（90/90）、釐清 5 組中度重疊文章角色分工與雙向導流 | `src/pages/about.astro`, `src/components/home/AboutSection.astro`, `src/pages/faq.astro`, `public/llms.txt`, `src/lib/topic-curation.ts`, `src/lib/themes.ts`, `src/content/blog/*.md` (29 篇), `AI_CONTEXT.md` | 已上線 (`f6a6215`) |
| 2026-12-01 | 完成 P0 全四項：Threads 沒流量重疊整併、補齊 6 篇缺 OG 圖、補齊 2 張知識沉澱 SVG、批次清理 84 篇文章共 116 條舊 `/topics/` 內鏈 | `src/content/blog/*.md` (84 篇), `public/images/blog/ai-knowledge-capture-*.svg` (2 張), `public/og/*.png` (7 張), `tools/og-manifest.json`, `AI_CONTEXT.md` | 已上線 |
| 2026-12-01 | 首頁 Hero 主視覺標題上方新增眉標小字「一個十年行銷人的經驗與思考」（`Hero.astro` 新增 `eyebrow` prop） | `src/components/sections/marketing/Hero.astro`, `src/pages/index.astro`, `AI_CONTEXT.md` | 已上線 |
| 2026-12-01 | 修復 `tools/sync-series-chrome.mjs` 刪除舊版靜態系列目錄後 `walk()` 找不到目錄的 prebuild 報錯 | `tools/sync-series-chrome.mjs`, `AI_CONTEXT.md` | 已上線 (`2093d74`) |
| 2026-12-01 | 清理第 1–3 類無效檔案（孤兒圖、舊版架構元件、Virex SaaS 模板殘留共 116 檔），並移除 `changelog` 集合定義 | `src/content.config.ts`, `AI_CONTEXT.md` 及刪除 116 檔 | 已上線 (`28750ae`) |
