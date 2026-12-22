import { useEffect, useState } from 'react';
import ReportText from '../components/ReportText';
import { config } from '../config';
import PdfViewer from '../components/PdfViewer';
import { Link, useParams } from 'react-router-dom';
import type { Attachment, Project, Report } from '../types';
import { asset, fileName, formatDate, formatDuration, isImage, isPdf } from '../lib/helpers';

/** Renders nothing when there are no files (requirement F4). */
function Files({ title, items, onPreview }: { title: string; items: Attachment[]; onPreview: (f: Attachment) => void }) {
  if (!items.length) return null;
  return (<section className="card"><h2>{title}</h2><div className="files">
    {items.map(f => <figure key={f.url + f.name}>
      {isImage(f.url) && <img src={f.url} alt={f.name} onError={e => {
        e.currentTarget.alt = 'Image file is missing'; }} />}
      <figcaption>{f.name}</figcaption>
      {isPdf(f.url) && <button onClick={() => onPreview(f)}>Preview</button>}
      <a href={f.url} download={fileName(f.name, f.url)}>Download</a>
    </figure>)}
  </div></section>);
}

export default function ReportPage({ projects, reports }: { projects: Project[]; reports?: Report[] }) {
  const { id } = useParams();
  const [preview, setPreview] = useState<Attachment>();
  const report = reports?.find(r => r.id === id);
  useEffect(() => setPreview(undefined), [id]);
  const show = (f: Attachment) => {
    setPreview(f);
    requestAnimationFrame(() => document.getElementById('preview')?.scrollIntoView());
  };

  if (!reports) return <p>Loading…</p>;
  if (!report) return <p>This report doesn’t exist or isn’t assigned to you.</p>;

  const project = projects.find(p => p.id === report.projectId);
  const facts = [
    ['Client', project?.clientName], ['Project ID', project?.number], ['Location', project?.location],
    ['Visit date', formatDate(report.visitDate)], ['Duration', formatDuration(report.durationMinutes)],
    ['Weather', report.weather],
  ].filter(([, value]) => value);
  const team = [['Observer', report.observer], ['Engineer', report.engineer], ['Principal', report.principal]]
    .filter(([, name]) => name) as [string, string][];
  const open = report.nonCompliances.filter(n => n.status === 'Open').length;

  return (<article>
    <div className="hero">
      <Link to="/">Back to dashboard</Link>
      <h1>{report.title}</h1>
      <p>{project?.name}</p>
      <span className={open ? 'chip open' : 'chip ok'}>{open ? `${open} open non-compliance${open > 1 ? 's' : ''}` : 'No open non-compliances'}</span>
      {report.pdfUrl && <div className="toolbar">
        <button className="primary" onClick={() => show({ name: 'Report PDF', url: report.pdfUrl! })}>Preview PDF</button>
        <a className="button" href={report.pdfUrl} download={fileName(report.title, report.pdfUrl)}>Download PDF</a>
      </div>}
    </div>

    <section className="card">
      <h2>Visit details</h2>
      <dl>{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      {!!team.length && <div className="team">{team.map(([role, name]) => <div key={role}>
        <b aria-hidden="true">{name.split(',')[0].split(' ').map(w => w[0]).join('')}</b>
        <span>{name}<small>{role}</small></span></div>)}</div>}
    </section>

    {preview && <section className="card" id="preview">
      <div className="toolbar"><h2>{preview.name}</h2><button onClick={() => setPreview(undefined)}>Close preview</button></div>
      <PdfViewer key={preview.url} url={preview.url} />
    </section>}

    <section className="card" id="report-text"><h2>Report</h2>
      {report.text ? <ReportText text={report.text} /> : <p>No written text. Check the attached files.</p>}</section>
    <section className="card" id="non-compliances"><h2>Non-compliances</h2>
      {!report.nonCompliances.length ? <p>No non-compliances recorded.</p> :
        <ul>{report.nonCompliances.map(n => <li key={n.id} className={n.status === 'Open' ? 'nc' : 'nc closed'}>
          <strong>{n.description}</strong>
          <small>Severity: {n.severity}. Status: {n.status}. Due: {formatDate(n.dueDate)}</small></li>)}</ul>}
    </section>
    <Files title="Pictures from the visit" items={report.photos} onPreview={show} />
    {config.showPhotoCredits && report.photos.some(f => f.url.includes('images/')) &&
      <p><a href={asset('/images/credits.json')} target="_blank" rel="noreferrer">Photo credits and licenses</a></p>}
    <Files title="Plans" items={report.plans} onPreview={show} />
    <Files title="Sketches" items={report.sketches} onPreview={show} />
    <Files title="Engineer’s files" items={report.engineerFiles} onPreview={show} />
  </article>);
}
