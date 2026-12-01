/**
 * Loading Spinner Component
 *
 * Animated loading indicator displayed during async operations.
 * Used while fetching data from the API or submitting forms.
 * Centers itself within its parent container.
 */

export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-accent" />
    </div>
  );
}
