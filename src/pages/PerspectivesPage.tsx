import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { PersistentNav } from '../components/navigation/PersistentNav';
import { Horizon } from '../components/perspectives/Horizon';
import { Reflections } from '../components/perspectives/Reflections';
import { VisualExhibition } from '../components/perspectives/VisualExhibition';
import { FieldNotes } from '../components/perspectives/FieldNotes';
import { BeyondFrame } from '../components/perspectives/BeyondFrame';
import { FIELD_NOTES, REFLECTIONS } from '../data/perspectivesData';
import styles from './PerspectivesPage.module.css';

interface ChapterDef {
  id: string;
  index: string;
  label: string;
}

export const PerspectivesPage: React.FC = () => {
  const hasReflections = REFLECTIONS.length > 0;
  const hasFieldNotes = FIELD_NOTES.length > 0;

  const chapters = useMemo<ChapterDef[]>(() => {
    const raw: Array<{ id: string; label: string }> = [{ id: 'horizon', label: 'Horizon' }];
    if (hasReflections) raw.push({ id: 'reflections', label: 'Reflections' });
    raw.push({ id: 'exhibition', label: 'Exhibition' });
    if (hasFieldNotes) raw.push({ id: 'field-notes', label: 'Field Notes' });
    raw.push({ id: 'beyond', label: 'Beyond' });

    return raw.map((item, idx) => ({
      ...item,
      index: String(idx + 1).padStart(2, '0'),
    }));
  }, [hasReflections, hasFieldNotes]);

  const indexById = useMemo(() => {
    const map: Record<string, string> = {};
    for (const ch of chapters) map[ch.id] = ch.index;
    return map;
  }, [chapters]);

  const [activeId, setActiveId] = useState<string>('horizon');
  const [indicator, setIndicator] = useState({ x: 0, scaleX: 0.4, ready: false });
  const trackRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const syncIndicator = useCallback((targetId: string) => {
    const link = linkRefs.current[targetId];
    const track = trackRef.current;
    if (!link) return;
    if (track && track.scrollWidth > track.clientWidth) {
      link.scrollIntoView({ inline: 'center', block: 'nearest' });
    }
    setIndicator({
      x: link.offsetLeft,
      scaleX: link.offsetWidth / 100,
      ready: true,
    });
  }, []);

  useLayoutEffect(() => {
    syncIndicator(activeId);
    const onResize = () => syncIndicator(activeId);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeId, syncIndicator]);

  useEffect(() => {
    const updateActiveChapter = () => {
      if (window.scrollY < 40) {
        setActiveId(chapters[0].id);
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveId(chapters[chapters.length - 1].id);
        return;
      }

      const activationOffset = 180;
      let current = chapters[0].id;
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (el && el.getBoundingClientRect().top <= activationOffset) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };

    updateActiveChapter();
    window.addEventListener('scroll', updateActiveChapter, { passive: true });
    window.addEventListener('resize', updateActiveChapter);
    return () => {
      window.removeEventListener('scroll', updateActiveChapter);
      window.removeEventListener('resize', updateActiveChapter);
    };
  }, [chapters]);

  const handleChapterClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveId(id);
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(window.history.state, '', `#${id}`);
  };

  return (
    <div className={styles.page}>
      <div className={styles.envBackdrop} aria-hidden="true">
        <div className={styles.envGalleryWall} />
        <div className={styles.envGrain} />
      </div>
      <PersistentNav />

      <nav className={styles.sectionNav} aria-label="Perspectives chapters">
        <div ref={trackRef} className={styles.sectionNavTrack}>
          {chapters.map((ch) => {
            const isActive = ch.id === activeId;
            return (
              <a
                key={ch.id}
                ref={(el) => {
                  linkRefs.current[ch.id] = el;
                }}
                href={`#${ch.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleChapterClick(e, ch.id)}
                className={`${styles.sectionNavLink} ${
                  isActive ? styles.sectionNavLinkActive : ''
                }`}
              >
                {ch.index} {ch.label}
              </a>
            );
          })}
          <span
            aria-hidden="true"
            className={styles.sectionNavIndicator}
            style={{
              opacity: indicator.ready ? 1 : 0,
              transform: `translate3d(${indicator.x}px, 0, 0) scaleX(${indicator.scaleX})`,
            }}
          />
        </div>
      </nav>

      <main className={styles.main}>
        <Horizon chapterIndex={indexById.horizon} />
        <div className={styles.mainInner}>
          {hasReflections && (
            <div className={styles.chapterStage}>
              <div className={styles.muralTrack} aria-hidden="true">
                <div className={styles.muralReflectionsSticky} />
              </div>
              <div className={styles.chapterForeground}>
                <Reflections chapterIndex={indexById.reflections} />
              </div>
            </div>
          )}
          <div className={styles.chapterStage}>
            <div className={styles.muralExhibition} aria-hidden="true" />
            <div className={styles.chapterForeground}>
              <VisualExhibition chapterIndex={indexById.exhibition} />
            </div>
          </div>
          <div className={styles.chapterStage}>
            <div className={styles.muralTrack} aria-hidden="true">
              <div className={styles.muralStillnessSticky} />
            </div>
            <div className={styles.chapterForeground}>
              <div className={styles.closingChaptersStack}>
                {hasFieldNotes && <FieldNotes chapterIndex={indexById['field-notes']} />}
                <BeyondFrame chapterIndex={indexById.beyond} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
