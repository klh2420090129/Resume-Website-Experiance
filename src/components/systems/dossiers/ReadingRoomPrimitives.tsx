import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import gsap from 'gsap';
import { useSafeScrollReveal } from '../../../motion/useScrollChoreography';
import type {
  AttributionKind,
  DepthLevel,
  SectionDepthContent,
  SystemsCaseStudy,
} from '../../../data/systemsData';
import styles from '../../../pages/CaseStudyPage.module.css';

export interface DossierChapterDef {
  id: string;
  code: string;
  label: string;
}

export interface DossierExhibitItem {
  id: string;
  plateCode: string;
  title: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

function getBadgeClass(kind: AttributionKind): string {
  if (kind === 'solo') return styles.badgeSolo;
  if (kind === 'collaborative') return styles.badgeCollab;
  return styles.badgeMixed;
}

const DEPTH_DESCRIPTORS: Record<DepthLevel, string> = {
  understand: 'Overview of problem, role, and system outcomes.',
  explore: 'Architectural structure, workflows, and engineering decisions.',
  investigate: 'Source-level file paths, schemas, algorithms, and diagnostics.',
};

/* =========================================================
   ACCESSIBLE SYSTEMS LIGHTBOX
   ========================================================= */
const LightboxModal: React.FC<{
  exhibits: DossierExhibitItem[];
  activeIndex: number;
  onClose: () => void;
  onSelect: (index: number) => void;
}> = ({ exhibits, activeIndex, onClose, onSelect }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const priorFocusRef = useRef<HTMLElement | null>(null);

  const count = exhibits.length;
  const item = exhibits[activeIndex];

  useEffect(() => {
    priorFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      priorFocusRef.current?.focus();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (count > 1 && e.key === 'ArrowRight') {
        e.preventDefault();
        onSelect((activeIndex + 1) % count);
        return;
      }
      if (count > 1 && e.key === 'ArrowLeft') {
        e.preventDefault();
        onSelect((activeIndex - 1 + count) % count);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, count, onClose, onSelect]);

  return (
    <div
      className={styles.lightboxBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="systems-lightbox-title"
      aria-describedby="systems-lightbox-meta"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={dialogRef} className={styles.lightboxDialog}>
        <header className={styles.lightboxHeader}>
          <div id="systems-lightbox-meta" className={styles.lightboxMeta}>
            <span>{item.plateCode}</span>
            <span>
              {item.width} × {item.height}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            className={styles.lightboxBtn}
            onClick={onClose}
            aria-label="Close exhibit viewer"
          >
            Close (Esc)
          </button>
        </header>

        <div className={styles.lightboxStage}>
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            decoding="async"
            className={styles.lightboxImage}
          />
        </div>

        <footer className={styles.lightboxFooter}>
          <div className={styles.lightboxCaptionGroup}>
            <h2 id="systems-lightbox-title" className={styles.lightboxTitle}>
              {item.title}
            </h2>
            <p className={styles.lightboxCaption}>{item.caption}</p>
          </div>

          {count > 1 && (
            <div className={styles.lightboxControls}>
              <button
                type="button"
                className={styles.lightboxBtn}
                onClick={() => onSelect((activeIndex - 1 + count) % count)}
                aria-label="Previous exhibit"
              >
                ← Prev
              </button>
              <span className={styles.railMetaText} aria-live="polite">
                {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
              <button
                type="button"
                className={styles.lightboxBtn}
                onClick={() => onSelect((activeIndex + 1) % count)}
                aria-label="Next exhibit"
              >
                Next →
              </button>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
};

export const SystemsLightbox: React.FC<{
  exhibits: DossierExhibitItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}> = ({ exhibits, activeIndex, onClose, onSelect }) => {
  if (activeIndex === null || activeIndex < 0 || activeIndex >= exhibits.length) return null;
  return (
    <LightboxModal
      exhibits={exhibits}
      activeIndex={activeIndex}
      onClose={onClose}
      onSelect={onSelect}
    />
  );
};

/* =========================================================
   REUSABLE CHAPTER, PROSE, EVIDENCE & BOUNDARY BLOCKS
   ========================================================= */
export const DepthProse: React.FC<{
  entry: SectionDepthContent;
  activeDepth: DepthLevel;
  showDepthIndicator?: boolean;
}> = ({ entry, activeDepth, showDepthIndicator = true }) => {
  const copy = entry[activeDepth] ?? entry.explore;

  return (
    <div key={activeDepth} className={`${styles.proseColumn} ${styles.depthTransition}`}>
      {showDepthIndicator && (
        <span className={styles.depthTag}>DEPTH // {activeDepth.toUpperCase()}</span>
      )}
      <p className={styles.prose}>{copy}</p>
    </div>
  );
};

export const EvidencePlate: React.FC<{
  exhibit: DossierExhibitItem;
  onInspect: (exhibitId: string) => void;
  priorityHigh?: boolean;
}> = ({ exhibit, onInspect, priorityHigh = false }) => {
  return (
    <figure className={styles.wideStage}>
      <div className={styles.stageHeader}>
        <span className={styles.stageTitle}>
          {exhibit.plateCode} // {exhibit.title}
        </span>
        <button
          type="button"
          className={styles.inspectBtn}
          onClick={() => onInspect(exhibit.id)}
          aria-label={`Inspect full exhibit: ${exhibit.title}`}
        >
          Inspect Exhibit ↗
        </button>
      </div>

      <button
        type="button"
        className={styles.evidenceImgTrigger}
        onClick={() => onInspect(exhibit.id)}
        aria-label={`Open lightbox for ${exhibit.title}`}
      >
        <img
          src={exhibit.src}
          alt={exhibit.alt}
          width={exhibit.width}
          height={exhibit.height}
          loading={priorityHigh ? 'eager' : 'lazy'}
          fetchPriority={priorityHigh ? 'high' : undefined}
          className={styles.evidenceImg}
          style={{ aspectRatio: `${exhibit.width} / ${exhibit.height}` }}
        />
      </button>

      <figcaption className={styles.stageCaption}>{exhibit.caption}</figcaption>
    </figure>
  );
};

export const BoundaryNotice: React.FC<{
  title: string;
  items: string[];
}> = ({ title, items }) => {
  return (
    <aside className={styles.boundaryCallout} aria-label={title}>
      <span className={styles.boundaryCalloutTitle}>{title}</span>
      <ul className={styles.boundaryList}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  );
};

/* =========================================================
   3 / 9 DOSSIER READING SHELL
   ========================================================= */
export interface ContinuityNeighbor {
  slug: string;
  index: string;
  title: string;
}

export const DossierReadingShell: React.FC<{
  project: SystemsCaseStudy;
  classification: string;
  problemStatement: string;
  developmentContext: string;
  chapters: DossierChapterDef[];
  availableDepths: DepthLevel[];
  activeDepth: DepthLevel;
  onChangeDepth: (depth: DepthLevel) => void;
  prevDossier?: ContinuityNeighbor;
  nextDossier?: ContinuityNeighbor;
  children: React.ReactNode;
}> = ({
  project,
  classification,
  problemStatement,
  developmentContext,
  chapters,
  availableDepths,
  activeDepth,
  onChangeDepth,
  prevDossier,
  nextDossier,
  children,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const fromSystems = (location.state as { fromSystems?: boolean } | null)?.fromSystems === true;
  const dossierBodyRef = useRef<HTMLElement>(null);
  const openingRef = useRef<HTMLElement>(null);

  useSafeScrollReveal(dossierBodyRef, {
    selector: 'section[id]',
    y: 16,
    duration: 0.56,
    ease: 'power3.out',
    start: 'top 90%',
  });

  useLayoutEffect(() => {
    const opening = openingRef.current;
    if (!opening) return;

    if (navigationType === 'POP' || window.scrollY > 40) {
      gsap.set(opening.querySelectorAll('[data-dossier-open]'), { clearProps: 'opacity,transform' });
      return;
    }

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const items = opening.querySelectorAll('[data-dossier-open]');
        gsap.fromTo(
          items,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.48, stagger: 0.05, ease: 'power3.out', clearProps: 'transform' },
        );
      }, openingRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [project.slug, navigationType]);

  const [activeChapterId, setActiveChapterId] = useState<string>(chapters[0]?.id ?? '');
  const [mobileFade, setMobileFade] = useState({ left: false, right: false });
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const updateMobileFade = useCallback(() => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setMobileFade({
      left: track.scrollLeft > 8,
      right: maxScroll > 8 && track.scrollLeft < maxScroll - 8,
    });
  }, []);

  useLayoutEffect(() => {
    const link = mobileLinkRefs.current[activeChapterId];
    const track = mobileTrackRef.current;
    if (link && track && track.scrollWidth > track.clientWidth) {
      link.scrollIntoView({ inline: 'center', block: 'nearest' });
    }
    window.requestAnimationFrame(updateMobileFade);
  }, [activeChapterId, updateMobileFade]);

  useEffect(() => {
    const onResize = () => updateMobileFade();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [updateMobileFade]);

  useEffect(() => {
    if (chapters.length === 0) return;

    const updateActive = () => {
      if (window.scrollY < 48) {
        setActiveChapterId(chapters[0].id);
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 36;
      if (atBottom) {
        setActiveChapterId(chapters[chapters.length - 1].id);
        return;
      }

      const offset = 190;
      let current = chapters[0].id;
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = ch.id;
        }
      }
      setActiveChapterId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [chapters]);

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (fromSystems && window.history.length > 1) {
      e.preventDefault();
      navigate(-1);
    }
  };

  const handleChapterJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveChapterId(id);
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(window.history.state, '', `#${id}`);
  };

  const renderDepthButtons = () => (
    <>
      <div className={styles.depthGroup} role="group" aria-label="Reading technical depth">
        {availableDepths.map((lvl) => {
          const active = activeDepth === lvl;
          return (
            <button
              key={lvl}
              type="button"
              aria-pressed={active}
              onClick={() => onChangeDepth(lvl)}
              className={`${styles.depthBtn} ${active ? styles.depthBtnActive : ''}`}
            >
              {lvl}
            </button>
          );
        })}
      </div>
      <p className={styles.depthStatusText}>{DEPTH_DESCRIPTORS[activeDepth]}</p>
    </>
  );

  return (
    <>
      {/* Compact Sticky Mobile & Tablet Chapter Nav (< 1024px) */}
      <nav className={styles.mobileChapterBar} aria-label={`${project.title} chapters`}>
        <div
          className={styles.mobileTrackFrame}
          data-fade-left={mobileFade.left}
          data-fade-right={mobileFade.right}
        >
          <div ref={mobileTrackRef} className={styles.mobileTrack} onScroll={updateMobileFade}>
            {chapters.map((ch) => {
              const active = ch.id === activeChapterId;
              return (
                <a
                  key={ch.id}
                  ref={(el) => {
                    mobileLinkRefs.current[ch.id] = el;
                  }}
                  href={`#${ch.id}`}
                  aria-current={active ? 'location' : undefined}
                  onClick={(e) => handleChapterJump(e, ch.id)}
                  className={`${styles.mobileChapterLink} ${
                    active ? styles.mobileChapterLinkActive : ''
                  }`}
                >
                  {ch.code} {ch.label}
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      <div className={styles.mainShell}>
        {/* Sticky Left Dossier Rail (3 cols on Desktop) */}
        <aside className={styles.rail} aria-label="Dossier index and context">
          <Link to="/systems" onClick={handleBack} className={styles.backLink}>
            ← Back to Systems Hall
          </Link>

          <div className={styles.railSection}>
            <span className={styles.railLabel}>DOSSIER // {project.index}</span>
            <p className={styles.railTitle}>{project.title}</p>
            <p className={styles.railMetaText}>{classification}</p>
          </div>

          <div className={styles.railSection}>
            <span className={styles.railLabel}>TECHNICAL DEPTH ({availableDepths.length})</span>
            {renderDepthButtons()}
          </div>

          <nav className={styles.railSection} aria-label="Dossier sections">
            <span className={styles.railLabel}>CHAPTER INDEX</span>
            <ul className={styles.chapterNavList}>
              {chapters.map((ch) => {
                const active = ch.id === activeChapterId;
                return (
                  <li key={ch.id}>
                    <a
                      href={`#${ch.id}`}
                      aria-current={active ? 'location' : undefined}
                      onClick={(e) => handleChapterJump(e, ch.id)}
                      className={`${styles.chapterNavLink} ${
                        active ? styles.chapterNavLinkActive : ''
                      }`}
                    >
                      <span className={styles.indexCode}>{ch.code}</span>
                      <span>{ch.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.railSection}>
            <span className={styles.railLabel}>VERIFIED STACK</span>
            <p className={styles.railMetaText}>{project.stack.join(' · ')}</p>
          </div>
        </aside>

        {/* Main Reading Column (9 cols) */}
        <main ref={dossierBodyRef} className={styles.dossierBody}>
          <header ref={openingRef} className={styles.openingHeader}>
            <div className={styles.metaRow} data-dossier-open>
              <span className={styles.indexCode}>
                ENGINEERING DOSSIER // {project.index} — {classification}
              </span>
              <span className={getBadgeClass(project.attributionKind)}>
                {project.badgeLabel}
              </span>
            </div>

            <h1 className={styles.headline} data-dossier-open>{project.title}</h1>
            <p className={styles.openingLead} data-dossier-open>{project.tagline}</p>

            <div className={styles.openingContextGrid} data-dossier-open>
              <div className={styles.contextBlock}>
                <span className={styles.contextLabel}>PROBLEM &amp; SCOPE</span>
                <p className={styles.contextValue}>{problemStatement}</p>
              </div>
              <div className={styles.contextBlock}>
                <span className={styles.contextLabel}>OWNERSHIP &amp; CONTEXT</span>
                <p className={styles.contextValue}>{developmentContext}</p>
              </div>
            </div>

            {/* Compact mobile/tablet controls (< 1024px) */}
            <div className={styles.compactMobileDepthPanel}>
              <Link to="/systems" onClick={handleBack} className={styles.backLink}>
                ← Back to Systems Hall
              </Link>
              <span className={styles.railLabel}>
                READING DEPTH ({availableDepths.map((d) => d.toUpperCase()).join(' / ')})
              </span>
              {renderDepthButtons()}
            </div>
          </header>

          {children}

          <nav className={styles.continuityFooter} aria-label="Dossier continuity">
            {prevDossier ? (
              <Link
                to={`/systems/${prevDossier.slug}`}
                state={{ fromSystems }}
                className={styles.continuityLink}
              >
                <span className={styles.continuityDir}>← Previous Dossier ({prevDossier.index})</span>
                <span className={styles.continuityName}>{prevDossier.title}</span>
              </Link>
            ) : (
              <Link to="/systems" onClick={handleBack} className={styles.continuityLink}>
                <span className={styles.continuityDir}>← Exhibition Index</span>
                <span className={styles.continuityName}>Systems Architectural Hall</span>
              </Link>
            )}

            <Link to="/systems" onClick={handleBack} className={styles.continuityLink}>
              <span className={styles.continuityDir}>ENVIRONMENT // 01</span>
              <span className={styles.continuityName}>Return to Systems Hall</span>
            </Link>

            {nextDossier ? (
              <Link
                to={`/systems/${nextDossier.slug}`}
                state={{ fromSystems }}
                className={styles.continuityLink}
              >
                <span className={styles.continuityDir}>Next Dossier ({nextDossier.index}) →</span>
                <span className={styles.continuityName}>{nextDossier.title}</span>
              </Link>
            ) : (
              <Link to="/resume" className={styles.continuityLink}>
                <span className={styles.continuityDir}>Continue →</span>
                <span className={styles.continuityName}>Resume Document Shell</span>
              </Link>
            )}
          </nav>
        </main>
      </div>
    </>
  );
};
