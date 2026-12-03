import type { BlogPost } from './blog';
import { postUrl } from './blog';

export type MatrixPillar = 'positioning' | 'ai-workflow' | 'threads' | 'seo' | 'monetization';
export type MatrixRole = 'hub' | 'diagnosis' | 'howto' | 'tool';

export interface PillarMeta {
  id: MatrixPillar;
  name: string;
  shortName: string;
  hubHref: string;
  hubLabel: string;
  summary: string;
}

export const MATRIX_PILLARS: Record<MatrixPillar, PillarMeta> = {
  positioning: {
    id: 'positioning',
    name: '定位與職涯破局',
    shortName: '定位與職涯',
    hubHref: '/positioning-guide/',
    hubLabel: '進入「定位與職涯破局」完整指南',
    summary: '盤點可攜帶資產、建立閱讀與知識管理系統，找出工作之餘的第二曲線。',
  },
  'ai-workflow': {
    id: 'ai-workflow',
    name: 'AI 工作流與產能',
    shortName: 'AI 工作流',
    hubHref: '/topics/work-ai/',
    hubLabel: '瀏覽工作方法與 AI 文章',
    summary: '用分工流程、NotebookLM 與交付審核，把碎片時間變成穩定產出。',
  },
  threads: {
    id: 'threads',
    name: 'Threads 與社群驗證',
    shortName: 'Threads 社群',
    hubHref: '/topics/marketing-brand/',
    hubLabel: '瀏覽個人品牌與內容經營文章',
    summary: '低成本透過日常短文與電子報驗證觀點，自然累積第一批同頻信任。',
  },
  seo: {
    id: 'seo',
    name: 'SEO 與長青資產',
    shortName: 'SEO 長青資產',
    hubHref: '/topics/marketing-brand/',
    hubLabel: '瀏覽個人品牌與內容經營文章',
    summary: '從搜尋意圖、結構化寫作到技術排查，把好文章變成 24 小時自然流量。',
  },
  monetization: {
    id: 'monetization',
    name: '商業思考與變現',
    shortName: '商業與變現',
    hubHref: '/topics/business-thinking/',
    hubLabel: '瀏覽商業思考與自我經營文章',
    summary: '從需求驗證、商業模式到流量轉換與數據決策，看懂一門生意如何成立。',
  },
};

export const MATRIX_ROLE_LABELS: Record<MatrixRole, string> = {
  hub: '旗艦總覽',
  diagnosis: '痛點診斷',
  howto: '實戰操作',
  tool: '工具模板',
};

export interface MatrixLinkItem {
  id: string;
  title: string;
  href: string;
  pillarName: string;
  roleLabel: string;
}

export interface MatrixNavigation {
  pillar: PillarMeta;
  currentRoleLabel: string;
  verticalItems: MatrixLinkItem[];
  horizontalItems: MatrixLinkItem[];
}

/**
 * 依據文章的 pillar / matrixRole / crossPillars，計算「同支柱深化（Vertical）」與「跨支柱場景連動（Horizontal）」。
 * 結果完全固定（依發布日期排序，不使用隨機數），並排除自身與已顯示的下一篇／同簇文章避免重複。
 */
export function getMatrixNavigation(
  currentPost: BlogPost,
  allPosts: BlogPost[],
  excludeIds: string[] = []
): MatrixNavigation | undefined {
  const pillarId = currentPost.data.pillar as MatrixPillar | undefined;
  if (!pillarId) return undefined;

  const pillar = MATRIX_PILLARS[pillarId];
  const currentRole = (currentPost.data.matrixRole ?? 'howto') as MatrixRole;
  const excluded = new Set([currentPost.id, ...excludeIds]);

  const sortedPool = [...allPosts]
    .filter((p) => !excluded.has(p.id) && Boolean(p.data.pillar))
    .sort((a, b) => b.data.publishedDate.getTime() - a.data.publishedDate.getTime());

  // 1. 同支柱深化（Vertical）：優先挑選「不同 matrixRole」的文章，最多 2 篇
  const samePillar = sortedPool.filter((p) => p.data.pillar === pillarId);
  const diffRole = samePillar.filter((p) => (p.data.matrixRole ?? 'howto') !== currentRole);
  const sameRole = samePillar.filter((p) => (p.data.matrixRole ?? 'howto') === currentRole);
  const verticalSelected = [...diffRole, ...sameRole].slice(0, 2);

  for (const item of verticalSelected) excluded.add(item.id);

  // 2. 跨支柱場景連動（Horizontal）：依 crossPillars 依序各挑 1 篇最具代表性的文章，最多 2 篇
  const crossPillars = (currentPost.data.crossPillars ?? []) as MatrixPillar[];
  const horizontalSelected: BlogPost[] = [];

  for (const targetPillar of crossPillars) {
    if (horizontalSelected.length >= 2) break;
    if (targetPillar === pillarId) continue;
    const candidate = sortedPool.find(
      (p) => !excluded.has(p.id) && p.data.pillar === targetPillar
    );
    if (candidate) {
      horizontalSelected.push(candidate);
      excluded.add(candidate.id);
    }
  }

  const toItem = (p: BlogPost): MatrixLinkItem => ({
    id: p.id,
    title: p.data.title,
    href: postUrl(p.id),
    pillarName: MATRIX_PILLARS[p.data.pillar as MatrixPillar].shortName,
    roleLabel: MATRIX_ROLE_LABELS[(p.data.matrixRole ?? 'howto') as MatrixRole],
  });

  if (verticalSelected.length === 0 && horizontalSelected.length === 0) {
    return undefined;
  }

  return {
    pillar,
    currentRoleLabel: MATRIX_ROLE_LABELS[currentRole],
    verticalItems: verticalSelected.map(toItem),
    horizontalItems: horizontalSelected.map(toItem),
  };
}
