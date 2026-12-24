import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = 'portfolio:scroll-positions:v1';

interface SavedScroll {
  x: number;
  y: number;
}

function readStoredPositions(): Record<string, SavedScroll> {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, SavedScroll>) : {};
  } catch {
    return {};
  }
}

function persistPositions(map: Record<string, SavedScroll>) {
  try {
    const entries = Object.entries(map);
    const trimmed = entries.length > 50 ? Object.fromEntries(entries.slice(-50)) : map;
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // Ignore storage quota or private-mode restriction
  }
}

export function ScrollRestoration() {
  const { key, pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const routeEntryKey = `${key}:${pathname}`;
  const positionsRef = useRef<Record<string, SavedScroll>>(readStoredPositions());
  const activeKeyRef = useRef<string>(routeEntryKey);
  const restoringRef = useRef<boolean>(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    ScrollTrigger.clearScrollMemory('manual');

    let writeTimer: number | null = null;

    const recordCurrentScroll = () => {
      if (restoringRef.current) return;
      positionsRef.current[activeKeyRef.current] = {
        x: window.scrollX,
        y: window.scrollY,
      };
      if (writeTimer !== null) {
        window.clearTimeout(writeTimer);
      }
      writeTimer = window.setTimeout(() => {
        persistPositions(positionsRef.current);
      }, 120);
    };

    const flushPositions = () => {
      positionsRef.current[activeKeyRef.current] = {
        x: window.scrollX,
        y: window.scrollY,
      };
      persistPositions(positionsRef.current);
    };

    window.addEventListener('scroll', recordCurrentScroll, { passive: true });
    window.addEventListener('pagehide', flushPositions);

    return () => {
      if (writeTimer !== null) {
        window.clearTimeout(writeTimer);
      }
      flushPositions();
      window.removeEventListener('scroll', recordCurrentScroll);
      window.removeEventListener('pagehide', flushPositions);
    };
  }, []);

  useLayoutEffect(() => {
    restoringRef.current = true;
    activeKeyRef.current = routeEntryKey;

    if (navigationType === 'POP') {
      const saved = positionsRef.current[routeEntryKey];
      if (saved) {
        window.scrollTo({ left: saved.x, top: saved.y, behavior: 'auto' });
      } else if (hash) {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        } else {
          window.scrollTo({ left: 0, top: 0, behavior: 'auto' });
        }
      } else {
        window.scrollTo({ left: 0, top: 0, behavior: 'auto' });
      }
    } else if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      } else {
        window.scrollTo({ left: 0, top: 0, behavior: 'auto' });
      }
    } else {
      window.scrollTo({ left: 0, top: 0, behavior: 'auto' });
    }

    positionsRef.current[routeEntryKey] = { x: window.scrollX, y: window.scrollY };
    restoringRef.current = false;

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [routeEntryKey, hash, navigationType]);

  return null;
}
