# `billy4select.com` 全站 5×4 內容矩陣與 GEO/SEO 升級規格書（專案對齊版）

> **專案背景**：本文件為 `billy4select.com`（比利陳｜行銷裡的路人甲）的全站內容架構與工程升級藍圖，已依據實際 Astro 5 程式碼與正式網址路由校準。
> **核心理念**：捨棄單向線性課程思維，改採 **「5×4 網狀內容矩陣（5 大核心支柱 × 4 種內容功能）」**。無論 30–45 歲上班族從哪一個痛點或工具進站，都能透過「同支柱深化（Vertical）」與「跨支柱場景連動（Horizontal）」在站內自然探索，在工作之餘透過閱讀與輸出累積個人資產與選擇權。
> **技術架構**：Astro 5 靜態網站（`src/content.config.ts` Content Collections Frontmatter 驅動矩陣關聯，搭配原生元件與現有 `entity.ts` JSON-LD 結構化資料）。

---

## 路由與站內規範對齊表（重要）

| 項目 | 正式網址（不可更動） | 說明 |
|---|---|---|
| 知識地圖主頁 | `/topics/` | 整合 4 套系統教學與 8 大主題書櫃（不另建 `/knowledge-map/` 分散權重） |
| 支柱 1：定位與職涯破局 | `/topics/career/`（階段 3 擴充 `/positioning-guide/`） | 涵蓋職涯轉型、可攜帶資產、PKM 與書籍思維 |
| 支柱 2：AI 工作流與產能 | `/ai-work-team/` + `/topics/ai-workflow/` | 沿用既有系統教學與支柱頁網址 |
| 支柱 3：Threads 與社群驗證 | `/threads/` + `/topics/personal-business/` | 沿用既有系統教學與支柱頁網址 |
| 支柱 4：SEO 與長青資產 | `/seo/` + `/topics/marketing/seo-from-zero/` | 沿用既有系統教學與支柱頁網址 |
| 支柱 5：變現與行銷診斷 | `/marketing/` + `/topics/marketing/` + `/topics/business-model/` | 沿用既有系統教學與支柱頁網址 |
| 從這裡開始 | `/start-here/` | 保留現有「4 條路線 × 12 篇單篇長文」結構 |
| 免費資源 | `/resources/` | 任務卡、AI 指令範本、工作流模板、知識字典（全部免費） |
| NARRATIVE ENGINE | `/narrative-engine/` | **付費工具**（不可標示為免費） |

---

## 分階段實作計畫

### 階段 1：底層資料模型、GEO 基礎與網狀導覽（本階段）
1. 在 `src/content.config.ts` 新增三個選填矩陣欄位（向下相容既有文章）：
   - `pillar`: `'positioning' | 'ai-workflow' | 'threads' | 'seo' | 'monetization'`
   - `matrixRole`: `'hub' | 'diagnosis' | 'howto' | 'tool'`
   - `crossPillars`: `Array<'positioning' | 'ai-workflow' | 'threads' | 'seo' | 'monetization'>`
2. 為 `src/content/blog/*.md` 全部 74 篇文章補齊 `pillar`、`matrixRole`、`crossPillars`。
3. 建立 `src/lib/content-matrix.ts`（五大支柱中繼資料、角色徽章、推薦演算）與 `src/components/blog/MatrixNavFooter.astro`（文章底部「同支柱深化＋跨支柱連動」網狀雙向導覽）。
4. 建立 `public/llms.txt`（使用真實已驗證網址，供大型語言模型與 AI 搜尋引擎精準索引）。

### 階段 2：互動知識地圖與著作專區（下一階段）
1. 在現有 `/topics/` 上疊加「5 大支柱 × 4 種內容功能」互動矩陣篩選器，下方保留經典 8 大主題書櫃。
2. 建立 `/books/` 五本著作專區（整合現有 `entityConfig.books` 與 `ItemList + Book` JSON-LD）。

### 階段 3：第五支柱指南與獨立工具頁（後續擴充）
1. 建立 `/positioning-guide/`（定位與職涯破局系統指南）。
2. 抽出 `/tools/roas-calculator/` 獨立免費計算機頁（與付費工具 `/narrative-engine/` 明確區隔）。
