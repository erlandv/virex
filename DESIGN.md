# DESIGN.md — 比利陳｜行銷裡的路人甲（風格 B：俐落工具書／現代知識庫）

> 任何修改、新增或重構前端畫面與元件的任務，動手前必須先完整讀取本文件。

---

## 1. Spacing & Layout（版面骨架與對齊基準線）

- **全站外殼層固定為 `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`，且 `#site-header` 高度固定 `h-16`（64px）。**
  Why：確保與教學子站 `public/series-assets/series-shell.css` 維持像素級對齊，避免導覽列跳動。
- **標準內容與索引層統一為 `max-w-4xl mx-auto px-4 sm:px-6 lg:px-8`（僅長文閱讀頁 `BlogLayout` 使用雙欄 `220px + 760px`）。**
  Why：讓麵包屑、頁首帶（`.page-band`）、大標題與所有卡片左緣切齊同一條垂直基準線，禁止擅自改為多欄 Grid 或混用 `max-w-3xl` / `max-w-6xl`。
- **嚴格遵守親密性間距階層：組內元素 `8px–12px`（`mt-2` / `mt-3`），區塊之間 `32px–48px`（`py-10` / `py-12`）。**
  Why：用留白距離區分資訊層級，減少層層套框造成的視覺壓迫。

---

## 2. Surfaces & Color（表面層次與克制用色）

- **全站維持「90% 黑白灰表面 + 10% 品牌橘強調」比例，強制使用 `src/styles/global.css` 語意變數（`bg-background`、`bg-surface`、`text-text`、`text-text-muted`、`text-primary`、`text-on-primary`、`border-border`）。**
  Why：`--color-primary` 飽和度高，僅限用於眉標、主要行動按鈕與當前選中狀態；嚴禁寫死 `bg-white`、`text-white` 或 `gray-*` 色階，確保深淺色模式（`.dark`）雙向正常。
- **卡片與分區永遠使用 `1px` 細線邊框（`border border-border`）與微幅底色差區隔，禁用厚重陰影（`shadow-lg` / `shadow-xl`）。**
  Why：厚重陰影會讓知識庫顯得像廣告落地頁；細框線搭配微幅明度差更符合工具書的秩序感。
- **長文閱讀頁（`BlogLayout`）內的重點摘要與引用區塊，嚴禁使用橘色外框、橘色粗左線或橘色陰影；一律改用純上下 `1px` 細線（`border-y border-border`）或無邊框極淺灰底色（`bg-surface`）。**
  Why：長文閱讀需要安靜無干擾的視覺動線，高飽和橘色框會打斷閱讀節奏。
  <!-- 2026-12-02: "長文的這個我不喜歡他有這種設計，就是框加橘陰影" -->

---

## 3. Typography & Repetition（字體層級與重複語彙）

- **主標題（`<h1>`）與區塊大標（`<h2>`）收緊負字距（`tracking-[-0.02em]` 至 `tracking-[-0.025em]`），長文與描述段落限制閱讀寬度 `max-w-[65ch]`。**
  Why：中文字級放大時字距容易顯得鬆散，微調負字距能提升標題凝聚力；`65ch` 則確保最佳單行閱讀長度。
- **所有文章篇數、日期、計數與步驟編號，一律加上 `tabular-nums`；重點分類與步驟模組統一使用等寬兩位數編號（`01`、`02`、`03`）。**
  Why：等寬數字可防止篩選或切換時版面水平抖動，兩位數編號能建立全站一致的系統化手冊識別。
- **全站圓角階層固定：大卡片 `rounded-2xl`、內嵌列與按鈕 `rounded-xl` 或 `rounded-lg`、篩選膠囊 `rounded-full`。**
  Why：統一幾何比例，避免同一頁面混用直角與大圓角。

---

## 4. Motion & Interaction（克制動效與物理手感 — 源自 Emil Kowalski 設計工程原則）

- **只動畫狀態切換與直接操作反饋，嚴禁為靜態內容區塊加捲動淡入（scroll fade-in），也不為高頻操作（如鍵盤快捷鍵）加動畫。**
  Why：過度動畫會拖慢閱讀與查找速度；動效必須服務於「狀態提示」或「空間連續性」。
- **所有 UI 過渡時間控制在 `150ms–250ms`（按鈕按壓 `100ms–160ms`），進場與互動一律使用強 `ease-out`（`cubic-bezier(0.23, 1, 0.32, 1)`），嚴禁使用 `ease-in` 或 `transition-all`。**
  Why：`ease-in` 起步慢會讓介面感覺遲鈍；明確指定 `transition-[color,background-color,border-color,transform]` 可避免效能損耗與意外屬性跳動。
- **所有可點擊按鈕與微卡片加上按壓微縮反饋（`active:scale-[0.97]` 或 `active:scale-[0.99]`）；彈出選單（Dropdown / Popover）從觸發點縮放（`transform-origin`）且起始不低於 `scale(0.95)`（絕不從 `scale(0)` 放大），置中 Modal 則維持 `transform-origin: center`。**
  Why：物理按壓感能確認介面已接收指令；真實世界沒有物體從零憑空出現，從 `0.95` 配合透明度進場最自然。

---

## 5. Mobile Native & Break-UI（行動端原生體驗與極端資料防護）

- **懸停樣式（`:hover`）必須隔離在 `@media (hover: hover)` 內（搭配 `@media (hover: none)` 重置位移），表單輸入框字級維持 `>= 16px`，全螢幕高度使用 `100dvh` 取代 `100vh`。**
  Why：防止手機點擊返回後殘留 Sticky Hover 狀態、避免 iOS Safari 點擊輸入框自動放大畫面，以及防止網址列遮擋底部控制項。
- **Flex 容器內的圖示、頭像與數字徽章必須加上 `shrink-0`；多字詞膠囊標籤禁止寫死 `whitespace-nowrap`（僅內部數字徽章可不換行）。**
  Why：確保在 `320px–375px` 極窄螢幕與超長標題下，文字能安全折行且不會把右側數字壓扁或造成頁面橫向溢出。
