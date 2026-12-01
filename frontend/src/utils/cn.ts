/**
 * Class Name Utility
 *
 * Merges CSS class names conditionally.
 * Useful for combining TailwindCSS classes with dynamic states.
 * Usage: cn('base-class', isActive && 'active-class')
 */

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
