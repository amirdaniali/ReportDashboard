// Central settings. Edit, save and refresh the browser.
// On GitHub Pages, commit and push to publish changes.
window.APP_CONFIG = {
  siteName: 'Report Dashboard Demo',
  subtitle: 'Created by Amir Daniali',

  maxRecentReports: 5,        // rows under "Recent reports"
  defaultPdfZoom: 1,          // 0.5 to 3
  showPhotoCredits: false,     // check photo licenses before turning off

  dataSource: 'mock',         // 'mock', 'local' or 'api'
  apiUrl: '',                 // used when dataSource is 'api'
  contractorId: 'demo-contractor',
  // Everything here is public. Never put passwords or API keys in this file.

  theme: {
    navy: '#0d2b50', blue: '#1558b0', orange: '#f5820d',
    bg: '#f4f6f9', card: '#ffffff', ink: '#1c2733', line: '#dde3ea',
    font: 'Inter, Roboto, system-ui, sans-serif',
  },

  // Any extra CSS. It overrides styles.css when selectors are equally specific.
  customCss: `
    /* .hero h1 { font-size: 36px; } */
  `,
};
