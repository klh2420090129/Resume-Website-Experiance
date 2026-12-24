import gsap from 'gsap';
import styles from './WorldCrossTransition.module.css';

export type WorldCrossDirection = 'forward' | 'reverse';

export interface WorldCrossSnapshot {
  sourcePathname: string;
  navHeight: number;
  viewportWidth: number;
  viewportHeight: number;
  scrollY: number;
  pageBg: string;
  mainTopOffset: number;
  mainWidth: number;
  mainClone: HTMLElement;
  subnavClone: HTMLElement | null;
}

interface WorldCrossNodes {
  interior: HTMLElement | null;
  mask: HTMLElement | null;
  outgoing: HTMLElement | null;
  mainSlot: HTMLElement | null;
  subnavSlot: HTMLElement | null;
  frame: HTMLElement | null;
  tonal: HTMLElement | null;
  seamTop: HTMLElement | null;
  seamBottom: HTMLElement | null;
}

const CLEARANCE_PAD = 10;

let activeSuppressedUnits: HTMLElement[] = [];

function queryWorldCrossNodes(root: HTMLDivElement): WorldCrossNodes {
  return {
    interior: root.querySelector('[data-wc="interior"]'),
    mask: root.querySelector('[data-wc="mask"]'),
    outgoing: root.querySelector('[data-wc="outgoing"]'),
    mainSlot: root.querySelector('[data-wc="main-slot"]'),
    subnavSlot: root.querySelector('[data-wc="subnav-slot"]'),
    frame: root.querySelector('[data-wc="frame"]'),
    tonal: root.querySelector('[data-wc="tonal"]'),
    seamTop: root.querySelector('[data-wc="seam-top"]'),
    seamBottom: root.querySelector('[data-wc="seam-bottom"]'),
  };
}

/**
 * Sanitizes a cloned departing DOM subtree so it never introduces duplicate IDs,
 * focusable controls, ARIA landmarks, or live transition selector collisions.
 */
function sanitizeClone(rootEl: HTMLElement, prefix: string): void {
  const idMap = new Map<string, string>();
  const allWithId = rootEl.querySelectorAll<HTMLElement>('[id]');
  if (rootEl.id) {
    const next = `${prefix}-${rootEl.id}`;
    idMap.set(rootEl.id, next);
    rootEl.id = next;
  }
  allWithId.forEach((el, idx) => {
    const oldId = el.getAttribute('id');
    if (oldId) {
      const next = `${prefix}-${idx}-${oldId}`;
      idMap.set(oldId, next);
      el.setAttribute('id', next);
    }
  });

  // Preserve internal SVG gradient/clip-path url(#id) references inside the clone.
  if (idMap.size > 0) {
    rootEl.querySelectorAll('*').forEach((el) => {
      for (const attr of Array.from(el.attributes)) {
        if (attr.value.includes('url(#')) {
          let nextVal = attr.value;
          idMap.forEach((newId, oldId) => {
            nextVal = nextVal.split(`url(#${oldId})`).join(`url(#${newId})`);
          });
          if (nextVal !== attr.value) el.setAttribute(attr.name, nextVal);
        }
      }
    });
  }

  rootEl.setAttribute('aria-hidden', 'true');
  rootEl.setAttribute('inert', '');

  const stripAttrs = [
    'data-sg-unit',
    'data-sg-suppressed',
    'data-wc-unit',
    'data-wc-suppressed',
    'data-horizon',
    'data-sys-intro',
    'aria-labelledby',
    'aria-controls',
    'aria-current',
    'for',
    'name',
  ];

  rootEl.querySelectorAll<HTMLElement>('*').forEach((el) => {
    for (const attr of stripAttrs) {
      if (el.hasAttribute(attr)) el.removeAttribute(attr);
    }
    const tag = el.tagName;
    if (tag === 'A' || tag === 'BUTTON' || tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') {
      el.setAttribute('tabindex', '-1');
      if (tag === 'A') el.removeAttribute('href');
    }
  });
}

/**
 * Captures the real currently-rendered outgoing viewport (exact scrollY, active tabs,
 * live SVGs, sticky subnav) right before React Router unmounts the departing page.
 * Uses zero screenshots, mockups, or forced scroll jumps.
 */
