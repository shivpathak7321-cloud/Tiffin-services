import { useEffect, useState } from 'react';
import { Check, Download, Loader2, X } from 'lucide-react';
import {
  exportStandaloneHtml,
  formatByteSize,
  shouldShowOwnerExport,
} from '../utils/htmlExport';

/**
 * Private owner-only floating bar to export a single standalone HTML file
 * with all photos embedded.
 *
 * Hidden from normal visitors! Reveal anytime via:
 *  - URL parameter: ?download=1 (or ?export=1)
 *  - Keyboard shortcut: Ctrl + Shift + E (Cmd + Shift + E on Mac)
 *
 * Tagged with data-owner-export-ui so it is ALWAYS stripped from the downloaded HTML.
 */
export function OwnerExportBar() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return shouldShowOwnerExport(window.location.search);
  });
  const [status, setStatus] = useState<string>('');
  const [exporting, setExporting] = useState(false);
  const [result, setResult] = useState<{
    filename: string;
    bytes: number;
    photoCount: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setVisible((prev) => !prev);
      }
    };
    const onCustomToggle = () => setVisible((prev) => !prev);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('thk:toggle-export', onCustomToggle);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('thk:toggle-export', onCustomToggle);
    };
  }, []);

  if (!visible) return null;

  const handleDownload = async () => {
    setExporting(true);
    setError(null);
    setResult(null);
    try {
      const info = await exportStandaloneHtml((msg) => setStatus(msg));
      setResult(info);
      setStatus('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to build standalone HTML file.');
      setStatus('');
    } finally {
      setExporting(false);
    }
  };

  return (
    <aside
      data-owner-export-ui="true"
      aria-label="Private HTML export tool"
      className="fixed bottom-4 right-4 z-[60] w-[calc(100%-2rem)] max-w-[340px] bg-white border border-[#EAE4DC] rounded-[20px] shadow-warm-lg p-4 animate-panel-enter"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11.5px] font-semibold text-[#4F776B]">Owner-Only Tool</p>
          <h3 className="font-serif text-[18px] font-semibold text-[#262936] leading-tight">
            Export Standalone HTML
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Hide export tool"
          className="w-8 h-8 rounded-full border border-[#EAE4DC] bg-[#FAF8F5] hover:bg-white text-[#5B6170] flex items-center justify-center cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#5B6170]">
        Downloads one self-contained <code className="text-[#262936] font-medium">.html</code> file
        with all 8 photos embedded and this export bar removed.
      </p>

      {status && (
        <p className="mt-2.5 text-[12px] font-medium text-[#4F776B] flex items-center gap-1.5">
          <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
          {status}
        </p>
      )}

      {result && (
        <div className="mt-2.5 rounded-xl bg-[#EDF3F1] px-3 py-2 text-[12px] text-[#262936] flex items-start gap-2">
          <Check className="w-4 h-4 text-[#4F776B] shrink-0 mt-0.5" />
          <span>
            Saved <strong>{result.filename}</strong> ({formatByteSize(result.bytes)} ·{' '}
            {result.photoCount} photos embedded).
          </span>
        </div>
      )}

      {error && (
        <p className="mt-2.5 rounded-xl bg-[#FDF0EC] px-3 py-2 text-[12px] text-[#C94B38]">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleDownload}
        disabled={exporting}
        className="mt-3 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#262936] hover:bg-[#3A3E50] disabled:opacity-60 text-white text-[13px] font-semibold transition-colors cursor-pointer"
      >
        {exporting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Packaging HTML…
          </>
        ) : (
          <>
            <Download className="w-4 h-4" />
            Download HTML with Photos
          </>
        )}
      </button>
    </aside>
  );
}
