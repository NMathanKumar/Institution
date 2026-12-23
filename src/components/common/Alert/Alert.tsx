/**
 * Alert Component
 * In-page contextual feedback message with optional title and close button.
 * WCAG 2.1 AA with role="alert" for errors/warnings and role="status" for success/info.
 * Uses Tailwind CSS.
 */

import { Icon } from '@components/common/Icon';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

export interface AlertProps {
  id?: string;
  variant?: AlertVariant;
  role?: 'alert' | 'status' | 'region';
  'aria-label'?: string;
  title?: string;
  children: React.ReactNode;
  onClose?: () => void;
  closeable?: boolean;
  className?: string;
}

const iconMap: Record<AlertVariant, React.ReactNode> = {
  info: <Icon name="info" size={20} tone="inherit" />,
  success: <Icon name="check" size={20} tone="inherit" />,
  warning: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M10 2L2 16h16L10 2zm0 13a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm0-7a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1z" />
    </svg>
  ),
  error: <Icon name="close" size={20} tone="inherit" />,
};

const getAlertClasses = (variant: AlertVariant): string => {
  const variants: Record<AlertVariant, string> = {
    info: 'border-l-blue-500 bg-blue-50 text-slate-900',
    success: 'border-l-green-600 bg-green-50 text-slate-900',
    warning: 'border-l-amber-500 bg-amber-50 text-slate-900',
    error: 'border-l-red-600 bg-red-50 text-slate-900',
  };
  return variants[variant] || variants.info;
};

export const Alert: React.FC<AlertProps> = ({
  id,
  variant = 'info',
  role,
  'aria-label': ariaLabel,
  title,
  children,
  onClose,
  closeable = true,
  className = '',
}) => {
  const alertClasses = getAlertClasses(variant);
  const baseClasses = `flex gap-4 p-4 rounded-md border-l-4 bg-white text-sm leading-normal ${alertClasses}`;
  const resolvedRole = role ?? (variant === 'error' || variant === 'warning' ? 'alert' : 'status');

  return (
    <div
      id={id}
      role={resolvedRole}
      aria-label={ariaLabel}
      className={`${baseClasses} ${className}`}
      data-testid={`alert-${variant}`}
    >
      <div className="flex-shrink-0 flex items-start pt-0.5 w-5 h-5" aria-hidden="true">
        {iconMap[variant]}
      </div>
      <div className="flex-1 flex flex-col gap-1">
        {title && <h3 className="m-0 text-base font-semibold text-current">{title}</h3>}
        {typeof children === 'string' ? (
          <p className="m-0 text-current">{children}</p>
        ) : (
          <div className="text-current">{children}</div>
        )}
      </div>
      {closeable && (
        <button
          type="button"
          className="flex-shrink-0 bg-transparent border-none p-0 cursor-pointer text-inherit opacity-70 transition-opacity hover:opacity-100 flex items-center justify-center w-6 h-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary rounded"
          onClick={onClose}
          aria-label="Close alert"
        >
          <Icon name="close" size={16} tone="inherit" />
        </button>
      )}
    </div>
  );
};

export default Alert;
