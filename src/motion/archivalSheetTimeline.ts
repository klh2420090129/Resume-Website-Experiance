import gsap from 'gsap';
import type { WorldCrossSnapshot } from './worldCrossTimeline';

export type ArchivalSheetDirection = 'forward' | 'reverse';

interface ArchivalSheetNodes {
  desk: HTMLElement | null;
  outgoing: HTMLElement | null;
  mainSlot: HTMLElement | null;
  subnavSlot: HTMLElement | null;
  frame: HTMLElement | null;
  dim: HTMLElement | null;
  revSlot: HTMLElement | null;
  datum: HTMLElement | null;
}

export interface ArchivalSheetDims {
  navHeight: number;
  perspective: number;
  sheetEl: HTMLElement | null;
  sheetTopVp: number;
  sheetLeftVp: number;
  sheetWidth: number;
  sheetHeight: number;
  visibleHeight: number;
  revChrome: HTMLElement | null;
  incomingMain: HTMLElement | null;
}

const PRINTHEAD_OVERHANG_PX = 8;

let activeChromeEl: HTMLElement | null = null;
let activeSheetEl: HTMLElement | null = null;
let activeIncomingMain: HTMLElement | null = null;
let activeSuppressedEls: HTMLElement[] = [];

function queryNodes(root: HTMLDivElement): ArchivalSheetNodes {
  return {
    desk: root.querySelector('[data-as="desk"]'),
    outgoing: root.querySelector('[data-as="outgoing"]'),
    mainSlot: root.querySelector('[data-as="main-slot"]'),
    subnavSlot: root.querySelector('[data-as="subnav-slot"]'),
    frame: root.querySelector('[data-as="frame"]'),
    dim: root.querySelector('[data-as="dim"]'),
    revSlot: root.querySelector('[data-as="rev-slot"]'),
    datum: root.querySelector('[data-as="datum"]'),
  };
}

function queryPrinthead(layer: HTMLDivElement | null): HTMLElement | null {
  return layer ? layer.querySelector('[data-as="printhead"]') : null;
}

/**
 * Projects the exact screen-space Y coordinate and trapezoidal width of the unfolding
 * bottom edge of a `transform-origin: 50% 0%` sheet under CSS `transformPerspective`,
 * keeping the UNCLIPPED printhead locked to the paper edge with 0px drift.
 */
function syncSheetAndPrinthead(
  sheetEl: HTMLElement | null,
  printhead: HTMLElement | null,
  dims: ArchivalSheetDims,
  state: { revealPx: number; rx: number; scale: number; y: number },
  edgeOverhang = PRINTHEAD_OVERHANG_PX,
): void {
  const clampedPx = Math.max(0, Math.min(dims.sheetHeight, state.revealPx));
  const bottomInsetPx = Math.max(0, dims.sheetHeight - clampedPx);

  if (sheetEl) {
    sheetEl.style.clipPath =
      bottomInsetPx <= 0.5 ? 'inset(0px 0px 0px 0px)' : `inset(0px 0px ${bottomInsetPx.toFixed(2)}px 0px)`;
    gsap.set(sheetEl, {
      transformPerspective: dims.perspective,
      transformOrigin: '50% 0%',
      rotateX: state.rx,
      scale: state.scale,
      y: state.y,
    });
  }

  if (!printhead) return;
  const rad = (state.rx * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const y0 = clampedPx * state.scale;
  const yRot = y0 * cos;
  // Verified against Chromium's column-major matrix3d: rotateX(+θ) maps (0, +y, 0) to (0, y*cos, +y*sin).
  const zRot = y0 * sin;
  const pScale = dims.perspective / Math.max(120, dims.perspective - zRot);

  const screenY = dims.sheetTopVp + state.y + yRot * pScale;
  const screenW = dims.sheetWidth * state.scale * pScale + edgeOverhang * 2;
  const centerX = dims.sheetLeftVp + dims.sheetWidth / 2;
  const screenLeft = centerX - screenW / 2;

  printhead.style.width = `${Math.max(0, screenW).toFixed(2)}px`;
  printhead.style.transform = `translate3d(${screenLeft.toFixed(2)}px, ${screenY.toFixed(2)}px, 0) translateY(-50%)`;
}

function positionDatum(
  datum: HTMLElement | null,
  dims: ArchivalSheetDims,
  navHeight: number,
  overhang = 16,
): void {
  if (!datum) return;
  const topLocal = Math.max(8, dims.sheetTopVp - navHeight);
  const width = Math.min(window.innerWidth - 16, dims.sheetWidth + overhang * 2);
  const left = Math.max(8, dims.sheetLeftVp + dims.sheetWidth / 2 - width / 2);
  datum.style.top = `${topLocal.toFixed(2)}px`;
  datum.style.left = `${left.toFixed(2)}px`;
  datum.style.width = `${Math.max(0, width).toFixed(2)}px`;
}

export function releaseArchivalSheetEffects(): void {
  const routeFrame = document.querySelector<HTMLElement>('[data-route-frame="true"]');
  if (routeFrame) routeFrame.removeAttribute('data-archival-clip');
  if (activeChromeEl) {
    activeChromeEl.removeAttribute('data-as-suppressed');
    gsap.killTweensOf(activeChromeEl);
    gsap.set(activeChromeEl, { clearProps: 'opacity,transform' });
    activeChromeEl = null;
  }
  if (activeSheetEl) {
    gsap.killTweensOf(activeSheetEl);
    gsap.set(activeSheetEl, {
      clearProps: 'opacity,transform,clipPath,transformOrigin,transformPerspective,position,zIndex,willChange',
    });
    activeSheetEl = null;
  }
  if (activeIncomingMain) {
    gsap.killTweensOf(activeIncomingMain);
    gsap.set(activeIncomingMain, { clearProps: 'transform,opacity,transformOrigin' });
    activeIncomingMain = null;
  }
  if (activeSuppressedEls.length > 0) {
    const els = activeSuppressedEls;
    activeSuppressedEls = [];
    els.forEach((el) => {
      el.removeAttribute('data-as-suppressed');
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: 'opacity,transform' });
    });
  }
}

