import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  getRouteMeta,
  getTransitionSpec,
  isReducedMotion,
  type TransitionSignature,
} from './motionConfig';
import { RouteTransitionContext } from './routeTransitionContext';
import { stripBasePath } from '../utils/assetUrl';
import {
  computeStoneGateGeometry,
  measureLiveStoneGateOptions,
} from './stoneGateGeometry';
import {
  buildStoneGateTimeline,
  prepareStoneGateFrame,
  resetStoneGateOverlay,
} from './stoneGateTimeline';
import { StoneGateOverlay } from './StoneGateTransition';
import {
  buildWorldCrossTimeline,
  captureWorldCrossSnapshot,
  prepareWorldCrossFrame,
  resetWorldCrossOverlay,
  type WorldCrossSnapshot,
} from './worldCrossTimeline';
import { WorldCrossOverlay } from './WorldCrossTransition';
import {
  buildArchivalSheetTimeline,
  prepareArchivalSheetFrame,
  resetArchivalSheetOverlay,
} from './archivalSheetTimeline';
import { ArchivalSheetOverlay } from './ArchivalSheetTransition';
import styles from './RouteTransition.module.css';

gsap.registerPlugin(ScrollTrigger);

interface RouteTransitionProviderProps {
  children: React.ReactNode;
}

const SPATIAL_SUPPRESS_SIGNATURES = new Set<TransitionSignature>([
  'stone-gate-forward',
  'stone-gate-reverse',
  'world-cross-forward',
  'world-cross-reverse',
  'archival-sheet-forward',
  'archival-sheet-reverse',
]);

/**
 * Reusable dual-layer, non-blocking, interruptible route transition coordinator.
 * - Dispatches named spatial transitions (D6.1-B1: Stone Gate forward/reverse; extensible for B & C).
 * - Uses React-sanctioned render-time state tracking so incoming pages know synchronously
 *   on frame 1 whether to suppress dimming/stagger arrival animations.
 * - Leaves hash-only and same-page navigation completely inert.
 * - Cancels any pending rAF or active GSAP timeline cleanly on interruption or unmount.
 */
