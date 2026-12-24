import type { NavigationType } from 'react-router-dom';

export type PortfolioEnvironment = 'threshold' | 'systems' | 'dossier' | 'perspectives' | 'resume';

export type TransitionSignature =
  | 'stone-gate-forward'
  | 'stone-gate-reverse'
  | 'world-cross-forward'
  | 'world-cross-reverse'
  | 'archival-sheet-forward'
  | 'archival-sheet-reverse'
  | 'gate-to-blueprint'
  | 'gate-to-horizon'
  | 'world-cross-to-perspectives'
  | 'world-cross-to-systems'
  | 'desk-settle'
  | 'sheet-to-hall'
  | 'corridor-forward'
  | 'corridor-backward'
  | 'return-to-gate'
  | 'pop-pulse';

export interface RouteMeta {
  env: PortfolioEnvironment;
  pathname: string;
  dossierIndex: number;
}

export interface TransitionSpec {
  signature: TransitionSignature;
  duration: number;
  direction: 1 | -1;
  primaryColor: string;
  secondaryColor: string;
  washColor: string;
  washOpacity: number;
  axis: 'horizontal' | 'vertical' | 'split';
}

export const MOTION_DURATION = {
  micro: 0.16,
  ui: 0.24,
  editorial: 0.56,
  entrance: 0.72,
  contemplative: 0.92,
  document: 0.48,
} as const;

export const MOTION_EASE = {
  instrument: 'power3.out',
  contemplative: 'power2.out',
  document: 'power2.out',
  curtain: 'expo.out',
} as const;

const DOSSIER_SLUGS = [
  'form-to-flow',
  'hazardous-cargo-freight',
  'trustseal',
  'ldw-lka-simulator',
  'codeflow',
  'threeaddrgen',
];