export function captureWorldCrossSnapshot(sourcePathname: string): WorldCrossSnapshot | null {
  const main = document.querySelector<HTMLElement>('main');
  if (!main) return null;

  const nav = document.querySelector<HTMLElement>('nav');
  const navHeight = nav ? Math.round(nav.getBoundingClientRect().height) : window.innerWidth <= 768 ? 56 : 58;
  const mainRect = main.getBoundingClientRect();
  const pageContainer = main.closest<HTMLElement>('[class*="page"]');
  const pageBg = pageContainer ? window.getComputedStyle(pageContainer).backgroundColor : '#090a0d';

  const mainClone = main.cloneNode(true) as HTMLElement;
  sanitizeClone(mainClone, 'wc-main');

  // Capture sticky section subnav (Systems chapter bar or Perspectives chapter bar) when present.
  let subnavClone: HTMLElement | null = null;
  const subnav = document.querySelector<HTMLElement>('nav[aria-label="Systems hall sections"], nav[aria-label="Perspectives chapters"]');
  if (subnav) {
    subnavClone = subnav.cloneNode(true) as HTMLElement;
    sanitizeClone(subnavClone, 'wc-subnav');
  }

  return {
    sourcePathname,
    navHeight,
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    scrollY: Math.round(window.scrollY),
    pageBg: pageBg && pageBg !== 'rgba(0, 0, 0, 0)' ? pageBg : '#090a0d',
    mainTopOffset: Math.round(mainRect.top - navHeight),
    mainWidth: Math.round(mainRect.width),
    mainClone,
    subnavClone,
  };
}

/**
 * Resolves the aspect-ratio-aware horizon origin so the opening always parts across
 * the real focal heart of the incoming environment (Observer landscape on forward;
 * architectural Systems intro/ledger bay on reverse) rather than an empty black band.
 */
function measureHorizonCenterPct(
  direction: WorldCrossDirection,
  navHeight: number,
  stageHeight: number,
): number {
  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
  const pct = (y: number) => ((y - navHeight) / stageHeight) * 100;

  if (direction === 'forward') {
    const obs = document.querySelector<HTMLElement>('[data-horizon="observer"]');
    if (obs) {
      const r = obs.getBoundingClientRect();
      if (r.height > 10 && r.top < navHeight + stageHeight) {
        return Number(clamp(pct(r.top + r.height * 0.5), 24, 55).toFixed(2));
      }
    }
    return window.innerWidth <= 768 ? 26 : 52;
  }

  // Reverse: aim directly across the visible Systems hero bay (intro copy + fully visible ledger).
  const primary = document.querySelector<HTMLElement>('[data-sg-unit="sys-primary"]');
  const ledger = document.querySelector<HTMLElement>('[data-sys-intro="ledger"]');
  let minTop = Infinity;
  let maxBot = -Infinity;
  [primary, ledger].forEach((el) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.height <= 10 || r.top >= navHeight + stageHeight || r.bottom <= navHeight) return;
    const visTop = Math.max(navHeight, r.top);
    const visBot = Math.min(navHeight + stageHeight, r.bottom);
    // Ignore below-fold sections merely peeking into portrait mobile viewports (avoids dragging center down).
    if (el === ledger && (visBot - visTop) / r.height < 0.65) return;
    minTop = Math.min(minTop, visTop);
    maxBot = Math.max(maxBot, visBot);
  });
  if (minTop < maxBot) {
    return Number(clamp(pct((minTop + maxBot) / 2), 30, 50).toFixed(2));
  }
  return 41;
}

/**
 * Single shared numerical source of truth controlling BOTH the cutout aperture
 * and the top/bottom glowing horizon seams — mathematically guaranteeing 0.000px drift.
 */
export function applyHorizonOpening(
  mask: HTMLElement,
  seamTop: HTMLElement,
  seamBottom: HTMLElement,
  open: number,
  centerPct = 50,
): void {
  const clamped = Math.max(0, Math.min(1, open));
  const topPct = centerPct * (1 - clamped);
  const bottomPct = centerPct + (100 - centerPct) * clamped;

  mask.style.clipPath =
    clamped <= 0.0001
      ? 'none'
      : `polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, 0% ${topPct.toFixed(3)}%, 0% ${bottomPct.toFixed(3)}%, 100% ${bottomPct.toFixed(3)}%, 100% ${topPct.toFixed(3)}%, 0% ${topPct.toFixed(3)}%)`;

  seamTop.style.top = `${topPct.toFixed(3)}%`;
  seamBottom.style.top = `${bottomPct.toFixed(3)}%`;
  mask.style.setProperty('--wc-open', clamped.toFixed(4));
}