export const RouteTransitionProvider: React.FC<RouteTransitionProviderProps> = ({ children }) => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  const [routeState, setRouteState] = useState<{
    prev: string;
    curr: string;
    sig: TransitionSignature | null;
  }>({
    prev: pathname,
    curr: pathname,
    sig: null,
  });

  if (routeState.curr !== pathname) {
    const nextSpec = getTransitionSpec(
      getRouteMeta(routeState.curr),
      getRouteMeta(pathname),
      navigationType,
    );
    setRouteState({
      prev: routeState.curr,
      curr: pathname,
      sig: nextSpec.signature,
    });
  }

  const prevPathRef = useRef<string>(pathname);
  const veilRef = useRef<HTMLDivElement>(null);
  const washRef = useRef<HTMLDivElement>(null);
  const curtainLeftRef = useRef<HTMLDivElement>(null);
  const curtainRightRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const topRuleRef = useRef<HTMLDivElement>(null);
  const stoneGateRootRef = useRef<HTMLDivElement>(null);
  const worldCrossRootRef = useRef<HTMLDivElement>(null);
  const archivalSheetRootRef = useRef<HTMLDivElement>(null);
  const archivalPrintheadRef = useRef<HTMLDivElement>(null);
  const pendingSnapshotRef = useRef<WorldCrossSnapshot | null>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const startRafRef = useRef<number | null>(null);

  // Capture the real departing viewport DOM (exact scrollY, SVGs, active states) right before
  // React Router unmounts Systems or Perspectives on click or Enter key activation.
  useEffect(() => {
    const maybeCaptureForAnchor = (anchor: HTMLAnchorElement | null) => {
      if (!anchor || isReducedMotion()) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;
      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#')) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      const targetPath = stripBasePath(url.pathname);
      const currentPath = stripBasePath(window.location.pathname);
      if (targetPath === currentPath) return;

      const fromMeta = getRouteMeta(currentPath);
      const toMeta = getRouteMeta(targetPath);
      const isSystemsToPersp =
        (fromMeta.env === 'systems' || fromMeta.env === 'dossier') &&
        toMeta.env === 'perspectives';
      const isPerspToSystems =
        fromMeta.env === 'perspectives' &&
        (toMeta.env === 'systems' || toMeta.env === 'dossier');
      const isSystemsToResume =
        (fromMeta.env === 'systems' || fromMeta.env === 'dossier') &&
        toMeta.env === 'resume';
      const isResumeToSystems =
        fromMeta.env === 'resume' &&
        (toMeta.env === 'systems' || toMeta.env === 'dossier');

      if (isSystemsToPersp || isPerspToSystems || isSystemsToResume || isResumeToSystems) {
        pendingSnapshotRef.current = captureWorldCrossSnapshot(currentPath);
      }
    };

    const onClickCapture = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as Element | null;
      maybeCaptureForAnchor(target?.closest?.('a[href]') as HTMLAnchorElement | null);
    };

    const onKeyDownCapture = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.key !== 'Enter' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as Element | null;
      maybeCaptureForAnchor(target?.closest?.('a[href]') as HTMLAnchorElement | null);
    };

    document.addEventListener('click', onClickCapture, true);
    document.addEventListener('keydown', onKeyDownCapture, true);
    return () => {
      document.removeEventListener('click', onClickCapture, true);
      document.removeEventListener('keydown', onKeyDownCapture, true);
    };
  }, []);

  const contextValue = useMemo(
    () => ({
      activeSignature: routeState.sig,
      suppressArrival:
        routeState.sig !== null &&
        SPATIAL_SUPPRESS_SIGNATURES.has(routeState.sig) &&
        !isReducedMotion(),
    }),
    [routeState.sig],
  );

  useLayoutEffect(() => {
    const prevPath = prevPathRef.current;
    if (prevPath === pathname) return;
    prevPathRef.current = pathname;

    // Cancel any pending rAF or active transition immediately so rapid clicks never stick.
    if (startRafRef.current !== null) {
      window.cancelAnimationFrame(startRafRef.current);
      startRafRef.current = null;
    }
    if (activeTlRef.current) {
      activeTlRef.current.kill();
      activeTlRef.current = null;
    }

    const veil = veilRef.current;
    const wash = washRef.current;
    const left = curtainLeftRef.current;
    const right = curtainRightRef.current;
    const beam = beamRef.current;
    const topRule = topRuleRef.current;

    const resetVeil = () => {
      if (veil) gsap.set(veil, { visibility: 'hidden' });
      const parts = [wash, left, right, beam, topRule].filter(Boolean);
      if (parts.length > 0) {
        gsap.set(parts, {
          clearProps: 'transform,opacity,backgroundColor,borderColor,boxShadow,transformOrigin',
        });
      }
      resetStoneGateOverlay(stoneGateRootRef.current);
      resetWorldCrossOverlay(worldCrossRootRef.current);
      resetArchivalSheetOverlay(archivalSheetRootRef.current, archivalPrintheadRef.current);
    };

    if (isReducedMotion()) {
      pendingSnapshotRef.current = null;
      resetVeil();
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }

    const fromMeta = getRouteMeta(prevPath);
    const toMeta = getRouteMeta(pathname);
    const spec = getTransitionSpec(fromMeta, toMeta, navigationType);

    // Clear opposing layers before painting the incoming transition mode.
    if (spec.signature === 'stone-gate-forward' || spec.signature === 'stone-gate-reverse') {
      pendingSnapshotRef.current = null;
      if (veil) gsap.set(veil, { visibility: 'hidden' });
      resetWorldCrossOverlay(worldCrossRootRef.current);
      resetArchivalSheetOverlay(archivalSheetRootRef.current, archivalPrintheadRef.current);
      const direction = spec.signature === 'stone-gate-forward' ? 'forward' : 'reverse';
      const geometry = computeStoneGateGeometry(measureLiveStoneGateOptions());

      // Paint Frame 0 synchronously so there is zero flash of destination content.
      prepareStoneGateFrame(stoneGateRootRef.current, geometry, direction);

      startRafRef.current = window.requestAnimationFrame(() => {
        startRafRef.current = window.requestAnimationFrame(() => {
          startRafRef.current = null;
          if (!stoneGateRootRef.current) return;
          activeTlRef.current = buildStoneGateTimeline(
            stoneGateRootRef.current,
            geometry,
            direction,
            () => {
              resetStoneGateOverlay(stoneGateRootRef.current);
              activeTlRef.current = null;
              ScrollTrigger.refresh();
            },
          );
        });
      });
      return;
    }

    if (spec.signature === 'world-cross-forward' || spec.signature === 'world-cross-reverse') {
      if (veil) gsap.set(veil, { visibility: 'hidden' });
      resetStoneGateOverlay(stoneGateRootRef.current);
      resetArchivalSheetOverlay(archivalSheetRootRef.current, archivalPrintheadRef.current);
      const direction = spec.signature === 'world-cross-forward' ? 'forward' : 'reverse';
      const snapshot =
        pendingSnapshotRef.current && pendingSnapshotRef.current.sourcePathname === prevPath
          ? pendingSnapshotRef.current
          : null;
      pendingSnapshotRef.current = null;

      const dims = prepareWorldCrossFrame(worldCrossRootRef.current, snapshot, direction);

      startRafRef.current = window.requestAnimationFrame(() => {
        startRafRef.current = window.requestAnimationFrame(() => {
          startRafRef.current = null;
          if (!worldCrossRootRef.current) return;
          activeTlRef.current = buildWorldCrossTimeline(
            worldCrossRootRef.current,
            direction,
            dims,
            () => {
              resetWorldCrossOverlay(worldCrossRootRef.current);
              activeTlRef.current = null;
              ScrollTrigger.refresh();
            },
          );
        });
      });
      return;
    }

    if (spec.signature === 'archival-sheet-forward' || spec.signature === 'archival-sheet-reverse') {
      if (veil) gsap.set(veil, { visibility: 'hidden' });
      resetStoneGateOverlay(stoneGateRootRef.current);
      resetWorldCrossOverlay(worldCrossRootRef.current);
      const direction = spec.signature === 'archival-sheet-forward' ? 'forward' : 'reverse';
      const snapshot =
        pendingSnapshotRef.current && pendingSnapshotRef.current.sourcePathname === prevPath
          ? pendingSnapshotRef.current
          : null;
      pendingSnapshotRef.current = null;

      const dims = prepareArchivalSheetFrame(
        archivalSheetRootRef.current,
        archivalPrintheadRef.current,
        snapshot,
        direction,
      );

      startRafRef.current = window.requestAnimationFrame(() => {
        startRafRef.current = window.requestAnimationFrame(() => {
          startRafRef.current = null;
          if (!archivalSheetRootRef.current || !archivalPrintheadRef.current) return;
          activeTlRef.current = buildArchivalSheetTimeline(
            archivalSheetRootRef.current,
            archivalPrintheadRef.current,
            direction,
            dims,
            () => {
              resetArchivalSheetOverlay(
                archivalSheetRootRef.current,
                archivalPrintheadRef.current,
              );
              activeTlRef.current = null;
              ScrollTrigger.refresh();
            },
          );
        });
      });
      return;
    }

    // Non-spatial routes keep the clean, lightweight D6 transition veil.
    pendingSnapshotRef.current = null;
    resetStoneGateOverlay(stoneGateRootRef.current);
    resetWorldCrossOverlay(worldCrossRootRef.current);
    resetArchivalSheetOverlay(archivalSheetRootRef.current, archivalPrintheadRef.current);
    if (!veil || !wash || !left || !right || !beam || !topRule) return;

    gsap.set(veil, { visibility: 'visible' });
    gsap.set([wash, left, right, beam, topRule], {
      opacity: 0,
      clearProps: 'transform',
    });

    const ruleOrigin = spec.direction === 1 ? 'left center' : 'right center';
    gsap.set(topRule, {
      backgroundColor: spec.primaryColor,
      transformOrigin: ruleOrigin,
      boxShadow: `0 0 10px ${spec.primaryColor}66`,
      scaleX: 0,
      opacity: spec.signature === 'pop-pulse' ? 0.9 : 0.95,
    });

    if (spec.signature !== 'pop-pulse') {
      gsap.set(wash, {
        backgroundColor: spec.washColor,
        opacity: spec.washOpacity,
        y: spec.axis === 'vertical' ? (spec.direction === 1 ? '-6%' : '6%') : '0%',
      });

      if (spec.axis === 'split') {
        gsap.set(left, {
          backgroundColor: '#090A0D',
          borderRightColor: spec.primaryColor,
          opacity: 0.92,
          xPercent: 0,
        });
        gsap.set(right, {
          backgroundColor: '#090A0D',
          borderLeftColor: spec.secondaryColor,
          opacity: 0.92,
          xPercent: 0,
        });
      } else if (spec.axis === 'horizontal') {
        gsap.set(beam, {
          backgroundColor: spec.primaryColor,
          boxShadow: `0 0 18px ${spec.primaryColor}AA, 0 0 2px ${spec.primaryColor}`,
          x: spec.direction === 1 ? '0vw' : '100vw',
          opacity: 0.85,
        });
      }
    }

    startRafRef.current = window.requestAnimationFrame(() => {
      startRafRef.current = window.requestAnimationFrame(() => {
        startRafRef.current = null;

        const tl = gsap.timeline({
          onComplete: () => {
            resetVeil();
            activeTlRef.current = null;
            ScrollTrigger.refresh();
          },
        });
        activeTlRef.current = tl;

        if (spec.signature === 'pop-pulse') {
          tl.to(topRule, { scaleX: 1, duration: spec.duration * 0.55, ease: 'power2.out' }, 0).to(
            topRule,
            { opacity: 0, duration: spec.duration * 0.45, ease: 'power1.out' },
            spec.duration * 0.55,
          );
          return;
        }

        tl.to(wash, { opacity: 0, y: '0%', duration: spec.duration, ease: 'power2.out' }, 0);
        tl.to(
          topRule,
          { scaleX: 1, duration: spec.duration * 0.58, ease: 'power3.out' },
          0,
        ).to(
          topRule,
          { opacity: 0, duration: spec.duration * 0.42, ease: 'power2.out' },
          spec.duration * 0.58,
        );

        if (spec.axis === 'split') {
          tl.to(
            left,
            { xPercent: -102, opacity: 0.15, duration: spec.duration, ease: 'expo.out' },
            0.02,
          ).to(
            right,
            { xPercent: 102, opacity: 0.15, duration: spec.duration, ease: 'expo.out' },
            0.02,
          );
        } else if (spec.axis === 'horizontal') {
          const endX = spec.direction === 1 ? '100vw' : '0vw';
          tl.to(beam, { x: endX, opacity: 0, duration: spec.duration, ease: 'power3.out' }, 0);
        }
      });
    });
  }, [pathname, navigationType]);

  // Guarantee zero active transform/clip-path/overlay residue if user prints mid-transition.
  useEffect(() => {
    const onBeforePrint = () => {
      if (startRafRef.current !== null) {
        window.cancelAnimationFrame(startRafRef.current);
        startRafRef.current = null;
      }
      if (activeTlRef.current) {
        activeTlRef.current.kill();
        activeTlRef.current = null;
      }
      pendingSnapshotRef.current = null;
      resetStoneGateOverlay(stoneGateRootRef.current);
      resetWorldCrossOverlay(worldCrossRootRef.current);
      resetArchivalSheetOverlay(archivalSheetRootRef.current, archivalPrintheadRef.current);
    };
    window.addEventListener('beforeprint', onBeforePrint);
    return () => window.removeEventListener('beforeprint', onBeforePrint);
  }, []);

  useLayoutEffect(() => {
    const stoneRoot = stoneGateRootRef.current;
    const worldCrossRoot = worldCrossRootRef.current;
    const archivalRoot = archivalSheetRootRef.current;
    const archivalPrinthead = archivalPrintheadRef.current;
    return () => {
      if (startRafRef.current !== null) {
        window.cancelAnimationFrame(startRafRef.current);
        startRafRef.current = null;
      }
      activeTlRef.current?.kill();
      activeTlRef.current = null;
      pendingSnapshotRef.current = null;
      resetStoneGateOverlay(stoneRoot);
      resetWorldCrossOverlay(worldCrossRoot);
      resetArchivalSheetOverlay(archivalRoot, archivalPrinthead);
    };
  }, []);

  return (
    <RouteTransitionContext.Provider value={contextValue}>
      <StoneGateOverlay rootRef={stoneGateRootRef} />
      <WorldCrossOverlay rootRef={worldCrossRootRef} />
      <ArchivalSheetOverlay
        rootRef={archivalSheetRootRef}
        printheadLayerRef={archivalPrintheadRef}
      />
      <div ref={veilRef} className={styles.veilRoot} aria-hidden="true">
        <div ref={washRef} className={styles.wash} />
        <div ref={curtainLeftRef} className={styles.curtainLeft} />
        <div ref={curtainRightRef} className={styles.curtainRight} />
        <div ref={beamRef} className={styles.sweepBeam} />
        <div ref={topRuleRef} className={styles.topRule} />
      </div>
      <div className={styles.routeFrame} data-route-frame="true">{children}</div>
    </RouteTransitionContext.Provider>
  );
};
