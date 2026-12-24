import { assetUrl } from '../utils/assetUrl';

export const STONE_GATE_IMAGE = {
  src: assetUrl('assets/threshold/threshold-env-bg.webp'),
  naturalWidth: 1920,
  naturalHeight: 1080,
  /**
   * Measured normalized bounds of the inner Stone Gate doorway opening
   * inside threshold-env-bg.webp (1920x1080), verified via luminance profiling
   * across left/right stone pillars, lintel bottom, and stone path floor.
   */
  doorNorm: {
    left: 0.614,
    right: 0.836,
    top: 0.252,
    bottom: 0.742,
  },
} as const;

export interface RectBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

export interface StoneGateGeometry {
  viewportWidth: number;
  viewportHeight: number;
  navHeight: number;
  stageHeight: number;
  objectPositionX: number;
  objectPositionY: number;
  imageOpacity: number;
  parallaxBleedY: number;
  renderedImage: RectBox;
  /** Exact rendered doorway rectangle in stage coordinates (may extend past right edge on portrait). */
  door: RectBox;
  /** Doorway rectangle clamped to the visible stage bounds [0..vw, 0..stageHeight]. */
  visibleDoor: RectBox;
  /** Zoom origin in stage pixels anchored to the true physical doorway center. */
  originX: number;
  originY: number;
  /** Exact minimum scale guaranteeing the expanding cutout hole clears all 4 stage corners. */
  requiredScale: number;
  /** CSS polygon(evenodd, ...) string cutting a transparent hole through the Stone Gate image. */
  cutoutPolygon: string;
  /** CSS clip-path inset matching the doorway for the inner mountain valley / blueprint plug. */
  doorInsetClip: string;
}

export interface CoverOptions {
  viewportWidth: number;
  viewportHeight: number;
  navHeight?: number;
  objectPositionX?: number;
  objectPositionY?: number;
  imageOpacity?: number;
  isMobileLayout?: boolean;
}

/**
 * Pure cover-fit coordinate solver mirroring CSS `object-fit: cover` and
 * ThresholdPage.module.css `.envParallax` (`inset: -4% 0`) across any aspect ratio.
 */