export function resetArchivalSheetOverlay(
  root: HTMLDivElement | null,
  printheadLayer: HTMLDivElement | null,
): void {
  releaseArchivalSheetEffects();
  if (printheadLayer) {
    gsap.set(printheadLayer, { visibility: 'hidden' });
    const ph = queryPrinthead(printheadLayer);
    if (ph) {
      gsap.killTweensOf(ph);
      gsap.set(ph, { clearProps: 'transform,width,opacity' });
    }
  }
  if (!root) return;
  const n = queryNodes(root);
  gsap.set(root, { visibility: 'hidden', clearProps: 'opacity' });
  if (n.mainSlot) n.mainSlot.innerHTML = '';
  if (n.subnavSlot) n.subnavSlot.innerHTML = '';
  if (n.revSlot) n.revSlot.innerHTML = '';
  const nodes = [n.desk, n.outgoing, n.frame, n.dim, n.revSlot, n.datum].filter(Boolean);
  if (nodes.length > 0) {
    gsap.set(nodes, { clearProps: 'transform,opacity,clipPath,width,left,top' });
  }
}

export function prepareArchivalSheetFrame(
  root: HTMLDivElement | null,
  printheadLayer: HTMLDivElement | null,
  snapshot: WorldCrossSnapshot | null,
  direction: ArchivalSheetDirection,
): ArchivalSheetDims {
  releaseArchivalSheetEffects();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isPortrait = vh > vw;
  const isCompact = vw <= 768;
  const perspective = isCompact ? 1050 : isPortrait ? 1280 : 1450;

  const nav = document.querySelector<HTMLElement>('nav');
  const fallbackNavH = nav ? Math.round(nav.getBoundingClientRect().height) : isCompact ? 56 : 58;
  const navHeight = snapshot ? snapshot.navHeight : fallbackNavH;

  const emptyDims: ArchivalSheetDims = {
    navHeight,
    perspective,
    sheetEl: null,
    sheetTopVp: navHeight + 80,
    sheetLeftVp: Math.round(vw * 0.12),
    sheetWidth: Math.round(vw * 0.76),
    sheetHeight: Math.round(vh * 0.78),
    visibleHeight: Math.round(vh * 0.78),
    revChrome: null,
    incomingMain: null,
  };

  if (!root || !printheadLayer) return emptyDims;
  const n = queryNodes(root);
  const printhead = queryPrinthead(printheadLayer);
  if (!n.desk || !n.outgoing || !n.mainSlot || !n.subnavSlot || !n.frame || !n.dim || !n.revSlot || !n.datum) {
    return emptyDims;
  }

  root.style.top = `${navHeight}px`;
  n.mainSlot.innerHTML = '';
  n.subnavSlot.innerHTML = '';
  n.revSlot.innerHTML = '';

  if (direction === 'forward') {
    // Populate real departing Systems DOM (exact pre-navigation scrollY).
    if (snapshot) {
      n.outgoing.style.backgroundColor = snapshot.pageBg;
      n.mainSlot.style.top = `${snapshot.mainTopOffset}px`;
      n.mainSlot.style.width = `${snapshot.mainWidth}px`;
      n.mainSlot.appendChild(snapshot.mainClone);
      if (snapshot.subnavClone) n.subnavSlot.appendChild(snapshot.subnavClone);
    } else {
      n.outgoing.style.backgroundColor = '#07090d';
    }

    // Grab the REAL live production Resume <article> sheet & chrome controls.
    const liveSheet = document.querySelector<HTMLElement>('[data-as-unit="sheet"]');
    const liveChrome = document.querySelector<HTMLElement>('[data-as-unit="chrome"]');

    if (liveChrome) {
      activeChromeEl = liveChrome;
      liveChrome.setAttribute('data-as-suppressed', 'true');
      gsap.set(liveChrome, { opacity: 0, y: -10 });
    }

    const rect = liveSheet ? liveSheet.getBoundingClientRect() : null;
    const sheetWidth = rect ? rect.width : Math.min(vw - 32, 960);
    const sheetHeight = rect ? rect.height : Math.round(vh * 0.85);
    const sheetTopVp = rect ? rect.top : navHeight + 110;
    const sheetLeftVp = rect ? rect.left : (vw - sheetWidth) / 2;
    const visibleHeight = Math.max(180, Math.min(sheetHeight, vh - sheetTopVp + 24));

    const dims: ArchivalSheetDims = {
      navHeight,
      perspective,
      sheetEl: liveSheet,
      sheetTopVp,
      sheetLeftVp,
      sheetWidth,
      sheetHeight,
      visibleHeight,
      revChrome: null,
      incomingMain: null,
    };

    if (liveSheet) {
      activeSheetEl = liveSheet;
      const routeFrame = document.querySelector<HTMLElement>('[data-route-frame="true"]');
      if (routeFrame) routeFrame.setAttribute('data-archival-clip', 'true');
      gsap.set(liveSheet, {
        position: 'relative',
        zIndex: 36,
        opacity: 0,
        willChange: 'transform, clip-path, opacity',
      });
    }

    gsap.set(root, { visibility: 'visible', opacity: 1 });
    gsap.set(printheadLayer, { visibility: 'visible' });
    gsap.set(n.desk, { opacity: 1 });
    gsap.set(n.outgoing, { display: 'block', scale: 1, yPercent: 0, rotateX: 0, opacity: 1 });
    gsap.set(n.frame, { opacity: 0 });
    gsap.set(n.dim, { opacity: 0 });
    gsap.set(n.revSlot, { display: 'none', opacity: 0 });

    positionDatum(n.datum, dims, navHeight);
    gsap.set(n.datum, { scaleX: 0, opacity: 0 });

    syncSheetAndPrinthead(liveSheet, printhead, dims, {
      revealPx: Math.min(28, visibleHeight * 0.06),
      rx: isCompact ? 10 : 14,
      scale: isCompact ? 0.9 : 0.84,
      y: isCompact ? 26 : 42,
    });
    if (printhead) gsap.set(printhead, { opacity: 0 });

    return dims;
  }

  // Reverse (Resume -> Systems): clone departing real Resume viewport into revSlot above desk.
  gsap.set(n.outgoing, { display: 'none' });
  gsap.set(n.frame, { opacity: 0 });

  let revSheet: HTMLElement | null = null;
  let revChrome: HTMLElement | null = null;
  if (snapshot) {
    n.revSlot.style.top = `${snapshot.mainTopOffset}px`;
    n.revSlot.appendChild(snapshot.mainClone);
    revSheet = snapshot.mainClone.querySelector<HTMLElement>('[data-as-unit="sheet"]');
    revChrome = snapshot.mainClone.querySelector<HTMLElement>('[data-as-unit="chrome"]');
  }

  // Ensure revSlot is displayed before measuring revSheet's real layout geometry.
  gsap.set(root, { visibility: 'visible', opacity: 1 });
  gsap.set(n.revSlot, { display: 'block', opacity: 1 });

  const rect = revSheet ? revSheet.getBoundingClientRect() : null;
  const sheetWidth = rect ? rect.width : Math.min(vw - 32, 960);
  const sheetHeight = rect ? rect.height : Math.round(vh * 0.85);
  const sheetTopVp = rect ? rect.top : navHeight + 110;
  const sheetLeftVp = rect ? rect.left : (vw - sheetWidth) / 2;
  // When user scrolled down inside Resume, clamp visible sweep to the viewport region.
  const visTop = Math.max(navHeight, sheetTopVp);
  const visBot = Math.min(vh, sheetTopVp + sheetHeight);
  const visibleHeight = Math.max(180, visBot - Math.min(sheetTopVp, visTop));

  const incomingMain = document.querySelector<HTMLElement>('[data-route-frame="true"] main');
  if (incomingMain) {
    activeIncomingMain = incomingMain;
    gsap.set(incomingMain, {
      transformOrigin: '50% 35%',
      scale: 0.965,
      opacity: 1,
    });
  }

  // Keep SystemsIntro units clean so they never run a competing delayed fade underneath.
  const sysUnits = Array.from(
    document.querySelectorAll<HTMLElement>(
      '[data-sg-unit="sys-subnav"], [data-sg-unit="sys-primary"], [data-sys-intro="ledger"], #flagship',
    ),
  );
  activeSuppressedEls = sysUnits;
  sysUnits.forEach((el) => {
    el.setAttribute('data-as-suppressed', 'true');
    gsap.set(el, { clearProps: 'opacity,transform' });
  });

  const dims: ArchivalSheetDims = {
    navHeight,
    perspective,
    sheetEl: revSheet,
    sheetTopVp,
    sheetLeftVp,
    sheetWidth,
    sheetHeight,
    visibleHeight,
    revChrome,
    incomingMain,
  };

  gsap.set(root, { visibility: 'visible', opacity: 1 });
  gsap.set(printheadLayer, { visibility: 'visible' });
  gsap.set(n.desk, { opacity: 1 });
  gsap.set(n.dim, { opacity: 0.88 });
  gsap.set(n.revSlot, { display: 'block', opacity: 1 });

  positionDatum(n.datum, dims, navHeight);
  gsap.set(n.datum, { scaleX: 0, opacity: 0 });

  const startRevealPx = Math.min(sheetHeight, Math.max(200, vh - sheetTopVp));
  if (revSheet) {
    gsap.set(revSheet, { opacity: 1 });
    syncSheetAndPrinthead(revSheet, printhead, dims, {
      revealPx: startRevealPx,
      rx: 0,
      scale: 1,
      y: 0,
    });
  }
  if (printhead) gsap.set(printhead, { opacity: 0 });

  return dims;
}

