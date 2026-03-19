// lib/utils.ts

/** Fire a short haptic pulse on supported mobile devices. */
export function haptic(ms = 10) {
  if (typeof window !== "undefined" && window.navigator?.vibrate) {
    window.navigator.vibrate(ms);
  }
}

/** Clamp a number between min and max. */
export function clamp(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max);
}

/** Linear interpolation. */
export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