export function computeStoneGateGeometry(options: CoverOptions): StoneGateGeometry {
  const vw = Math.max(1, options.viewportWidth);
  const vh = Math.max(1, options.viewportHeight);
  const mobile = options.isMobileLayout ?? vw <= 768;
  const defaultNav = mobile ? 56 : 58;
  const navHeight = Math.max(0, options.navHeight ?? defaultNav);
  const stageHeight = Math.max(240, vh - navHeight);

  // Mirror ThresholdPage.module.css exact responsive object-position and opacity.
  const objectPositionX = options.objectPositionX ?? (mobile ? 0.62 : 0.64);
  const objectPositionY = options.objectPositionY ?? (mobile ? 0.38 : 0.48);
  const imageOpacity = options.imageOpacity ?? (mobile ? 0.78 : 0.84);

  // Mirror `.envParallax { inset: -4% 0; }` vertically inside `.stage`.
  const parallaxBleedY = stageHeight * 0.04;
  const containerW = vw;
  const containerH = stageHeight + parallaxBleedY * 2;
  const containerTop = -parallaxBleedY;

  const imgRatio = STONE_GATE_IMAGE.naturalWidth / STONE_GATE_IMAGE.naturalHeight;
  const boxRatio = containerW / containerH;

  let renderW: number;
  let renderH: number;
  if (boxRatio > imgRatio) {
    renderW = containerW;
    renderH = containerW / imgRatio;
  } else {
    renderH = containerH;
    renderW = containerH * imgRatio;
  }

  const offsetX = (containerW - renderW) * objectPositionX;
  const offsetY = containerTop + (containerH - renderH) * objectPositionY;

  const { left: nl, right: nr, top: nt, bottom: nb } = STONE_GATE_IMAGE.doorNorm;
  const doorLeft = offsetX + nl * renderW;
  const doorRight = offsetX + nr * renderW;
  const doorTop = offsetY + nt * renderH;
  const doorBottom = offsetY + nb * renderH;

  const door: RectBox = {
    left: doorLeft,
    top: doorTop,
    right: doorRight,
    bottom: doorBottom,
    width: Math.max(1, doorRight - doorLeft),
    height: Math.max(1, doorBottom - doorTop),
  };

  const vl = Math.max(0, Math.min(vw, doorLeft));
  const vr = Math.max(vl + 1, Math.min(vw, doorRight));
  const vt = Math.max(0, Math.min(stageHeight, doorTop));
  const vb = Math.max(vt + 1, Math.min(stageHeight, doorBottom));

  const visibleDoor: RectBox = {
    left: vl,
    top: vt,
    right: vr,
    bottom: vb,
    width: vr - vl,
    height: vb - vt,
  };

  // True doorway center keeps the scale anchored to the actual stone pillars.
  const originX = (doorLeft + doorRight) / 2;
  const originY = (doorTop + doorBottom) / 2;

  const halfLeft = Math.max(1, originX - doorLeft);
  const halfRight = Math.max(1, doorRight - originX);
  const halfTop = Math.max(1, originY - doorTop);
  const halfBottom = Math.max(1, doorBottom - originY);

  const reqX = Math.max(
    originX > 0 ? originX / halfLeft : 1,
    vw > originX ? (vw - originX) / halfRight : 1,
  );
  const reqY = Math.max(
    originY > 0 ? originY / halfTop : 1,
    stageHeight > originY ? (stageHeight - originY) / halfBottom : 1,
  );

  // Add a 10% clearance margin so every outer pixel of the stone wall clears the viewport.
  const requiredScale = Math.max(2.4, Math.max(reqX, reqY) * 1.1);

  const cutoutPolygon = `polygon(evenodd, 0px 0px, ${vw}px 0px, ${vw}px ${stageHeight}px, 0px ${stageHeight}px, 0px 0px, ${doorLeft.toFixed(1)}px ${doorTop.toFixed(1)}px, ${doorLeft.toFixed(1)}px ${doorBottom.toFixed(1)}px, ${doorRight.toFixed(1)}px ${doorBottom.toFixed(1)}px, ${doorRight.toFixed(1)}px ${doorTop.toFixed(1)}px, ${doorLeft.toFixed(1)}px ${doorTop.toFixed(1)}px)`;

  const insetTop = Math.max(0, doorTop);
  const insetRight = Math.max(0, vw - doorRight);
  const insetBottom = Math.max(0, stageHeight - doorBottom);
  const insetLeft = Math.max(0, doorLeft);
  const doorInsetClip = `inset(${insetTop.toFixed(1)}px ${insetRight.toFixed(1)}px ${insetBottom.toFixed(1)}px ${insetLeft.toFixed(1)}px)`;

  return {
    viewportWidth: vw,
    viewportHeight: vh,
    navHeight,
    stageHeight,
    objectPositionX,
    objectPositionY,
    imageOpacity,
    parallaxBleedY,
    renderedImage: {
      left: offsetX,
      top: offsetY,
      right: offsetX + renderW,
      bottom: offsetY + renderH,
      width: renderW,
      height: renderH,
    },
    door,
    visibleDoor,
    originX,
    originY,
    requiredScale,
    cutoutPolygon,
    doorInsetClip,
  };
}

/**
 * Reads live PersistentNav height and Threshold object-position when available,
 * ensuring exact frame-0 alignment with the real Threshold page.
 */
export function measureLiveStoneGateOptions(): CoverOptions {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isMobileLayout = vw <= 768;
  const nav = document.querySelector('nav');
  const navHeight = nav ? Math.round(nav.getBoundingClientRect().height) : isMobileLayout ? 56 : 58;

  const envImg = document.querySelector<HTMLImageElement>('img[data-beat="env-image"]');
  if (!envImg) {
    return { viewportWidth: vw, viewportHeight: vh, navHeight, isMobileLayout };
  }

  const cs = window.getComputedStyle(envImg);
  const [rawX = '', rawY = ''] = cs.objectPosition.split(/\s+/);
  const parsedX = rawX.endsWith('%') ? Number.parseFloat(rawX) / 100 : Number.NaN;
  const parsedY = rawY.endsWith('%') ? Number.parseFloat(rawY) / 100 : Number.NaN;
  const parsedOp = Number.parseFloat(cs.opacity);

  return {
    viewportWidth: vw,
    viewportHeight: vh,
    navHeight,
    isMobileLayout,
    objectPositionX: Number.isFinite(parsedX) ? parsedX : undefined,
    objectPositionY: Number.isFinite(parsedY) ? parsedY : undefined,
    imageOpacity: Number.isFinite(parsedOp) && parsedOp > 0.35 ? parsedOp : undefined,
  };
}
