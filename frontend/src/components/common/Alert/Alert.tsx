/**
 * Alert Component
 * Reusable alert/notification component
 * Follows IDP design system
 */

export type AlertVariant = 'success' | 'error' | 'warning' | 'info';

export interface AlertProps {
  children: React.ReactNode;
  variant?: AlertVariant;
  className?: string;
  onClose?: () => void;
  role?: 'alert' | 'status';
}

const getVariantClasses = (variant: AlertVariant): string => {
  const variants: Record<AlertVariant, string> = {
    success: 'bg-surface-success-light border-l-4 border-success text-success',
    error: 'bg-surface-error-light border-l-4 border-error text-error',
    warning: 'bg-surface-warning-light border-l-4 border-warning text-warning',
    info: 'bg-surface-info-light border-l-4 border-info text-info',
  };
  return variants[variant] || variants.info;
};

export const Alert: React.FC<AlertProps> = ({
  children,
  variant = 'info',
  className = '',
  onClose,
  role = 'alert',
}) => {
  return (
    <div
      className={`flex items-start justify-between p-4 rounded-md ${getVariantClasses(variant)} ${className}`}
      role={role}
    >
      <div className="flex-1">{children}</div>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-2 text-current hover:opacity-70 transition-opacity"
          aria-label="Close alert"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default Alert;
