/** Typed access to public/config.js, with defaults for anything left out. */
const defaults = {
  siteName: 'Site reports', subtitle: 'Contractor console',
  maxRecentReports: 5, defaultPdfZoom: 1, showPhotoCredits: true,
  dataSource: 'mock', apiUrl: '', contractorId: 'demo-contractor',
  theme: {} as Record<string, string>, customCss: '',
};

declare global { interface Window { APP_CONFIG?: Partial<typeof defaults> } }

export const config = { ...defaults, ...window.APP_CONFIG };

/** Sets the page title, CSS variables and custom CSS. */
export function applyConfig() {
  document.title = config.siteName;
  for (const [name, value] of Object.entries(config.theme))
    document.documentElement.style.setProperty(`--${name}`, value);
  const style = document.createElement('style');
  style.textContent = config.customCss;
  document.head.append(style);
}
