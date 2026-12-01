/**
 * Date Formatting Utility
 *
 * Formats ISO date strings into human-readable display format.
 * Used across Experience, Education, and Certificate pages.
 */

export function formatDate(dateString: string, locale = 'en-US'): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
  });
}

/**
 * Formats a date range (start — end) for experience/education entries.
 */
export function formatDateRange(
  startDate: string,
  endDate: string | null,
  current = false,
): string {
  const start = formatDate(startDate);
  const end = current ? 'Present' : endDate ? formatDate(endDate) : 'Present';
  return `${start} — ${end}`;
}
