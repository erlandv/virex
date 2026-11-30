import { defineCollection, z } from 'astro:content'; 
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedDate: z.coerce.date(),
    /** 內容有實質修改時才填；有填才會顯示「最後更新」，並輸出 dateModified */
    updatedDate: z.coerce.date().optional(),
    author: z.string(),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    category: z.string().default('未分類'), // 新增：支援自動化相關閱讀邏輯
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    boost: z.boolean().default(false).optional(), // 支援你 MD 裡的 boost 欄位

    // --- 💡 關鍵新增：SEO 結構化資料欄位 ---
    schemaType: z.enum(['HowTo', 'FAQ', 'Article']).default('Article'),
    steps: z.array(z.object({
      name: z.string(),
      text: z.string(),
    })).optional(),
    faq: z.array(z.object({
      q: z.string(),
      a: z.string(),
    })).optional(),

    // --- 信任證據欄位：實測條件與官方出處 ---
    testedAt: z.string().optional(),
    testNotes: z.string().optional(),
    sources: z.array(z.object({
      label: z.string(),
      url: z.string().url(),
    })).optional(),

    // --- 5×4 內容矩陣座標欄位（選填，向下相容） ---
    pillar: z.enum(['positioning', 'ai-workflow', 'threads', 'seo', 'monetization']).optional(),
    matrixRole: z.enum(['hub', 'diagnosis', 'howto', 'tool']).optional(),
    crossPillars: z
      .array(z.enum(['positioning', 'ai-workflow', 'threads', 'seo', 'monetization']))
      .optional(),

    // --- 系統教學系列欄位（Single Source of Truth） ---
    series: z.string().optional(),
    seriesOrder: z.number().int().positive().optional(),
  }),
});

const changelog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/changelog' }),
  schema: z.object({
    version: z.string(),
    date: z.coerce.date(),
    title: z.string(),
    type: z.enum(['major', 'minor', 'patch']),
    draft: z.boolean().default(false),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/testimonials' }),
  schema: z.object({
    quote: z.string(),
    author: z.string(),
    role: z.string(),
    company: z.string(),
    avatar: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, changelog, testimonials };