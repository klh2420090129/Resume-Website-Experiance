import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useNavigationType } from 'react-router-dom';
import gsap from 'gsap';
import { PersistentNav } from '../components/navigation/PersistentNav';
import { SystemsIntro } from '../components/systems/SystemsIntro';
import { AssemblingHallScroll } from '../components/systems/AssemblingHallScroll';
import { FeaturedExhibition } from '../components/systems/FeaturedExhibition';
import { TechnicalSpotlight } from '../components/systems/TechnicalSpotlight';
import { SystemsFoundationSections } from '../components/systems/SystemsFoundationSections';
import { useSafeScrollReveal } from '../motion/useScrollChoreography';
import { useRouteTransition } from '../motion/routeTransitionContext';
import styles from './SystemsPage.module.css';

interface ChapterDef {
  id: string;
  index: string;
  label: string;
}

export const SystemsPage: React.FC = () => {
  const introRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const navigationType = useNavigationType();
  const { suppressArrival } = useRouteTransition();

  useSafeScrollReveal(mainRef, {
    selector: '#flagship, #exhibitions article, #compilers article, #capabilities, #archive, #reading-rooms, #closing-bridge',
    y: 20,
    duration: 0.62,
    ease: 'power3.out',
    start: 'top 90%',
  });

  const chapters = useMemo<ChapterDef[]>(
    () => [
      { id: 'overview', index: '01', label: 'Overview' },
      { id: 'flagship', index: '02', label: 'Flagship' },
      { id: 'exhibitions', index: '03', label: 'Exhibitions' },
      { id: 'compilers', index: '04', label: 'Compilers' },
      { id: 'capabilities', index: '05', label: 'Capabilities' },
      { id: 'archive', index: '06', label: 'Archive' },
    ],
    [],
  );

  const [activeId, setActiveId] = useState<string>('overview');
  const [indicator, setIndicator] = useState({ x: 0, scaleX: 0.4, ready: false });
  const [trackFade, setTrackFade] = useState({ left: false, right: false });
  const trackRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const updateTrackFade = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setTrackFade({
      left: track.scrollLeft > 8,
      right: maxScroll > 8 && track.scrollLeft < maxScroll - 8,
    });
  }, []);

  const syncIndicator = useCallback(
    (targetId: string) => {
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
      window.requestAnimationFrame(updateTrackFade);
    },
    [updateTrackFade],
  );

  useLayoutEffect(() => {
    syncIndicator(activeId);
    const onResize = () => {
      syncIndicator(activeId);
      updateTrackFade();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeId, syncIndicator, updateTrackFade]);

  useEffect(() => {
    const updateActiveChapter = () => {
      if (window.scrollY < 40) {
        setActiveId(chapters[0].id);
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 36;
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

  useLayoutEffect(() => {
    const el = introRef.current;
    if (!el) return;

    if (suppressArrival) {
      return;
    }

    if (navigationType === 'POP' || window.scrollY > 40) {
      gsap.set(el.querySelectorAll('[data-sys-intro]'), { clearProps: 'opacity,transform' });
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const eyebrow = el.querySelector('[data-sys-intro="eyebrow"]');
        const lines = el.querySelectorAll('[data-sys-intro="line"]');
        const supporting = el.querySelector('[data-sys-intro="supporting"]');
        const ledger = el.querySelector('[data-sys-intro="ledger"]');
        const ledgerItems = el.querySelectorAll('[data-sys-intro="ledger-item"]');

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        if (eyebrow) {
          tl.fromTo(eyebrow, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.42 }, 0.04);
        }
        if (lines.length > 0) {
          tl.fromTo(
            lines,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.58, stagger: 0.09 },
            0.12,
          );
        }
        if (supporting) {
          tl.fromTo(
            supporting,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
            0.34,
          );
        }
        if (ledger) {
          tl.fromTo(
            ledger,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.52 },
            0.2,
          );
        }
        if (ledgerItems.length > 0) {
          tl.fromTo(
            ledgerItems,
            { opacity: 0, x: -8 },
            { opacity: 1, x: 0, duration: 0.36, stagger: 0.05 },
            0.32,
          );
        }
      }, introRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [navigationType, suppressArrival]);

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
        <div className={styles.envWallPlate} />
        <div className={styles.envDraftingLayer} />
        <div className={styles.envGrain} />
        <div className={styles.envAtmosphere} />
      </div>
      <PersistentNav />

      <nav className={styles.sectionNav} data-sg-unit="sys-subnav" aria-label="Systems hall sections">
        <div
          className={styles.sectionNavFrame}
          data-fade-left={trackFade.left}
          data-fade-right={trackFade.right}
        >
          <div
            ref={trackRef}
            className={styles.sectionNavTrack}
            onScroll={updateTrackFade}
          >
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
        </div>
      </nav>

      <main ref={mainRef} className={styles.main}>
        <div ref={introRef}>
          <SystemsIntro />
        </div>
        <AssemblingHallScroll />
        <FeaturedExhibition />
        <TechnicalSpotlight />
        <SystemsFoundationSections />
      </main>
    </div>
  );
};
