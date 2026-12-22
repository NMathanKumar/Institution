/**
 * Utility Functions
 * Common utility functions for the Institution Portal
 */

/**
 * Conditionally join classNames together
 * @param classes - Classes to join
 * @returns Joined className string
 */
export function classNames(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Format error message for user display
 * @param error - Error object or string
 * @param defaultMessage - Fallback message if no error details
 * @returns User-friendly error message
 */
export function formatErrorMessage(error: unknown, defaultMessage = 'An error occurred'): string {
  if (typeof error === 'string') {
    return error;
  }

  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'object' && error !== null) {
    const err = error as Record<string, unknown>;
    if ('message' in err) {
      return String(err.message);
    }
  }

  return defaultMessage;
}

/**
 * Debounce a function
 * @param func - Function to debounce
 * @param delay - Delay in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;

  return function (...args: Parameters<T>) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}
