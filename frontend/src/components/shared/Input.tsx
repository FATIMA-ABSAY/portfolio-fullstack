/**
 * Input Component
 *
 * Reusable form input with label and error message support.
 * Used in contact forms and admin CRUD panels.
 * Styled with TailwindCSS for consistent form appearance.
 */

import { cn } from '@/utils/cn';
import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, className, id, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-text">
          {label}
        </label>
      )}
      <input
        id={id}
        className={cn(
          'border rounded bg-card px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent',
          error && 'border-red-500',
          className,
        )}
        {...props}
      />
      {error && <span className="text-sm text-red-500">{error}</span>}
    </div>
  );
}