function queryIncomingUnits(direction: WorldCrossDirection): HTMLElement[] {
  // IMPORTANT: On forward (Systems -> Perspectives), NEVER suppress or animate [data-horizon="observer"].
  // On portrait mobile/tablet where #reflections peeks into the initial viewport, hold it until the
  // receding lower slab clears so it never collides with "02 // REFLECTIONS".
  if (direction === 'forward') {
    const copy = document.querySelector<HTMLElement>('[data-wc-unit="horizon-copy"]');
    const reflections = document.getElementById('reflections');
    return [copy, reflections].filter((el): el is HTMLElement => el !== null);
  }
  const selectors = [
    '[data-sg-unit="sys-subnav"]',
    '[data-sg-unit="sys-primary"]',
    '[data-sys-intro="ledger"]',
    '#flagship',
  ];
  return selectors
    .map((sel) => document.querySelector<HTMLElement>(sel))
    .filter((el): el is HTMLElement => el !== null);
}

function isClearedByHorizon(
  el: HTMLElement,
  open: number,
  navHeight: number,
  stageHeight: number,
  centerPct: number,
): boolean {
  const r = el.getBoundingClientRect();
  if (r.top >= navHeight + stageHeight - 4 || r.width < 1 || r.height < 1) {
    return true;
  }
  const clamped = Math.max(0, Math.min(1, open));
  const openTop = navHeight + ((centerPct * (1 - clamped)) / 100) * stageHeight;
  const openBottom = navHeight + ((centerPct + (100 - centerPct) * clamped) / 100) * stageHeight;
  const visTop = Math.max(navHeight, r.top);
  const visBottom = Math.min(navHeight + stageHeight, r.bottom);
  return openTop <= visTop - CLEARANCE_PAD && openBottom >= visBottom + CLEARANCE_PAD;
}

export function releaseWorldCrossSuppressed(): void {
  if (activeSuppressedUnits.length === 0) return;
  const units = activeSuppressedUnits;
  activeSuppressedUnits = [];
  units.forEach((el) => {
    el.removeAttribute('data-wc-suppressed');
    gsap.killTweensOf(el);
    gsap.set(el, { clearProps: 'opacity,transform' });
  });
}

export function prepareWorldCrossFrame(
  root: HTMLDivElement | null,
  snapshot: WorldCrossSnapshot | null,
  direction: WorldCrossDirection,
): { navHeight: number; stageHeight: number; centerPct: number } {
  releaseWorldCrossSuppressed();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const nav = document.querySelector<HTMLElement>('nav');
  const fallbackNavH = nav ? Math.round(nav.getBoundingClientRect().height) : vw <= 768 ? 56 : 58;
  const navHeight = snapshot ? snapshot.navHeight : fallbackNavH;
  const stageHeight = Math.max(240, vh - navHeight);
  const centerPct = measureHorizonCenterPct(direction, navHeight, stageHeight);

  if (!root) return { navHeight, stageHeight, centerPct };
  const { interior, mask, outgoing, mainSlot, subnavSlot, frame, tonal, seamTop, seamBottom } =
    queryWorldCrossNodes(root);
  if (!interior || !mask || !outgoing || !mainSlot || !subnavSlot || !frame || !tonal || !seamTop || !seamBottom) {
    return { navHeight, stageHeight, centerPct };
  }

  root.style.top = `${navHeight}px`;
  root.style.setProperty('--wc-center', `${centerPct}%`);

  // Populate real departing viewport clone positioned at its exact pre-navigation scroll offset.
  mainSlot.innerHTML = '';
  subnavSlot.innerHTML = '';

  if (snapshot) {
    outgoing.style.backgroundColor = snapshot.pageBg;
    mainSlot.style.top = `${snapshot.mainTopOffset}px`;
    mainSlot.style.width = `${snapshot.mainWidth}px`;
    mainSlot.appendChild(snapshot.mainClone);
    if (snapshot.subnavClone) {
      subnavSlot.appendChild(snapshot.subnavClone);
    }
  } else {
    // Minimal atmospheric fallback if navigation bypassed click/keydown capture (zero mockups).
    outgoing.style.backgroundColor = direction === 'forward' ? '#07090d' : '#090a0d';
  }

  interior.className =
    direction === 'forward'
      ? `${styles.interiorGlow} ${styles.interiorGlowPerspectives}`
      : `${styles.interiorGlow} ${styles.interiorGlowSystems}`;

  mask.className =
    direction === 'forward'
      ? `${styles.apertureMask} ${styles.apertureMaskForward}`
      : `${styles.apertureMask} ${styles.apertureMaskReverse}`;

  outgoing.className =
    direction === 'forward'
      ? `${styles.outgoingPlane} ${styles.outgoingPlaneForward}`
      : `${styles.outgoingPlane} ${styles.outgoingPlaneFlat}`;

  frame.className =
    direction === 'forward'
      ? `${styles.slabFrame} ${styles.slabFrameElectric}`
      : `${styles.slabFrame} ${styles.slabFrameCrimson}`;

  tonal.className =
    direction === 'forward'
      ? `${styles.tonalBridge} ${styles.tonalToPerspectives}`
      : `${styles.tonalBridge} ${styles.tonalToSystems}`;

  seamTop.className =
    direction === 'forward'
      ? `${styles.seamTop} ${styles.seamCrimson}`
      : `${styles.seamTop} ${styles.seamElectric}`;
  seamBottom.className =
    direction === 'forward'
      ? `${styles.seamBottom} ${styles.seamCrimson}`
      : `${styles.seamBottom} ${styles.seamElectric}`;

  // Suppress incoming semantic text units until the parting horizon clears their vertical bounds.
  // The Observer is NEVER included in activeSuppressedUnits and stays 100% static & untouched.
  const units = queryIncomingUnits(direction);
  activeSuppressedUnits = units;
  units.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < vh - 4 && r.height > 1) {
      el.setAttribute('data-wc-suppressed', 'true');
      gsap.set(el, { opacity: 0, y: 10 });
    }
  });

  applyHorizonOpening(mask, seamTop, seamBottom, 0, centerPct);
  gsap.set(root, { visibility: 'visible', opacity: 1 });
  gsap.set(interior, { opacity: 0 });
  gsap.set(mask, { opacity: 1 });
  gsap.set(outgoing, {
    scale: 1,
    z: 0,
    rotateY: 0,
    rotateX: 0,
    xPercent: 0,
    yPercent: 0,
    opacity: 1,
  });
  gsap.set(frame, { opacity: 0 });
  gsap.set(tonal, { opacity: 0 });
  gsap.set([seamTop, seamBottom], { opacity: 0 });

  return { navHeight, stageHeight, centerPct };
}

