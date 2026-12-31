import type { DataRow } from '@/lib/tcms';

// Sort only the authorized records already loaded on the current page.
export function sortPage(rows: DataRow[], column: string, direction: string) {
  if (!column) return rows;
  const multiplier = direction === 'desc' ? -1 : 1;
  return [...rows].sort((a, b) => {
    const left = a[column], right = b[column];
    if (left == null) return right == null ? 0 : 1;
    if (right == null) return -1;
    if (typeof left === 'number' && typeof right === 'number') return (left - right) * multiplier;
    return String(left).localeCompare(String(right), undefined, { numeric: true, sensitivity: 'base' }) * multiplier;
  });
}

export function selectedPage(rows: DataRow[], selected: readonly string[]) {
  return rows.filter(row => typeof row['id'] === 'string' && selected.includes(row['id']));
}