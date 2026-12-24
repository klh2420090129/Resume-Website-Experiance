import gsap from 'gsap';
import type { StoneGateGeometry } from './stoneGateGeometry';

export type StoneGateDirection = 'forward' | 'reverse';

interface StoneGateNodes {
  zoomGroup: HTMLElement | null;
  wallLayer: HTMLElement | null;
  img: HTMLImageElement | null;
  valleyPlug: HTMLElement | null;
  valleyImg: HTMLImageElement | null;
  blueprintPlug: HTMLElement | null;
  archGlow: HTMLElement | null;
  reticle: HTMLElement | null;
  reticleTag: HTMLElement | null;
  identityEcho: HTMLElement | null;
  reverseAtmosphere: HTMLElement | null;
}

const CLEARANCE_PAD = 12;

/** Module-level registry ensures interrupted or unmounted transitions never strand hidden content. */
let activeSuppressedUnits: HTMLElement[] = [];

function queryStoneGateNodes(root: HTMLDivElement): StoneGateNodes {
  return {
    zoomGroup: root.querySelector('[data-sg="zoom"]'),
    wallLayer: root.querySelector('[data-sg="wall"]'),
    img: root.querySelector('img[data-sg="wall-img"]'),
    valleyPlug: root.querySelector('[data-sg="valley"]'),
    valleyImg: root.querySelector('img[data-sg="valley-img"]'),
    blueprintPlug: root.querySelector('[data-sg="blueprint"]'),
    archGlow: root.querySelector('[data-sg="glow"]'),
    reticle: root.querySelector('[data-sg="reticle"]'),
    reticleTag: root.querySelector('[data-sg="reticle-tag"]'),
    identityEcho: root.querySelector('[data-sg="echo"]'),
    reverseAtmosphere: root.querySelector('[data-sg="reverse-atmo"]'),
  };
}

