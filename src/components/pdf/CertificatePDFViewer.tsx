import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Loader2,
  Maximize2,
  Minimize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { useMotionPreference } from '../../context/MotionContext';

// Served locally from public/ using the exact pdfjs-dist version bundled with react-pdf.
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

export interface CertificateModalItem {
  title: string;
  subtitle?: string;
  pdfUrl: string;
  previewWebp?: string;
  redactedNote?: string;
}

interface CertificatePDFViewerProps {
  item: CertificateModalItem | null;
  onClose: () => void;
}

export function CertificatePDFViewer({ item, onClose }: CertificatePDFViewerProps) {
  const { enabled } = useMotionPreference();
  const [numPages, setNumPages] = useState<number>(1);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(1);
  const [fitWidth, setFitWidth] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [containerWidth, setContainerWidth] = useState<number>(820);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [downloaded, setDownloaded] = useState<boolean>(false);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const numPagesRef = useRef<number>(1);
  numPagesRef.current = numPages;

  useEffect(() => {
    if (!item) return;
    setPageNumber(1);
    setNumPages(1);
    setScale(1);
    setFitWidth(true);
    setLoadError(false);
    setDownloaded(false);

    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const updateWidth = () => {
      if (stageRef.current) {
        setContainerWidth(Math.max(260, stageRef.current.clientWidth - 32));
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        setPageNumber((p) => Math.min(numPagesRef.current, p + 1));
      } else if (e.key === 'ArrowLeft') {
        setPageNumber((p) => Math.max(1, p - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('resize', updateWidth);
      window.removeEventListener('keydown', onKeyDown);
      prevFocusRef.current?.focus?.();
    };
  }, [item, onClose]);

  const toggleFullscreen = async () => {
    if (!dialogRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await dialogRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen(false);
    }
  };

  const handleZoomOut = () => {
    setFitWidth(false);
    setScale((s) => Math.max(0.6, Number((s - 0.2).toFixed(2))));
  };

  const handleZoomIn = () => {
    setFitWidth(false);
    setScale((s) => Math.min(2.2, Number((s + 0.2).toFixed(2))));
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate viewer: ${item.title}`}
          initial={enabled ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          exit={enabled ? { opacity: 0 } : undefined}
          transition={{ duration: enabled ? 0.26 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/88 p-3 backdrop-blur-md sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={dialogRef}
            initial={enabled ? { opacity: 0, y: 28, scale: 0.93 } : false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={enabled ? { opacity: 0, y: 18, scale: 0.95 } : undefined}
            transition={{ duration: enabled ? 0.34 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[#0b0b0b] shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3.5 sm:px-6">
              <div className="min-w-0">
                <h2 className="font-display truncate text-xl text-[var(--ink)] sm:text-2xl">
                  {item.title}
                </h2>
                {item.subtitle && (
                  <p className="font-mono-label truncate text-[9px] text-[var(--muted)]">
                    {item.subtitle}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={item.pdfUrl}
                  download
                  onClick={() => {
                    setDownloaded(true);
                    window.setTimeout(() => setDownloaded(false), 2200);
                  }}
                  aria-label="Download sanitized PDF"
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-[11.5px] transition-all duration-200 active:scale-[0.95] ${
                    downloaded
                      ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]'
                      : 'border-[var(--line-strong)] text-[var(--ink-soft)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
                >
                  {downloaded ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Saved</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Download</span>
                    </>
                  )}
                </a>
                <a
                  href={item.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open sanitized PDF in new tab"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line-strong)] text-[var(--ink-soft)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[#141414] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* PDF Stage */}
            <div
              ref={stageRef}
              className="relative flex flex-1 items-start justify-center overflow-auto bg-[#050505] p-4"
            >
              {loadError ? (
                <div className="my-auto max-w-md space-y-4 border border-[var(--line-strong)] bg-[var(--surface)] p-6 text-center">
                  <p className="font-display text-2xl text-[var(--ink)]">
                    Unable to render PDF preview
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--muted)]">
                    Your browser could not render this document inline. You can open or download the
                    sanitized public PDF directly below.
                  </p>
                  {item.previewWebp && (
                    <img
                      src={item.previewWebp}
                      alt={`${item.title} preview`}
                      className="mx-auto max-h-64 w-auto border border-[var(--line)] object-contain"
                    />
                  )}
                  <a href={item.pdfUrl} target="_blank" rel="noreferrer" className="pill-link">
                    Open sanitized PDF ↗
                  </a>
                </div>
              ) : (
                <Document
                  file={item.pdfUrl}
                  onLoadSuccess={({ numPages: count }) => {
                    setNumPages(count);
                    setLoadError(false);
                  }}
                  onLoadError={() => setLoadError(true)}
                  loading={
                    <div className="my-20 flex flex-col items-center gap-3 text-[var(--muted)]">
                      <Loader2
                        className="h-6 w-6 animate-spin text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span className="font-mono-label text-[10px]">Loading sanitized PDF…</span>
                    </div>
                  }
                  className="flex flex-col items-center"
                >
                  <Page
                    pageNumber={pageNumber}
                    width={fitWidth ? Math.min(containerWidth, 920) : undefined}
                    scale={fitWidth ? undefined : scale}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                    className="overflow-hidden border border-[var(--line)] shadow-xl"
                  />
                </Document>
              )}
            </div>

            {/* Bottom Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] bg-[#0d0d0d] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                  disabled={pageNumber <= 1}
                  aria-label="Previous page"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--line)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="font-mono-label min-w-[78px] text-center text-[10px] text-[var(--ink-soft)]">
                  Page {pageNumber} / {numPages}
                </span>
                <button
                  type="button"
                  onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
                  disabled={pageNumber >= numPages}
                  aria-label="Next page"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--line)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {item.redactedNote && (
                <span className="font-mono-label hidden text-[9px] text-[var(--muted)] md:inline">
                  {item.redactedNote}
                </span>
              )}

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  aria-label="Zoom out"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--line)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                >
                  <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFitWidth(true);
                    setScale(1);
                  }}
                  aria-pressed={fitWidth}
                  className={`font-mono-label h-8 rounded border px-2.5 text-[9.5px] transition-colors ${
                    fitWidth
                      ? 'border-[var(--accent)] text-[var(--accent)]'
                      : 'border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  Fit
                </button>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  aria-label="Zoom in"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--line)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  className="ml-1 hidden h-8 w-8 items-center justify-center rounded border border-[var(--line)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] sm:inline-flex"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
