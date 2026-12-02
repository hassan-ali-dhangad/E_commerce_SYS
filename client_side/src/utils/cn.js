/**
 * Merge conditional CSS class names cleanly.
 * @param {...(string | false | null | undefined | Array)} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes.flat().filter(Boolean).join(' ');
}