export function isReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointer(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

export function getRouteMeta(pathname: string): RouteMeta {
  if (pathname === '/perspectives' || pathname.startsWith('/perspectives/')) {
    return { env: 'perspectives', pathname, dossierIndex: -1 };
  }
  if (pathname === '/resume' || pathname.startsWith('/resume/')) {
    return { env: 'resume', pathname, dossierIndex: -1 };
  }
  if (pathname === '/systems') {
    return { env: 'systems', pathname, dossierIndex: -1 };
  }
  if (pathname.startsWith('/systems/')) {
    const rawSlug = pathname.slice('/systems/'.length).split('/')[0];
    const normalized = rawSlug === 'ldw-lka' ? 'ldw-lka-simulator' : rawSlug;
    return {
      env: 'dossier',
      pathname,
      dossierIndex: DOSSIER_SLUGS.indexOf(normalized),
    };
  }
  return { env: 'threshold', pathname, dossierIndex: -1 };
}

function getEnvAccent(env: PortfolioEnvironment): string {
  switch (env) {
    case 'perspectives':
      return '#C62836';
    case 'resume':
      return '#006B8F';
    case 'systems':
    case 'dossier':
      return '#00B8E6';
    case 'threshold':
    default:
      return '#DCE1E8';
  }
}

export function getTransitionSpec(
  from: RouteMeta,
  to: RouteMeta,
  navigationType: NavigationType,
): TransitionSpec {
  // Back/Forward history navigation gets a restrained hairline pulse so scroll restoration feels instantaneous.
  if (navigationType === 'POP') {
    return {
      signature: 'pop-pulse',
      duration: 0.24,
      direction: -1,
      primaryColor: getEnvAccent(to.env),
      secondaryColor: getEnvAccent(from.env),
      washColor: '#090A0D',
      washOpacity: 0,
      axis: 'horizontal',
    };
  }

  // Threshold -> Systems (Prototype A: Stone Gate Aperture)
  if (from.env === 'threshold' && to.env === 'systems') {
    return {
      signature: 'stone-gate-forward',
      duration: 1.12,
      direction: 1,
      primaryColor: '#00B8E6',
      secondaryColor: '#DCE1E8',
      washColor: '#060709',
      washOpacity: 0,
      axis: 'horizontal',
    };
  }

  // Systems -> Threshold (Prototype A Reverse: intentional closing Stone Gate)
  if (from.env === 'systems' && to.env === 'threshold') {
    return {
      signature: 'stone-gate-reverse',
      duration: 1.04,
      direction: -1,
      primaryColor: '#00B8E6',
      secondaryColor: '#DCE1E8',
      washColor: '#090A0D',
      washOpacity: 0,
      axis: 'horizontal',
    };
  }

  // Threshold -> Dossier direct link
  if (from.env === 'threshold' && to.env === 'dossier') {
    return {
      signature: 'gate-to-blueprint',
      duration: 0.46,
      direction: 1,
      primaryColor: '#00B8E6',
      secondaryColor: '#DCE1E8',
      washColor: '#060709',
      washOpacity: 0.42,
      axis: 'horizontal',
    };
  }

  // Threshold -> Perspectives
  if (from.env === 'threshold' && to.env === 'perspectives') {
    return {
      signature: 'gate-to-horizon',
      duration: 0.62,
      direction: 1,
      primaryColor: '#C62836',
      secondaryColor: '#DCE1E8',
      washColor: '#090A0D',
      washOpacity: 0.52,
      axis: 'split',
    };
  }

  // Systems / Dossier <-> Perspectives (D6.1-B2: Dimensional World Cross)
  if ((from.env === 'systems' || from.env === 'dossier') && to.env === 'perspectives') {
    return {
      signature: 'world-cross-forward',
      duration: 1.44,
      direction: 1,
      primaryColor: '#C62836',
      secondaryColor: '#00B8E6',
      washColor: '#090A0D',
      washOpacity: 0,
      axis: 'split',
    };
  }

  if (from.env === 'perspectives' && (to.env === 'systems' || to.env === 'dossier')) {
    return {
      signature: 'world-cross-reverse',
      duration: 1.38,
      direction: -1,
      primaryColor: '#00B8E6',
      secondaryColor: '#C62836',
      washColor: '#060709',
      washOpacity: 0,
      axis: 'horizontal',
    };
  }

  // Systems / Dossier <-> Resume (D6.1-B3: Drafting to Archival Sheet)
  if ((from.env === 'systems' || from.env === 'dossier') && to.env === 'resume') {
    return {
      signature: 'archival-sheet-forward',
      duration: 1.42,
      direction: 1,
      primaryColor: '#006B8F',
      secondaryColor: '#00B8E6',
      washColor: '#F6F5F1',
      washOpacity: 0,
      axis: 'vertical',
    };
  }

  if (from.env === 'resume' && (to.env === 'systems' || to.env === 'dossier')) {
    return {
      signature: 'archival-sheet-reverse',
      duration: 1.3,
      direction: -1,
      primaryColor: '#00B8E6',
      secondaryColor: '#006B8F',
      washColor: '#060709',
      washOpacity: 0,
      axis: 'vertical',
    };
  }

  // Any -> Resume (desk settle)
  if (to.env === 'resume') {
    return {
      signature: 'desk-settle',
      duration: 0.42,
      direction: 1,
      primaryColor: '#006B8F',
      secondaryColor: '#00B8E6',
      washColor: '#F6F5F1',
      washOpacity: 0.14,
      axis: 'vertical',
    };
  }

  // Resume -> Systems / Dossier (slate retreat)
  if (from.env === 'resume' && (to.env === 'systems' || to.env === 'dossier')) {
    return {
      signature: 'sheet-to-hall',
      duration: 0.4,
      direction: -1,
      primaryColor: '#00B8E6',
      secondaryColor: '#006B8F',
      washColor: '#060709',
      washOpacity: 0.38,
      axis: 'vertical',
    };
  }

  // Systems <-> Dossier or Dossier <-> Dossier
  if (
    (from.env === 'systems' && to.env === 'dossier') ||
    (from.env === 'dossier' && to.env === 'systems') ||
    (from.env === 'dossier' && to.env === 'dossier')
  ) {
    const forward =
      from.env === 'systems' ||
      (from.env === 'dossier' &&
        to.env === 'dossier' &&
        to.dossierIndex >= from.dossierIndex);

    return {
      signature: forward ? 'corridor-forward' : 'corridor-backward',
      duration: 0.34,
      direction: forward ? 1 : -1,
      primaryColor: '#00B8E6',
      secondaryColor: '#00B8E6',
      washColor: '#060709',
      washOpacity: 0.24,
      axis: 'horizontal',
    };
  }

  // Any -> Threshold (return to stone gate)
  return {
    signature: 'return-to-gate',
    duration: 0.48,
    direction: -1,
    primaryColor: '#DCE1E8',
    secondaryColor: getEnvAccent(from.env),
    washColor: '#090A0D',
    washOpacity: 0.4,
    axis: 'split',
  };
}
