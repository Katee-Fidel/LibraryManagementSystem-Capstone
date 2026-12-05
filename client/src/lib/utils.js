import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Deterministic "book cloth" spine colour for a genre, so a title always
 * shows the same spine. Grounded in classic hardcover binding colours.
 */
const SPINES = ['#7B2D26', '#0E5C4A', '#15233B', '#C98A1B', '#4A3B6B', '#2C5F7C'];

export function spineColor(key) {
  const s = String(key ?? '');
  let hash = 0;
  for (let i = 0; i < s.length; i += 1) {
    hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
  }
  return SPINES[hash % SPINES.length];
}
