import type { NonCompliance, Report } from '../types';

/** Fills gaps in data from any source, so the UI never checks for undefined. */
export function normalizeReport(r: Partial<Report> & Pick<Report, 'id' | 'projectId'>): Report {
  return {
    ...r,
    title: r.title || 'Untitled report',
    visitDate: r.visitDate || '',
    text: r.text?.trim() || '',
    nonCompliances: (r.nonCompliances ?? []).map(normalizeNc),
    pdfUrl: r.pdfUrl && asset(r.pdfUrl),
    photos: (r.photos ?? []).map(withBase), plans: (r.plans ?? []).map(withBase),
    sketches: (r.sketches ?? []).map(withBase), engineerFiles: (r.engineerFiles ?? []).map(withBase),
  };
}

/** Applies the defaults from SPEC section 3. */
export function normalizeNc(n: Partial<NonCompliance>, i: number): NonCompliance {
  return {
    id: n.id || `nc-${i + 1}`,
    description: n.description || 'No description provided',
    severity: n.severity || 'Unrated',
    status: n.status || 'Open',
    dueDate: n.dueDate || '',
  };
}

/** Newest first, limited to `max`. Does not mutate the input. */
export const recentReports = (reports: Report[], max = 5) =>
  [...reports].sort((a, b) => b.visitDate.localeCompare(a.visitDate)).slice(0, max);

/** Every NC paired with the report it came from. */
export const allNonCompliances = (reports: Report[]) =>
  recentReports(reports, reports.length).flatMap(report =>
    report.nonCompliances.map(nc => ({ nc, report })));

/** Formats an ISO date without time zone shifts. */
export function formatDate(iso: string, fallback = 'Not set') {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? fallback : d.toLocaleDateString(undefined, { dateStyle: 'medium' });
}

export const isPdf = (url: string) => url.startsWith('data:application/pdf') || /\.pdf($|[?#])/i.test(url);
export const isImage = (url: string) => url.startsWith('data:image') || /\.(png|jpe?g|webp|gif|svg)($|[?#])/i.test(url);

/** Suggested download name: the display name plus the file's extension. */
export function fileName(name: string, url: string) {
  const ext = url.startsWith('data:')
    ? url.slice(url.indexOf('/') + 1).split(/[+;,]/)[0]
    : url.split(/[?#]/)[0].match(/\.(\w+)$/)?.[1];
  const base = name.replace(/\s*\(PDF\)$/i, '').replace(/[\\/:*?"<>|]/g, '-');
  return ext && !base.toLowerCase().endsWith(`.${ext}`) ? `${base}.${ext}` : base;
}

/** Makes "/file" paths work under a subfolder such as GitHub Pages. */
export const asset = (url: string) =>
  url.startsWith('/') && !url.startsWith('//') ? import.meta.env.BASE_URL + url.slice(1) : url;
const withBase = (f: { name: string; url: string }) => ({ ...f, url: asset(f.url) });

export function formatDuration(minutes?: number) {
  if (!minutes) return '';
  const h = Math.floor(minutes / 60), m = minutes % 60;
  return [h && `${h} h`, m && `${m} min`].filter(Boolean).join(' ');
}