export function resetWorldCrossOverlay(root: HTMLDivElement | null): void {
  releaseWorldCrossSuppressed();
  if (!root) return;
  const n = queryWorldCrossNodes(root);
  gsap.set(root, { visibility: 'hidden', clearProps: 'opacity' });
  root.style.removeProperty('--wc-center');
  if (n.mainSlot) n.mainSlot.innerHTML = '';
  if (n.subnavSlot) n.subnavSlot.innerHTML = '';
  if (n.mask) n.mask.style.clipPath = '';
  if (n.seamTop) n.seamTop.style.top = '';
  if (n.seamBottom) n.seamBottom.style.top = '';
  const nodes = [n.interior, n.mask, n.outgoing, n.frame, n.tonal, n.seamTop, n.seamBottom].filter(Boolean);
  if (nodes.length > 0) {
    gsap.set(nodes, { clearProps: 'transform,opacity,clipPath,transformOrigin' });
  }
}

export function buildWorldCrossTimeline(
  root: HTMLDivElement,
  direction: WorldCrossDirection,
  dims: { navHeight: number; stageHeight: number; centerPct: number },
  onComplete: () => void,
): gsap.core.Timeline {
  const { interior, mask, outgoing, frame, tonal, seamTop, seamBottom } = queryWorldCrossNodes(root);
  const proxy = { open: 0 };
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isCompact = vw <= 768;
  const isTabletPortrait = vw > 768 && vw <= 1024 && vh > vw;
  const units = activeSuppressedUnits.slice();
  const revealed = new Set<HTMLElement>();

  units.forEach((el) => {
    if (Number.parseFloat(window.getComputedStyle(el).opacity) >= 0.99) {
      revealed.add(el);
    }
  });

  const revealUnit = (el: HTMLElement) => {
    if (revealed.has(el)) return;
    revealed.add(el);
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.28,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const syncOpening = () => {
    if (mask && seamTop && seamBottom) {
      applyHorizonOpening(mask, seamTop, seamBottom, proxy.open, dims.centerPct);
    }
    const maskOp = mask ? Number(gsap.getProperty(mask, 'opacity')) : 0;
    units.forEach((el) => {
      if (revealed.has(el)) return;
      if (
        maskOp <= 0.16 ||
        isClearedByHorizon(el, proxy.open, dims.navHeight, dims.stageHeight, dims.centerPct)
      ) {
        revealUnit(el);
      }
    });
  };

  const tl = gsap.timeline({
    onUpdate: syncOpening,
    onComplete: () => {
      releaseWorldCrossSuppressed();
      onComplete();
    },
  });

  if (direction === 'forward') {
    // Act I (0.00 -> 0.42s): Unmistakable spatial detachment & 3D retreat FIRST while horizon stays closed.
    // Act II (0.28 -> 1.12s): Plane deepens gracefully as a localized crimson twilight horizon parts broadly.
    const act1 = isCompact
      ? { scale: 0.84, z: -55, rotateY: -8, rotateX: 4.5, xPercent: 0, yPercent: 2 }
      : isTabletPortrait
        ? { scale: 0.82, z: -70, rotateY: -11, rotateX: 3.2, xPercent: -2, yPercent: 0 }
        : { scale: 0.78, z: -95, rotateY: -15, rotateX: 3.5, xPercent: -3.5, yPercent: 0 };

    const act2 = isCompact
      ? { scale: 0.76, z: -110, rotateY: -12, rotateX: 7.5, xPercent: 0, yPercent: 5, opacity: 0.62 }
      : isTabletPortrait
        ? { scale: 0.73, z: -140, rotateY: -17, rotateX: 4.8, xPercent: -4, yPercent: 0, opacity: 0.62 }
        : { scale: 0.67, z: -190, rotateY: -23, rotateX: 5.5, xPercent: -8.5, yPercent: 0, opacity: 0.62 };

    tl.to(outgoing, { ...act1, duration: 0.42, ease: 'power2.out' }, 0)
      .to(frame, { opacity: 0.94, duration: 0.28, ease: 'power2.out' }, 0.02)
      .to(outgoing, { ...act2, duration: 0.76, ease: 'power1.inOut' }, 0.42)
      .to(tonal, { opacity: 0.72, duration: 0.46, ease: 'power2.inOut' }, 0.16)
      .to([seamTop, seamBottom], { opacity: 0.84, duration: 0.16, ease: 'power2.out' }, 0.24)
      .to(
        proxy,
        {
          open: 1,
          duration: 0.84,
          ease: 'sine.inOut',
        },
        0.28,
      )
      .to([seamTop, seamBottom], { opacity: 0, duration: 0.34, ease: 'power2.out' }, 0.78)
      .to(tonal, { opacity: 0, duration: 0.32, ease: 'power1.out' }, 0.84)
      .to(mask, { opacity: 0, duration: 0.22, ease: 'power1.out' }, 1.08)
      .to({}, { duration: 0.01 }, 1.44);
  } else {
    // Reverse (Perspectives -> Systems): calm whole-plane axial Z pullback (zero tilt/wobble on Observer).
    // A faint electric-blue chamber glow breathes inside the opening until Systems intro/ledger clear.
    const act1 = isCompact
      ? { scale: 0.9, z: -65 }
      : { scale: 0.88, z: -95 };
    const act2 = isCompact
      ? { scale: 0.83, z: -120, opacity: 0.62 }
      : { scale: 0.79, z: -175, opacity: 0.6 };

    tl.to(outgoing, { ...act1, duration: 0.38, ease: 'power2.out' }, 0)
      .to(frame, { opacity: 0.88, duration: 0.28, ease: 'power2.out' }, 0.02)
      .to(outgoing, { ...act2, duration: 0.72, ease: 'power1.inOut' }, 0.38)
      .to(tonal, { opacity: 0.68, duration: 0.42, ease: 'power2.inOut' }, 0.14)
      .to(interior, { opacity: 0.82, duration: 0.24, ease: 'power2.out' }, 0.22)
      .to(interior, { opacity: 0, duration: 0.38, ease: 'power2.out' }, 0.56)
      .to([seamTop, seamBottom], { opacity: 0.82, duration: 0.16, ease: 'power2.out' }, 0.22)
      .to(
        proxy,
        {
          open: 1,
          duration: 0.8,
          ease: 'sine.inOut',
        },
        0.26,
      )
      .to([seamTop, seamBottom], { opacity: 0, duration: 0.32, ease: 'power2.out' }, 0.74)
      .to(tonal, { opacity: 0, duration: 0.28, ease: 'power1.out' }, 0.82)
      .to(mask, { opacity: 0, duration: 0.22, ease: 'power1.out' }, 1.04)
      .to({}, { duration: 0.01 }, 1.38);
  }

  return tl;
}
