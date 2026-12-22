/**
 * Input Component
 * Reusable input field component using Tailwind CSS
 * Follows IDP design system from Test Taker portal
 */

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: React.ReactNode;
  type?: string;
  name: string;
  value?: string | number;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  containerClassName?: string;
  labelAction?: React.ReactNode;
  endAdornment?: React.ReactNode;
  autoComplete?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  helperText,
  disabled = false,
  required = false,
  className = '',
  containerClassName = '',
  labelAction,
  endAdornment,
  autoComplete,
  ...props
}) => {
  const inputClasses = `w-full px-3.5 py-2.75 text-sm border rounded-lg font-sans transition-all ${
    endAdornment ? 'pr-14' : ''
  } ${
    error
      ? 'border-red-600 focus:outline-none focus:border-red-600 focus:ring-3 focus:ring-red-100'
      : `border-border-default focus:outline-none focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/[0.1]`
  } ${disabled ? 'bg-gray-100 cursor-not-allowed text-gray-600' : 'bg-white text-ink'} ${className}`;

  const errorId = error && name ? `${name}-error` : undefined;
  const helperId = helperText && name ? `${name}-helper` : undefined;
  const describedBy =
    [errorId, !error ? helperId : undefined].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`flex flex-col gap-1.5 mb-4 ${containerClassName}`.trim()}>
      {(label || labelAction) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label
              htmlFor={props.id || name}
              className="font-['Inter'] text-xs font-bold uppercase tracking-[0.66px] text-slate"
            >
              {label}
              {required && <span className="text-brand-primary ml-1">*</span>}
            </label>
          )}
          {labelAction}
        </div>
      )}
      <div className="relative">
        <input
          id={props.id || name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          className={inputClasses}
          autoComplete={autoComplete}
          {...props}
        />
        {endAdornment && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
            {endAdornment}
          </div>
        )}
      </div>
      {error && (
        <span id={errorId} className="text-xs text-red-600 mt-0.5" role="alert">
          {error}
        </span>
      )}
      {helperText && !error && (
        <span id={helperId} className="text-xs text-slate mt-0.5">
          {helperText}
        </span>
      )}
    </div>
  );
};

export default Input;
