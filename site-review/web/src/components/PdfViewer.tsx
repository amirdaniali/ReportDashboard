import { useEffect, useRef, useState } from 'react';
import { getDocument, GlobalWorkerOptions, type PDFDocumentProxy } from 'pdfjs-dist';
import { config } from '../config';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

GlobalWorkerOptions.workerSrc = workerUrl;

/** Draws one page at a time. Give it key={url} so state resets per file. */
export default function PdfViewer({ url }: { url: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [doc, setDoc] = useState<PDFDocumentProxy>();
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(config.defaultPdfZoom);
  const [error, setError] = useState('');

  useEffect(() => {
    let live = true;
    const task = getDocument({ url });
    task.promise.then(d => live && setDoc(d), () => live && setError('Preview failed. Try downloading the file.'));
    return () => { live = false; task.destroy(); };
  }, [url]);

  useEffect(() => {
    let cancelled = false;
    let render: { cancel(): void; promise: Promise<void> } | undefined;
    doc?.getPage(page).then(p => {
      const el = canvas.current;
      if (cancelled || !el) return;
      const ratio = window.devicePixelRatio || 1; // sharp on high-density screens
      const view = p.getViewport({ scale: zoom * ratio });
      el.width = view.width; el.height = view.height;
      el.style.width = `${view.width / ratio}px`;
      render = p.render({ canvasContext: el.getContext('2d')!, viewport: view });
      render.promise.catch(() => { /* cancelled by a newer render */ });
    });
    return () => { cancelled = true; render?.cancel(); };
  }, [doc, page, zoom]);

  if (error) return <p role="alert">{error}</p>;
  if (!doc) return <p>Loading PDF…</p>;
  return (<div>
    <div className="toolbar">
      <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
      <span>Page {page} of {doc.numPages}</span>
      <button disabled={page >= doc.numPages} onClick={() => setPage(page + 1)}>Next</button>
      <button disabled={zoom <= 0.5} onClick={() => setZoom(zoom - 0.25)}>Zoom out</button>
      <button disabled={zoom >= 3} onClick={() => setZoom(zoom + 0.25)}>Zoom in</button>
    </div>
    <div className="scroll"><canvas ref={canvas} /></div>
  </div>);
}
