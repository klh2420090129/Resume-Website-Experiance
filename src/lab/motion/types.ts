import type { ComponentType } from 'react';

export type PlaybackState = 'idle' | 'playing' | 'paused';

export interface ExperimentProps {
  playback: PlaybackState;
  resetToken: number;
  reducedMotion: boolean;
  onPlaybackChange?: (next: PlaybackState) => void;
}

export interface ExperimentMeta {
  id: string;
  title: string;
  category: string;
  engine: string;
  description: string;
  intendedUse: string;
  fallback: string;
  limitations: string;
  component: ComponentType<ExperimentProps>;
}
