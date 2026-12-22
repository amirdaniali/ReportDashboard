/** Formats the report outline: "A." headings, "1." items, "a." sub-items. */
export default function ReportText({ text }: { text: string }) {
  return (<div className="outline">{text.split('\n').map((line, i) => {
    const t = line.trim();
    if (/^[A-Z]\.\s/.test(t)) return <h3 key={i}>{t}</h3>;
    return <p key={i} className={/^[a-z]\.\s/.test(t) ? 'sub' : undefined}>{t}</p>;
  })}</div>);
}
