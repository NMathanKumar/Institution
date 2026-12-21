/**
 * Card Component
 * Reusable card component with shadow and styling
 * Follows IDP design system
 */

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  role?: string;
  'aria-label'?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  role,
  'aria-label': ariaLabel,
}) => {
  return (
    <div
      className={`bg-surface rounded-md shadow-card p-6 transition-shadow hover:shadow-card-hover ${className}`}
      onClick={onClick}
      role={role}
      aria-label={ariaLabel}
    >
      {children}
    </div>
  );
};

export default Card;