function queryContentUnits(direction: StoneGateDirection): HTMLElement[] {
  if (direction === 'forward') {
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
  const hero = document.querySelector<HTMLElement>('[data-sg-unit="threshold-hero"]');
  return hero ? [hero] : [];
}

function getOpenApertureViewportRect(geometry: StoneGateGeometry, scale: number) {
  const { originX, originY, navHeight, door } = geometry;
  return {
    left: originX + (door.left - originX) * scale,
    right: originX + (door.right - originX) * scale,
    top: navHeight + originY + (door.top - originY) * scale,
    bottom: navHeight + originY + (door.bottom - originY) * scale,
  };
}

function isElementClearedByAperture(
  el: HTMLElement,
  aperture: { left: number; right: number; top: number; bottom: number },
  geometry: StoneGateGeometry,
): boolean {
  const r = el.getBoundingClientRect();
  // Completely off-screen below fold: leave alone so scroll choreography handles it cleanly.
  if (r.top >= geometry.viewportHeight - 4 || r.width < 1 || r.height < 1) {
    return true;
  }

  const visLeft = Math.max(0, r.left);
  const visRight = Math.min(geometry.viewportWidth, r.right);
  const visTop = Math.max(geometry.navHeight, r.top);
  const visBottom = Math.min(geometry.viewportHeight, r.bottom);

  return (
    aperture.left <= visLeft - CLEARANCE_PAD &&
    aperture.right >= visRight + CLEARANCE_PAD &&
    aperture.top <= visTop - CLEARANCE_PAD &&
    aperture.bottom >= visBottom + CLEARANCE_PAD
  );
}

/**
 * Releases every semantic content unit suppressed by an active/interrupted Stone Gate transition.
 */
export function releaseSuppressedContent(): void {
  if (activeSuppressedUnits.length === 0) return;
  const units = activeSuppressedUnits;
  activeSuppressedUnits = [];
  units.forEach((el) => {
    el.removeAttribute('data-sg-suppressed');
    gsap.killTweensOf(el);
    gsap.set(el, { clearProps: 'opacity,transform' });
  });
}

/**
 * Applies exact measured cover-fit geometry synchronously so Frame 0 matches
 * ThresholdPage pixel-for-pixel across desktop, tablet, and portrait mobile,
 * and suppresses destination semantic content so no text is sliced by the aperture.
 */
export function prepareStoneGateFrame(
  root: HTMLDivElement | null,
  geometry: StoneGateGeometry,
  direction: StoneGateDirection,
): void {
  // Always clear any units from a prior interrupted transition before suppressing new ones.
  releaseSuppressedContent();
  if (!root) return;

  const {
    zoomGroup,
    wallLayer,
    img,
    valleyPlug,
    valleyImg,
    blueprintPlug,
    archGlow,
    reticle,
    reticleTag,
    identityEcho,
    reverseAtmosphere,
  } = queryStoneGateNodes(root);

  if (
    !zoomGroup ||
    !wallLayer ||
    !img ||
    !valleyPlug ||
    !valleyImg ||
    !blueprintPlug ||
    !archGlow ||
    !reticle ||
    !reticleTag ||
    !identityEcho ||
    !reverseAtmosphere
  ) {
    return;
  }

  const objPos = `${(geometry.objectPositionX * 100).toFixed(2)}% ${(geometry.objectPositionY * 100).toFixed(2)}%`;
  const cxPct = `${((geometry.originX / geometry.viewportWidth) * 100).toFixed(2)}%`;
  const cyPct = `${((geometry.originY / geometry.stageHeight) * 100).toFixed(2)}%`;

  // Anchor overlay strictly below the sticky PersistentNav so navigation stays visible & interactive.
  root.style.top = `${geometry.navHeight}px`;
  root.style.setProperty('--door-cx', cxPct);
  root.style.setProperty('--door-cy', cyPct);

  img.style.objectPosition = objPos;
  img.style.opacity = String(geometry.imageOpacity);
  valleyImg.style.objectPosition = objPos;
  valleyImg.style.opacity = String(geometry.imageOpacity);

  // Align the surveyor reticle directly to the visible Stone Gate opening on every aspect ratio.
  const isPortraitClipped = geometry.door.right > geometry.viewportWidth + 2;
  const reticleLeft = isPortraitClipped ? geometry.visibleDoor.left : geometry.door.left;
  const reticleTop = geometry.visibleDoor.top;
  const reticleWidth = isPortraitClipped
    ? Math.max(40, geometry.visibleDoor.width)
    : geometry.door.width;
  const reticleHeight = geometry.visibleDoor.height;

  reticle.style.left = `${reticleLeft.toFixed(1)}px`;
  reticle.style.top = `${reticleTop.toFixed(1)}px`;
  reticle.style.width = `${reticleWidth.toFixed(1)}px`;
  reticle.style.height = `${reticleHeight.toFixed(1)}px`;
  reticleTag.textContent = direction === 'forward' ? 'GATE // → SYSTEMS' : 'SYSTEMS // ← GATE';

  // Both wall cutout and zoom scale share the exact doorway center origin.
  wallLayer.style.clipPath = geometry.cutoutPolygon;
  valleyPlug.style.clipPath = geometry.doorInsetClip;
  blueprintPlug.style.clipPath = geometry.doorInsetClip;

  gsap.set(root, { visibility: 'visible', opacity: 1 });
  gsap.set(zoomGroup, {
    transformOrigin: `${geometry.originX.toFixed(1)}px ${geometry.originY.toFixed(1)}px`,
  });

  // Environment-first, content-second: hide semantic destination units synchronously on Frame 0
  // before the moving stone wall can intersect their text or button bounds.
  const units = queryContentUnits(direction);
  activeSuppressedUnits = units;

  if (direction === 'forward') {
    const startAperture = getOpenApertureViewportRect(geometry, 1);
    units.forEach((el) => {
      if (isElementClearedByAperture(el, startAperture, geometry)) {
        // Off-screen below fold (or already 100% clear inside resting arch): keep natural state.
        el.removeAttribute('data-sg-suppressed');
        gsap.set(el, { clearProps: 'opacity,transform' });
      } else {
        el.setAttribute('data-sg-suppressed', 'true');
        gsap.set(el, { opacity: 0, y: 10 });
      }
    });

    gsap.set(zoomGroup, { scale: 1, opacity: 1 });
    gsap.set(wallLayer, { opacity: 1 });
    gsap.set(valleyPlug, { opacity: 1 });
    gsap.set(blueprintPlug, { opacity: 0 });
    gsap.set(archGlow, { opacity: 0 });
    gsap.set(reticle, { opacity: 0.28, scale: 1.04 });
    gsap.set(identityEcho, { opacity: 1, x: 0, scale: 1 });
    gsap.set(reverseAtmosphere, { opacity: 0 });
  } else {
    // Reverse: keep Threshold typography/actions suppressed until the returning stone frame clears them.
    units.forEach((el) => {
      el.setAttribute('data-sg-suppressed', 'true');
      gsap.set(el, { opacity: 0, y: 10 });
    });

    gsap.set(zoomGroup, { scale: geometry.requiredScale, opacity: 0.92 });
    gsap.set(wallLayer, { opacity: 1 });
    gsap.set(valleyPlug, { opacity: 0 });
    gsap.set(blueprintPlug, { opacity: 0.28 });
    gsap.set(archGlow, { opacity: 0.25 });
    gsap.set(reticle, { opacity: 0.72, scale: 1 });
    gsap.set(identityEcho, { opacity: 0, x: -32, scale: 0.97 });
    gsap.set(reverseAtmosphere, { opacity: 0.52 });
  }
}

export function resetStoneGateOverlay(root: HTMLDivElement | null): void {
  releaseSuppressedContent();
  if (!root) return;
  const n = queryStoneGateNodes(root);
  gsap.set(root, { visibility: 'hidden', clearProps: 'opacity' });
  const nodes = [
    n.zoomGroup,
    n.wallLayer,
    n.valleyPlug,
    n.blueprintPlug,
    n.archGlow,
    n.reticle,
    n.identityEcho,
    n.reverseAtmosphere,
  ].filter(Boolean);
  if (nodes.length > 0) {
    gsap.set(nodes, {
      clearProps: 'transform,opacity,clipPath,transformOrigin',
    });
  }
}

export function buildStoneGateTimeline(
  root: HTMLDivElement,
  geometry: StoneGateGeometry,
  direction: StoneGateDirection,
  onComplete: () => void,
): gsap.core.Timeline {
  const {
    zoomGroup,
    wallLayer,
    valleyPlug,
    blueprintPlug,
    archGlow,
    reticle,
    identityEcho,
    reverseAtmosphere,
  } = queryStoneGateNodes(root);

  const units = activeSuppressedUnits.slice();
  const revealed = new Set<HTMLElement>();

  // Record elements that were already left visible (e.g. off-screen below fold) so we don't re-tween them.
  units.forEach((el) => {
    if (Number.parseFloat(window.getComputedStyle(el).opacity) >= 0.99) {
      revealed.add(el);
    }
  });

  const revealUnit = (el: HTMLElement, duration = 0.28) => {
    if (revealed.has(el)) return;
    revealed.add(el);
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const tl = gsap.timeline({
    onUpdate: () => {
      if (direction !== 'forward' || !zoomGroup) return;
      const currentScale = Number(gsap.getProperty(zoomGroup, 'scale')) || 1;
      const wallOpacity = wallLayer ? Number(gsap.getProperty(wallLayer, 'opacity')) : 0;
      const aperture = getOpenApertureViewportRect(geometry, currentScale);

      // Reveal each complete semantic unit the moment the moving aperture clears its full visible bounds
      // (or once the occluding stone wall has nearly dissolved out).
      units.forEach((el) => {
        if (revealed.has(el)) return;
        if (wallOpacity <= 0.14 || isElementClearedByAperture(el, aperture, geometry)) {
          revealUnit(el, 0.26);
        }
      });
    },
    onComplete: () => {
      releaseSuppressedContent();
      onComplete();
    },
  });

  if (direction === 'forward') {
    tl.to(reticle, { opacity: 1, scale: 1, duration: 0.28, ease: 'power3.out' }, 0)
      .to(archGlow, { opacity: 0.85, duration: 0.24, ease: 'power2.out' }, 0.02)
      // Departing Threshold copy exits completely before the zooming wall expands across its space.
      .to(
        identityEcho,
        { x: -46, scale: 0.96, opacity: 0, duration: 0.26, ease: 'power2.in' },
        0.02,
      )
      .to(valleyPlug, { opacity: 0, duration: 0.3, ease: 'power2.inOut' }, 0.08)
      .to(
        zoomGroup,
        {
          scale: geometry.requiredScale,
          duration: 0.86,
          ease: 'power3.inOut',
        },
        0.22,
      )
      .to(archGlow, { opacity: 0, duration: 0.42, ease: 'power2.in' }, 0.34)
      .to(reticle, { opacity: 0, duration: 0.24, ease: 'power2.in' }, 0.68)
      .to(wallLayer, { opacity: 0, duration: 0.2, ease: 'power1.out' }, 0.88)
      // Hold slightly so the final eased content opacity fade finishes cleanly before clearProps.
      .to({}, { duration: 0.01 }, 1.24);
  } else {
    tl.to(reverseAtmosphere, { opacity: 0.72, duration: 0.22, ease: 'power2.out' }, 0)
      .to(blueprintPlug, { opacity: 0.42, duration: 0.22, ease: 'power2.out' }, 0)
      .to(
        zoomGroup,
        {
          scale: 1,
          opacity: 1,
          duration: 0.82,
          ease: 'power3.inOut',
        },
        0.04,
      )
      .to(reverseAtmosphere, { opacity: 0, duration: 0.4, ease: 'power2.out' }, 0.46)
      .to(blueprintPlug, { opacity: 0, duration: 0.26, ease: 'power2.out' }, 0.56)
      .to(valleyPlug, { opacity: 0.96, duration: 0.24, ease: 'power2.out' }, 0.56)
      .to(archGlow, { opacity: 0.55, duration: 0.22, ease: 'power2.out' }, 0.44)
      .to(archGlow, { opacity: 0, duration: 0.22, ease: 'power2.out' }, 0.7)
      .to(reticle, { opacity: 0, duration: 0.24, ease: 'power2.out' }, 0.7)
      .to(wallLayer, { opacity: 0, duration: 0.22, ease: 'power1.out' }, 0.8)
      .to(valleyPlug, { opacity: 0, duration: 0.22, ease: 'power1.out' }, 0.8);

    // Reveal the complete Threshold content group smoothly only after the stone pillars
    // have seated at resting position and stopped obstructing the typography/buttons.
    units.forEach((el) => {
      tl.to(
        el,
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: 'power2.out',
        },
        0.84,
      );
    });
  }

  return tl;
}
