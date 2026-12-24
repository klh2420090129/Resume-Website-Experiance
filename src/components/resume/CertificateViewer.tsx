import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { VerifiedCredential } from '../../data/credentialsData';
import { isReducedMotion, MOTION_DURATION, MOTION_EASE } from '../../motion/motionConfig';
import styles from './CertificateViewer.module.css';

type ZoomSetting = 'fit' | 100 | 125 | 150 | 200;
type ViewerMode = 'sheet' | 'native';

const ZOOM_STEPS: ZoomSetting[] = ['fit', 100, 125, 150, 200];

interface CertificateViewerProps {
  credential: VerifiedCredential | null;
  credentials: VerifiedCredential[];
  onClose: () => void;
  onSelectCredential: (credential: VerifiedCredential) => void;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

/**
 * Integrated archival credential document viewer.
 * - Uses native <dialog> via showModal() for top-layer semantics, focus containment,
 *   automatic focus return to invoker, and Esc / platform dismiss support.
 * - Zero route transitions, zero RouteTransitionProvider interference.
 * - Reuses existing motionConfig tokens (GSAP archival settle; instant in reduced-motion).
 */
export const CertificateViewer: React.FC<CertificateViewerProps> = ({
  credential,
  credentials,
  onClose,
  onSelectCredential,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const closingRef = useRef<boolean>(false);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const [activePage, setActivePage] = useState(1);
  const [zoom, setZoom] = useState<ZoomSetting>('fit');
  const [viewMode, setViewMode] = useState<ViewerMode>('sheet');
  const [loadError, setLoadError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCssFullscreen, setIsCssFullscreen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [trackedCredentialId, setTrackedCredentialId] = useState<string | null>(
    credential?.id ?? null,
  );

  // Reset viewer controls synchronously during render when the selected credential changes.
  const nextCredentialId = credential?.id ?? null;
  if (trackedCredentialId !== nextCredentialId) {
    setTrackedCredentialId(nextCredentialId);
    setActivePage(1);
    setZoom('fit');
    setViewMode('sheet');
    setLoadError(false);
    setRetryKey(0);
    setCopiedId(null);
  }

  const credentialIndex = credential
    ? credentials.findIndex((item) => item.id === credential.id)
    : -1;
  const prevCredential =
    credentialIndex > 0 ? credentials[credentialIndex - 1] : null;
  const nextCredential =
    credentialIndex >= 0 && credentialIndex < credentials.length - 1
      ? credentials[credentialIndex + 1]
      : null;

  // Reset stage scroll offset when switching credentials.
  useEffect(() => {
    if (stageRef.current) {
      stageRef.current.scrollTo({ top: 0, left: 0 });
    }
  }, [credential?.id]);

  // Apply lowercase closedby attribute safely (progressive enhancement for light-dismiss).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.setAttribute('closedby', 'any');
  }, []);

  // Fallback light-dismiss for browsers without native dialog closedBy support (e.g. Safari).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.requestClose();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const exitAnyFullscreen = useCallback(async () => {
    setIsCssFullscreen(false);
    if (document.fullscreenElement === dialogRef.current) {
      try {
        await document.exitFullscreen();
      } catch {
        // Ignore fullscreen exit rejection.
      }
    }
  }, []);

  const finalizeClose = useCallback(() => {
    const dialog = dialogRef.current;
    tweenRef.current?.kill();
    tweenRef.current = null;
    closingRef.current = false;
    setIsCssFullscreen(false);
    if (frameRef.current) {
      gsap.set(frameRef.current, { clearProps: 'transform,opacity' });
    }
    if (dialog && dialog.open) {
      dialog.close();
    }
    onClose();
  }, [onClose]);

  const requestAnimatedClose = useCallback(() => {
    const dialog = dialogRef.current;
    const frame = frameRef.current;
    if (!dialog || !dialog.open) {
      onClose();
      return;
    }

    if (document.fullscreenElement === dialog) {
      void exitAnyFullscreen();
      return;
    }

    if (closingRef.current || isReducedMotion() || !frame) {
      finalizeClose();
      return;
    }

    closingRef.current = true;
    tweenRef.current?.kill();
    tweenRef.current = gsap.to(frame, {
      opacity: 0,
      y: 10,
      scale: 0.99,
      duration: MOTION_DURATION.micro + 0.04,
      ease: 'power2.in',
      onComplete: finalizeClose,
    });
  }, [exitAnyFullscreen, finalizeClose, onClose]);

  // Open / close native modal synced to React credential state.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const frame = frameRef.current;
    if (!dialog) return;

    if (credential) {
      closingRef.current = false;
      tweenRef.current?.kill();
      tweenRef.current = null;

      if (!dialog.open) {
        dialog.showModal();
        closeBtnRef.current?.focus({ preventScroll: true });
      }

      if (frame) {
        if (isReducedMotion()) {
          gsap.set(frame, { clearProps: 'transform,opacity' });
        } else {
          gsap.set(frame, { opacity: 0, y: 14, scale: 0.986 });
          tweenRef.current = gsap.fromTo(
            frame,
            { opacity: 0, y: 14, scale: 0.986 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: MOTION_DURATION.ui + 0.08,
              ease: MOTION_EASE.document,
              clearProps: 'transform,opacity',
            },
          );
        }
      }
      return;
    }

    if (dialog.open) {
      tweenRef.current?.kill();
      tweenRef.current = null;
      setIsCssFullscreen(false);
      dialog.close();
    }
  }, [credential]);

  // Cleanup any running tween on unmount.
  useEffect(() => {
    return () => {
      tweenRef.current?.kill();
      tweenRef.current = null;
    };
  }, []);

  // Track native fullscreen changes cleanly.
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(document.fullscreenElement === dialogRef.current);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (document.fullscreenElement === dialog) {
      try {
        await document.exitFullscreen();
      } catch {
        setIsCssFullscreen(false);
      }
      return;
    }

    if (isCssFullscreen) {
      setIsCssFullscreen(false);
      return;
    }

    if (typeof dialog.requestFullscreen === 'function') {
      try {
        await dialog.requestFullscreen();
        return;
      } catch {
        // Fall through to CSS full-viewport mode.
      }
    }
    setIsCssFullscreen(true);
  }, [isCssFullscreen]);

  const zoomIndex = ZOOM_STEPS.indexOf(zoom);
  const canZoomOut = zoomIndex > 0;
  const canZoomIn = zoomIndex >= 0 && zoomIndex < ZOOM_STEPS.length - 1;

  const stepZoom = useCallback(
    (delta: 1 | -1) => {
      setZoom((prev) => {
        const idx = ZOOM_STEPS.indexOf(prev);
        const nextIdx = Math.max(0, Math.min(ZOOM_STEPS.length - 1, idx + delta));
        return ZOOM_STEPS[nextIdx];
      });
    },
    [],
  );

  const pageCount = credential?.pageCount ?? 1;
  const currentPageObj = credential
    ? credential.pages.find((p) => p.pageNumber === activePage) ?? credential.pages[0]
    : null;

  const goToPage = useCallback(
    (next: number) => {
      if (!credential) return;
      const clamped = Math.max(1, Math.min(credential.pageCount, next));
      setActivePage(clamped);
      setLoadError(false);
      if (stageRef.current) {
        stageRef.current.scrollTo({ top: 0, left: 0 });
      }
    },
    [credential],
  );

  // Scoped keyboard shortcuts while viewer dialog is open.
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
    ) {
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === 'ArrowLeft' && pageCount > 1 && viewMode === 'sheet') {
      e.preventDefault();
      goToPage(activePage - 1);
    } else if (e.key === 'ArrowRight' && pageCount > 1 && viewMode === 'sheet') {
      e.preventDefault();
      goToPage(activePage + 1);
    } else if ((e.key === '+' || e.key === '=') && viewMode === 'sheet') {
      e.preventDefault();
      stepZoom(1);
    } else if (e.key === '-' && viewMode === 'sheet') {
      e.preventDefault();
      stepZoom(-1);
    } else if (e.key === '0' && viewMode === 'sheet') {
      e.preventDefault();
      setZoom('fit');
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      void toggleFullscreen();
    }
  };

  const handleCopyId = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(value);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === value ? null : prev));
      }, 1800);
    } catch {
      // Clipboard blocked in restricted context; text remains directly selectable.
    }
  };

  const fullModeActive = isFullscreen || isCssFullscreen;
  const imageStyle: React.CSSProperties | undefined =
    zoom === 'fit'
      ? undefined
      : {
          width: `${zoom}%`,
          maxWidth: 'none',
          height: 'auto',
        };

  return (
    <dialog
      ref={dialogRef}
      id="certificate-viewer-dialog"
      aria-labelledby="cert-viewer-title"
      className={`${styles.dialog} ${isCssFullscreen ? styles.cssFullscreen : ''}`}
      onKeyDown={handleKeyDown}
      onCancel={(e) => {
        // Intercept once to run subtle archival close tween (or exit fullscreen first).
        if (document.fullscreenElement === dialogRef.current) {
          e.preventDefault();
          void exitAnyFullscreen();
          return;
        }
        if (isCssFullscreen) {
          e.preventDefault();
          setIsCssFullscreen(false);
          return;
        }
        if (!closingRef.current && !isReducedMotion()) {
          e.preventDefault();
          requestAnimatedClose();
        }
      }}
      onClose={() => {
        const dialog = dialogRef.current;
        if (dialog) dialog.returnValue = '';
        tweenRef.current?.kill();
        tweenRef.current = null;
        closingRef.current = false;
        setIsCssFullscreen(false);
        onClose();
      }}
    >
      {credential && (
        <div ref={frameRef} className={styles.frame} data-cert-viewer-frame="true">
          {/* Header Registration Bar */}
          <header className={styles.header}>
            <div className={styles.headerMeta}>
              <span className={styles.regTag}>
                CREDENTIAL // {credential.index} — {credential.category.toUpperCase()}
              </span>
              <h1 id="cert-viewer-title" className={styles.title}>
                {credential.title}
              </h1>
              <p className={styles.issuerLine}>
                <span>{credential.issuer}</span>
                {credential.platform ? (
                  <>
                    <span className={styles.sep} aria-hidden="true">
                      ·
                    </span>
                    <span>via {credential.platform}</span>
                  </>
                ) : null}
                <span className={styles.sep} aria-hidden="true">
                  ·
                </span>
                <span
                  className={
                    credential.statusTone === 'active'
                      ? styles.statusActive
                      : styles.statusNeutral
                  }
                >
                  {credential.status}
                </span>
              </p>
            </div>

            <div className={styles.headerActions}>
              <button
                type="button"
                className={styles.ctrlBtn}
                onClick={() => void toggleFullscreen()}
                aria-pressed={fullModeActive}
                title="Toggle fullscreen (F)"
              >
                {fullModeActive ? 'Exit Fullscreen' : 'Fullscreen'}
              </button>
              <a
                href={credential.originalFileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctrlBtn}
              >
                Open Original ↗
              </a>
              <a
                href={credential.originalFileUrl}
                download={credential.originalFileName}
                className={styles.ctrlBtn}
              >
                Download
              </a>
              <button
                ref={closeBtnRef}
                type="button"
                className={styles.closeBtn}
                onClick={requestAnimatedClose}
                aria-label="Close certificate viewer"
              >
                Close ×
              </button>
            </div>
          </header>

          {/* Main Body: Document Stage + Metadata Rail */}
          <div className={styles.body}>
            <section className={styles.documentPane} aria-label="Original certificate document">
              {/* Document Toolbar */}
              <div className={styles.toolbar}>
                <div className={styles.toolbarGroup} role="group" aria-label="Page navigation">
                  <button
                    type="button"
                    className={styles.toolBtn}
                    disabled={activePage <= 1 || viewMode !== 'sheet'}
                    onClick={() => goToPage(activePage - 1)}
                    aria-label="Previous page"
                  >
                    ← Prev
                  </button>
                  <span className={styles.toolReadout} aria-live="polite">
                    Page {activePage} / {pageCount}
                  </span>
                  <button
                    type="button"
                    className={styles.toolBtn}
                    disabled={activePage >= pageCount || viewMode !== 'sheet'}
                    onClick={() => goToPage(activePage + 1)}
                    aria-label="Next page"
                  >
                    Next →
                  </button>
                </div>

                {viewMode === 'sheet' && (
                  <div className={styles.toolbarGroup} role="group" aria-label="Zoom controls">
                    <button
                      type="button"
                      className={styles.toolBtn}
                      disabled={!canZoomOut}
                      onClick={() => stepZoom(-1)}
                      aria-label="Zoom out"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      className={styles.toolReadoutBtn}
                      onClick={() => setZoom('fit')}
                      title="Reset zoom to fit (0)"
                      aria-label={`Current zoom ${zoom === 'fit' ? 'Fit' : `${zoom}%`}. Click to reset to Fit.`}
                    >
                      {zoom === 'fit' ? 'Fit' : `${zoom}%`}
                    </button>
                    <button
                      type="button"
                      className={styles.toolBtn}
                      disabled={!canZoomIn}
                      onClick={() => stepZoom(1)}
                      aria-label="Zoom in"
                    >
                      +
                    </button>
                  </div>
                )}

                {credential.format === 'pdf' && (
                  <div
                    className={`${styles.toolbarGroup} ${styles.modeSwitch}`}
                    role="group"
                    aria-label="Viewer mode"
                  >
                    <button
                      type="button"
                      className={`${styles.toolBtn} ${viewMode === 'sheet' ? styles.toolBtnActive : ''}`}
                      aria-pressed={viewMode === 'sheet'}
                      onClick={() => setViewMode('sheet')}
                    >
                      Sheet View
                    </button>
                    <button
                      type="button"
                      className={`${styles.toolBtn} ${viewMode === 'native' ? styles.toolBtnActive : ''}`}
                      aria-pressed={viewMode === 'native'}
                      onClick={() => setViewMode('native')}
                    >
                      Native PDF
                    </button>
                  </div>
                )}
              </div>

              {/* Document Stage */}
              <div
                ref={stageRef}
                className={`${styles.stage} ${zoom !== 'fit' && viewMode === 'sheet' ? styles.stageZoomed : ''}`}
              >
                {viewMode === 'native' && credential.format === 'pdf' ? (
                  <iframe
                    key={`${credential.id}-native-${activePage}`}
                    className={styles.nativeFrame}
                    src={`${credential.originalFileUrl}#page=${activePage}&toolbar=1`}
                    title={`${credential.title} original PDF`}
                  />
                ) : loadError || !currentPageObj ? (
                  <div className={styles.errorState} role="alert">
                    <p className={styles.errorTitle}>Document preview unavailable</p>
                    <p className={styles.errorBody}>
                      The rendered sheet could not be loaded right now. You can retry loading or
                      open the original PDF directly.
                    </p>
                    <div className={styles.errorActions}>
                      <button
                        type="button"
                        className={styles.ctrlBtn}
                        onClick={() => {
                          setLoadError(false);
                          setRetryKey((k) => k + 1);
                        }}
                      >
                        Retry Preview
                      </button>
                      <a
                        href={credential.originalFileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.primaryAction}
                      >
                        Open Original PDF ↗
                      </a>
                    </div>
                  </div>
                ) : (
                  <figure className={styles.sheetFigure}>
                    <img
                      key={`${currentPageObj.src}-${retryKey}`}
                      src={currentPageObj.src}
                      alt={currentPageObj.alt}
                      width={currentPageObj.width}
                      height={currentPageObj.height}
                      style={imageStyle}
                      className={`${styles.sheetImg} ${zoom === 'fit' ? styles.sheetImgFit : ''}`}
                      onError={() => setLoadError(true)}
                    />
                    {currentPageObj.note && (
                      <figcaption className={styles.pageCaption}>
                        Page {currentPageObj.pageNumber} of {pageCount} — {currentPageObj.note}
                      </figcaption>
                    )}
                  </figure>
                )}
              </div>
            </section>

            {/* Archival Metadata Rail */}
            <aside className={styles.metaRail} aria-label="Credential metadata">
              <div className={styles.metaBlock}>
                <h2 className={styles.metaHeading}>Record Details</h2>
                <dl className={styles.metaList}>
                  <div className={styles.metaRow}>
                    <dt>Category</dt>
                    <dd>{credential.category}</dd>
                  </div>
                  <div className={styles.metaRow}>
                    <dt>Issued / Earned</dt>
                    <dd>{credential.issueDate}</dd>
                  </div>
                  <div className={styles.metaRow}>
                    <dt>Expiration</dt>
                    <dd>{credential.expiresDate ?? 'None printed on certificate'}</dd>
                  </div>
                  <div className={styles.metaRow}>
                    <dt>Source File</dt>
                    <dd>
                      PDF · {credential.pageCount}{' '}
                      {credential.pageCount === 1 ? 'page' : 'pages'} ·{' '}
                      {formatFileSize(credential.originalSizeBytes)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className={styles.metaBlock}>
                <h2 className={styles.metaHeading}>Verification &amp; IDs</h2>
                {credential.credentialIds.map((field) => (
                  <div key={field.label} className={styles.idCard}>
                    <span className={styles.idLabel}>{field.label}</span>
                    <div className={styles.idValueRow}>
                      <code className={styles.idValue}>{field.value}</code>
                      <button
                        type="button"
                        className={styles.copyBtn}
                        onClick={() => void handleCopyId(field.value)}
                      >
                        {copiedId === field.value ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                ))}
                <a
                  href={credential.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.verifyLink}
                >
                  {credential.verificationLabel} ↗
                </a>
                {credential.verificationNote && (
                  <p className={styles.metaNote}>{credential.verificationNote}</p>
                )}
              </div>

              <div className={styles.metaBlock}>
                <h2 className={styles.metaHeading}>Scope</h2>
                <p className={styles.metaBody}>{credential.description}</p>
                {credential.modules && credential.modules.length > 0 && (
                  <>
                    <h3 className={styles.subMetaHeading}>Included Courses (5)</h3>
                    <ul className={styles.moduleList}>
                      {credential.modules.map((mod) => (
                        <li key={mod}>{mod}</li>
                      ))}
                    </ul>
                  </>
                )}
                {credential.instructors && credential.instructors.length > 0 && (
                  <p className={styles.metaNote}>
                    Instructors: {credential.instructors.join(', ')}.
                  </p>
                )}
              </div>

              {credential.disclosureNote && (
                <div className={styles.metaBlock}>
                  <h2 className={styles.metaHeading}>Archival Note</h2>
                  <p className={styles.metaNote}>{credential.disclosureNote}</p>
                </div>
              )}

              <p className={styles.shortcutHint}>
                Shortcuts: Esc close · ← / → page · + / − / 0 zoom · F fullscreen
              </p>
            </aside>
          </div>

          {/* Footer Credential Traversal */}
          <footer className={styles.footer}>
            {prevCredential ? (
              <button
                type="button"
                className={styles.navBtn}
                onClick={() => onSelectCredential(prevCredential)}
              >
                ← {prevCredential.index} {prevCredential.title}
              </button>
            ) : (
              <span className={styles.navPlaceholder} aria-hidden="true">
                Start of Archive
              </span>
            )}

            <span className={styles.footerCount}>
              {credentialIndex + 1} / {credentials.length}
            </span>

            {nextCredential ? (
              <button
                type="button"
                className={styles.navBtn}
                onClick={() => onSelectCredential(nextCredential)}
              >
                {nextCredential.index} {nextCredential.title} →
              </button>
            ) : (
              <span className={styles.navPlaceholder} aria-hidden="true">
                End of Archive
              </span>
            )}
          </footer>
        </div>
      )}
    </dialog>
  );
};
