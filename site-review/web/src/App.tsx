import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { repository, CONTRACTOR_ID } from './data/repository';
import { useAsync } from './lib/useAsync';
import { config } from './config';
import Home from './pages/Home';
import ReportPage from './pages/Report';

/** Loads data once and shares it with both pages. */
export default function App() {
  const { data, error } = useAsync(
    () => Promise.all([repository.getProjects(), repository.getReports()]), CONTRACTOR_ID);
  // Client-side filtering is for display only; the server must enforce access.
  const projects = data?.[0] ?? [];
  const reports = data?.[1].filter(r => projects.some(p => p.id === r.projectId));
  const { pathname, hash } = useLocation();
  // Scroll to the #anchor once data has arrived.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, !!reports]);
  return (<>
    <header><Link to="/">{config.siteName}</Link><span>{config.subtitle}</span></header>
    <div className="shell">
    <nav aria-label="Main">
      <Link to="/">Dashboard</Link><Link to="/#recent">Recent reports</Link><Link to="/#ncs">Non-compliances</Link>
    </nav>
    <main>
      {error && <p role="alert">Couldn’t load reports: {error}. Reload to try again.</p>}
      <Routes>
        <Route path="/" element={<Home projects={projects} reports={reports} />} />
        <Route path="/reports/:id" element={<ReportPage projects={projects} reports={reports} />} />
        <Route path="*" element={<p>Page not found. <Link to="/">Go home</Link></p>} />
      </Routes>
    </main>
    </div>
  </>);
}
