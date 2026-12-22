import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { Project, Report } from '../types';
import { allNonCompliances, formatDate, recentReports } from '../lib/helpers';
import { readNcTotal, writeNcTotal } from '../lib/ncCache';
import { config } from '../config';
import { CONTRACTOR_ID } from '../data/repository';

export default function Home({ projects, reports }: { projects: Project[]; reports?: Report[] }) {
  const ncs = reports && allNonCompliances(reports);
  const total = ncs?.length ?? readNcTotal(CONTRACTOR_ID);
  useEffect(() => { if (ncs) writeNcTotal(CONTRACTOR_ID, ncs.length); }, [ncs?.length]);
  const projectName = (id: string) => projects.find(p => p.id === id)?.name;
  const stats = [
    ['Total non-compliances', total],
    ['Open', ncs?.filter(x => x.nc.status === 'Open').length],
    ['Assigned projects', reports && projects.length],
  ] as const;

  return (<>
    <h1>Dashboard</h1>
    <div className="stats">{stats.map(([label, value]) =>
      <div className="card" key={label}>{label}<strong>{value ?? '…'}</strong></div>)}</div>
    <section className="card" id="recent"><h2>Recent reports</h2>
      {!reports ? <p>Loading…</p> : !reports.length ? <p>No reports yet.</p> :
        <div className="scroll"><table>
          <thead><tr><th>Report</th><th>Project</th><th>Visit date</th></tr></thead>
          <tbody>{recentReports(reports, config.maxRecentReports).map(r => <tr key={r.id}>
            <td><Link to={`/reports/${r.id}`}>{r.title}</Link></td>
            <td>{projectName(r.projectId)}</td><td>{formatDate(r.visitDate)}</td></tr>)}</tbody>
        </table></div>}
    </section>
    <section className="card" id="ncs"><h2>All non-compliances</h2>
      {ncs && !ncs.length && <p>No non-compliances recorded.</p>}
      {!!ncs?.length && <div className="scroll"><table>
        <thead><tr><th>Description</th><th>Project</th><th>Severity</th><th>Status</th></tr></thead>
        <tbody>{ncs.map(({ nc, report }) => <tr key={`${report.id}-${nc.id}`}>
          <td><Link to={`/reports/${report.id}#report-text`}>{nc.description}</Link></td>
          <td>{projectName(report.projectId)}</td><td>{nc.severity}</td>
          <td><span className={nc.status === 'Open' ? 'chip open' : 'chip'}>{nc.status}</span></td></tr>)}</tbody>
      </table></div>}
    </section>
  </>);
}
