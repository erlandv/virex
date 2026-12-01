// Client-side share modal & canvas card generator

interface SharePayload {
  title?: string;
  description?: string;
  url?: string;
  category?: string;
  author?: string;
}

const getModal = () => document.getElementById('share-card-modal') as HTMLElement | null;

let hideModalTimer: number | undefined;
let copyResetTimer: number | undefined;

function setCopiedState(modal: HTMLElement, copied: boolean) {
  const copyIcon = modal.querySelector('[data-copy-icon]') as HTMLElement | null;
  const checkIcon = modal.querySelector('[data-check-icon]') as HTMLElement | null;
  const copyLabel = modal.querySelector('[data-copy-label]') as HTMLElement | null;

  copyIcon?.classList.toggle('is-active', !copied);
  checkIcon?.classList.toggle('is-active', copied);
  if (copyLabel) {
    copyLabel.textContent = copied ? '已複製' : '複製連結';
  }
}

export function openShareModal(payload: SharePayload = {}) {
  const modal = getModal();
  if (!modal) return;

  window.clearTimeout(hideModalTimer);

  const panel = modal.querySelector('.share-modal-panel') as HTMLElement | null;
  const title = payload.title || panel?.dataset.shareTitle || document.title;
  const description = payload.description || panel?.dataset.shareDesc || '';
  const url = payload.url || panel?.dataset.shareUrl || window.location.href;
  const category = payload.category || panel?.dataset.shareCategory || '行銷裡的路人甲';
  const author = payload.author || panel?.dataset.shareAuthor || '比利陳｜行銷裡的路人甲';

  if (panel) {
    panel.dataset.shareTitle = title;
    panel.dataset.shareDesc = description;
    panel.dataset.shareUrl = url;
    panel.dataset.shareCategory = category;
    panel.dataset.shareAuthor = author;
  }

  const titleEl = modal.querySelector('#share-card-title');
  const descEl = modal.querySelector('[data-share-preview] p');
  const urlEl = modal.querySelector('[data-share-preview] .truncate');
  const statusEl = modal.querySelector('[data-share-status]');

  if (titleEl) titleEl.textContent = title;
  if (descEl) descEl.textContent = description;
  if (urlEl) urlEl.textContent = url;
  if (statusEl) statusEl.textContent = '';

  setCopiedState(modal, false);

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.setAttribute('data-state', 'open');

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      modal.classList.add('is-open');
    });
  });
}

export function closeShareModal() {
  const modal = getModal();
  if (!modal) return;

  modal.classList.remove('is-open');
  modal.setAttribute('data-state', 'closed');

  window.clearTimeout(hideModalTimer);
  hideModalTimer = window.setTimeout(() => {
    if (modal.getAttribute('data-state') === 'closed') {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }, 150);
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const chars = Array.from(text);
  const lines: string[] = [];
  let current = '';

  for (const ch of chars) {
    const test = current + ch;
    if (ctx.measureText(test).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = ch;
      if (lines.length >= maxLines) {
        lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + '…';
        return lines;
      }
    } else {
      current = test;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

async function downloadShareCardImage(modal: HTMLElement) {
  const panel = modal.querySelector('.share-modal-panel') as HTMLElement | null;
  const statusEl = modal.querySelector('[data-share-status]') as HTMLElement | null;

  const title = panel?.dataset.shareTitle || document.title;
  const description = panel?.dataset.shareDesc || '';
  const url = panel?.dataset.shareUrl || window.location.href;
  const category = panel?.dataset.shareCategory || '行銷裡的路人甲';
  const author = panel?.dataset.shareAuthor || '比利陳｜行銷裡的路人甲';

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#FAF8F3';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#F7BE29';
  ctx.fillRect(0, 0, width, 18);

  const pad = 84;
  ctx.fillStyle = '#111111';
  ctx.font = '700 28px "Noto Sans TC", sans-serif';
  ctx.fillText(category, pad, 110);

  ctx.fillStyle = '#6B7280';
  ctx.font = '500 26px "Noto Sans TC", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(author, width - pad, 110);
  ctx.textAlign = 'left';

  ctx.strokeStyle = '#E5E7EB';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, 145);
  ctx.lineTo(width - pad, 145);
  ctx.stroke();

  ctx.fillStyle = '#111111';
  ctx.font = '800 54px "Noto Sans TC", sans-serif';
  const titleLines = wrapText(ctx, title, width - pad * 2, 4);
  let y = 240;
  for (const line of titleLines) {
    ctx.fillText(line, pad, y);
    y += 74;
  }

  if (description) {
    y += 28;
    ctx.fillStyle = '#4B5563';
    ctx.font = '400 32px "Noto Sans TC", sans-serif';
    const descLines = wrapText(ctx, description, width - pad * 2, 6);
    for (const line of descLines) {
      ctx.fillText(line, pad, y);
      y += 50;
    }
  }

  ctx.strokeStyle = '#E5E7EB';
  ctx.beginPath();
  ctx.moveTo(pad, height - 150);
  ctx.lineTo(width - pad, height - 150);
  ctx.stroke();

  ctx.fillStyle = '#111111';
  ctx.font = '700 28px "Noto Sans TC", sans-serif';
  ctx.fillText('行銷裡的路人甲 · billy4select.com', pad, height - 92);

  ctx.fillStyle = '#6B7280';
  ctx.font = '400 22px "Noto Sans TC", sans-serif';
  const shortUrl = url.replace(/^https?:\/\//, '');
  ctx.fillText(shortUrl.slice(0, 56), pad, height - 52);

  const link = document.createElement('a');
  link.download = 'billy4select-share-card.png';
  link.href = canvas.toDataURL('image/png');
  link.click();

  if (statusEl) {
    statusEl.textContent = '已產生並下載分享圖（1080×1350）';
  }
}

function bindShareEvents() {
  const modal = getModal();
  if (!modal || modal.dataset.bound === 'true') return;
  modal.dataset.bound = 'true';

  document.querySelectorAll('[data-open-share]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const el = trigger as HTMLElement;
      openShareModal({
        title: el.dataset.shareTitle,
        description: el.dataset.shareDesc,
        url: el.dataset.shareUrl,
        category: el.dataset.shareCategory,
        author: el.dataset.shareAuthor,
      });
    });
  });

  modal.querySelectorAll('[data-share-close]').forEach((btn) => {
    btn.addEventListener('click', closeShareModal);
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeShareModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('data-state') === 'open') {
      closeShareModal();
    }
  });

  const copyBtn = modal.querySelector('[data-share-copy]');
  copyBtn?.addEventListener('click', async () => {
    const panel = modal.querySelector('.share-modal-panel') as HTMLElement | null;
    const statusEl = modal.querySelector('[data-share-status]') as HTMLElement | null;
    const shareUrl = panel?.dataset.shareUrl || window.location.href;

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedState(modal, true);
      if (statusEl) statusEl.textContent = '已複製文章連結到剪貼簿';
      window.clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(() => {
        setCopiedState(modal, false);
      }, 1800);
    } catch {
      if (statusEl) statusEl.textContent = '請手動複製網址列連結';
    }
  });

  const downloadBtn = modal.querySelector('[data-share-download]');
  downloadBtn?.addEventListener('click', () => {
    void downloadShareCardImage(modal);
  });
}

bindShareEvents();
document.addEventListener('astro:after-swap', bindShareEvents);

declare global {
  interface Window {
    openShareModal?: (payload?: SharePayload) => void;
    closeShareModal?: () => void;
  }
}

window.openShareModal = openShareModal;
window.closeShareModal = closeShareModal;
