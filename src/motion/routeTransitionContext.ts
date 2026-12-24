import { createContext, useContext } from 'react';
import type { TransitionSignature } from './motionConfig';

export interface RouteTransitionContextValue {
  /** Active spatial signature for the most recent route change (null on initial mount / POP / hash-only). */
  activeSignature: TransitionSignature | null;
  /** True when the current pathname just arrived via a spatial portal that should suppress dimmed entrance fades. */
  suppressArrival: boolean;
}

export const RouteTransitionContext = createContext<RouteTransitionContextValue>({
  activeSignature: null,
  suppressArrival: false,
});

export function useRouteTransition(): RouteTransitionContextValue {
  return useContext(RouteTransitionContext);
}
