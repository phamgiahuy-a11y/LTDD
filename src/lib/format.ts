export function formatVnd(amount: number): string {
  return amount.toLocaleString('vi-VN') + 'đ';
}

export function formatSold(sold: number): string {
  if (sold >= 1000) return (sold / 1000).toFixed(sold >= 10000 ? 0 : 1).replace('.', ',') + 'k';
  return String(sold);
}

/** Formats an ISO date string into a readable Vietnamese date-time label. */
export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** Normalizes text for accent-insensitive search on mobile keyboards. */
export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