export function buildArchivalSheetTimeline(
  root: HTMLDivElement,
  printheadLayer: HTMLDivElement,
  direction: ArchivalSheetDirection,
  dims: ArchivalSheetDims,
  onComplete: () => void,
): gsap.core.Timeline {
  const n = queryNodes(root);
  const printhead = queryPrinthead(printheadLayer);
  const vw = window.innerWidth;
  const isCompact = vw <= 768;

  if (direction === 'forward') {
    const startRx = isCompact ? 10 : 14;
    const startScale = isCompact ? 0.9 : 0.84;
    const startY = isCompact ? 26 : 42;
    const chromeEl = activeChromeEl;
    const proxy = {
      revealPx: Math.min(28, dims.visibleHeight * 0.06),
      rx: startRx,
      scale: startScale,
      y: startY,
    };

    const sync = () => {
      syncSheetAndPrinthead(dims.sheetEl, printhead, dims, proxy);
    };

    const tl = gsap.timeline({
      onUpdate: sync,
      onComplete: () => {
        releaseArchivalSheetEffects();
        onComplete();
      },
    });

    // Act I (0.00 -> 0.50s): Outgoing Systems settles calmly onto the drafting desk.
    // Act II (0.14 -> 0.50s): Registration datum draws across the real sheet top edge.
    // Act III (0.28 -> 1.12s): Real Resume sheet rises, tilts flat & unfolds with unclipped printhead.
    // Act IV (0.98 -> 1.42s): Datum & printhead retract; real Resume chrome bar settles cleanly.
    if (n.outgoing) {
      tl.to(
        n.outgoing,
        {
          scale: isCompact ? 0.9 : 0.86,
          yPercent: isCompact ? 2.5 : 3.5,
          rotateX: isCompact ? 2.5 : 4,
          transformPerspective: dims.perspective,
          opacity: 0.22,
          duration: 0.56,
          ease: 'power3.inOut',
        },
        0,
      );
    }
    if (n.frame) tl.to(n.frame, { opacity: 0.9, duration: 0.28, ease: 'power2.out' }, 0.02);
    if (n.dim) tl.to(n.dim, { opacity: 0.92, duration: 0.52, ease: 'power2.out' }, 0.06);
    if (n.datum) tl.to(n.datum, { scaleX: 1, opacity: 1, duration: 0.36, ease: 'power3.out' }, 0.14);
    if (dims.sheetEl) tl.to(dims.sheetEl, { opacity: 1, duration: 0.14, ease: 'power1.out' }, 0.28);
    if (printhead) tl.to(printhead, { opacity: 0.95, duration: 0.12, ease: 'power1.out' }, 0.28);

    tl.to(
      proxy,
      {
        revealPx: dims.visibleHeight,
        duration: 0.72,
        ease: 'power2.inOut',
      },
      0.3,
    )
      .to(
        proxy,
        {
          rx: 0,
          scale: 1,
          y: 0,
          duration: 0.82,
          ease: 'power3.out',
        },
        0.3,
      )
      // Open any below-fold portion cleanly once the printhead reaches the viewport edge.
      .to(
        proxy,
        {
          revealPx: dims.sheetHeight,
          duration: 0.18,
          ease: 'power1.out',
        },
        1.02,
      );

    if (n.datum) tl.to(n.datum, { opacity: 0, scaleX: 0.72, duration: 0.3, ease: 'power2.out' }, 0.96);
    if (printhead) tl.to(printhead, { opacity: 0, duration: 0.22, ease: 'power1.out' }, 0.98);
    if (chromeEl) tl.to(chromeEl, { opacity: 1, y: 0, duration: 0.36, ease: 'power2.out' }, 0.94);

    tl.to({}, { duration: 0.01 }, 1.42);
    return tl;
  }

  // Reverse (Resume -> Systems): retract the real Resume clone upward into the datum,
  // then lift the drafting desk revealing live Systems hall beneath.
  const startPx = Math.min(dims.sheetHeight, Math.max(200, window.innerHeight - dims.sheetTopVp));
  const endPx = Math.max(0, Math.min(dims.sheetHeight, Math.max(0, dims.navHeight - dims.sheetTopVp) + 18));
  const proxy = {
    revealPx: startPx,
    rx: 0,
    scale: 1,
    y: 0,
  };

  const sync = () => {
    syncSheetAndPrinthead(dims.sheetEl, printhead, dims, proxy);
  };

  const tl = gsap.timeline({
    onUpdate: sync,
    onComplete: () => {
      releaseArchivalSheetEffects();
      onComplete();
    },
  });

  if (dims.revChrome) {
    tl.to(dims.revChrome, { opacity: 0, y: -8, duration: 0.24, ease: 'power2.out' }, 0);
  }
  if (printhead) tl.to(printhead, { opacity: 0.92, duration: 0.12, ease: 'power1.out' }, 0.04);
  if (n.datum) tl.to(n.datum, { scaleX: 1, opacity: 0.95, duration: 0.28, ease: 'power3.out' }, 0.16);

  tl.to(
    proxy,
    {
      revealPx: endPx,
      duration: 0.68,
      ease: 'power2.inOut',
    },
    0.06,
  ).to(
    proxy,
    {
      rx: isCompact ? 9 : 12,
      scale: isCompact ? 0.91 : 0.86,
      y: isCompact ? 18 : 26,
      duration: 0.68,
      ease: 'power2.inOut',
    },
    0.06,
  );

  if (dims.sheetEl) tl.to(dims.sheetEl, { opacity: 0, duration: 0.18, ease: 'power1.out' }, 0.64);
  if (printhead) tl.to(printhead, { opacity: 0, duration: 0.16, ease: 'power1.out' }, 0.66);
  if (n.datum) tl.to(n.datum, { scaleX: 0, opacity: 0, duration: 0.28, ease: 'power2.in' }, 0.68);
  if (n.dim) tl.to(n.dim, { opacity: 0, duration: 0.54, ease: 'power2.out' }, 0.48);
  if (n.desk) tl.to(n.desk, { opacity: 0, duration: 0.56, ease: 'power2.out' }, 0.52);
  if (dims.incomingMain) tl.to(dims.incomingMain, { scale: 1, duration: 0.64, ease: 'power3.out' }, 0.52);

  tl.to({}, { duration: 0.01 }, 1.3);
  return tl;
}
