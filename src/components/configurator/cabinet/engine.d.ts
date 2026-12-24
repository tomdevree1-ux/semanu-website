import type { CabinetStrings } from './strings';

export type CabinetHandle = {
  /** Pauses or resumes the render loop. */
  run: (on: boolean) => void;
  destroy: () => void;
};

export function mountCabinet(
  root: ShadowRoot,
  options: { TX: CabinetStrings; css: string; contactHref: string; THREE: unknown; OrbitControls: unknown },
): CabinetHandle;
