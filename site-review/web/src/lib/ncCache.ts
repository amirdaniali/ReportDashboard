// Cached NC total per contractor. Storage can be blocked, so failures are ignored.
const key = (contractorId: string) => `ncTotal:${contractorId}`;

export function readNcTotal(contractorId: string): number | null {
  try {
    const v = localStorage.getItem(key(contractorId));
    return v === null ? null : Number(v);
  } catch { return null; }
}

export function writeNcTotal(contractorId: string, total: number) {
  try { localStorage.setItem(key(contractorId), String(total)); } catch { /* cache is optional */ }
}
