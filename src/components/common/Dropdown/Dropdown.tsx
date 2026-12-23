/**
 * Dropdown Component
 * Accessible select component using native <select> styled with Tailwind CSS
 * to match Input and the Institution design system. WCAG 2.1 AA.
 */

export interface Option {
  label: string;
  value: string;
}

export interface DropdownProps extends Omit<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  'onChange'
> {
  label?: React.ReactNode;
  name: string;
  options?: Option[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  containerClassName?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
  label,
  name,
  options = [],
  value,
  onChange,
  placeholder,
  error,
  helperText,
  disabled = false,
  required = false,
  className = '',
  containerClassName = '',
  ...props
}) => {
  const selectId = props.id || name;
  const errorId = error && name ? `${name}-error` : undefined;
  const helperId = helperText && name ? `${name}-helper` : undefined;
  const describedBy =
    [errorId, !error ? helperId : undefined].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`flex flex-col gap-1.5 mb-4 ${containerClassName}`.trim()}>
      {label && (
        <label
          htmlFor={selectId}
          className="font-['Inter'] text-xs font-bold uppercase tracking-[0.66px] text-slate"
        >
          {label}
          {required && <span className="text-brand-primary ml-1">*</span>}
        </label>
      )}
      <div className="relative inline-block w-full">
        <select
          id={selectId}
          name={name}
          value={value ?? ''}
          onChange={(e) => onChange?.(e.target.value)}
          disabled={disabled}
          required={required}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          className={`idp-select w-full px-3.5 py-2.75 text-sm font-sans border rounded-lg cursor-pointer transition-all pr-10 appearance-none bg-no-repeat bg-right ${
            value ? 'text-ink' : 'text-slate'
          } ${
            error
              ? 'border-red-600 focus:outline-none focus:border-red-600 focus:ring-3 focus:ring-red-100'
              : 'border-border-default focus:outline-none focus:border-brand-primary focus:ring-3 focus:ring-brand-primary/[0.1]'
          } ${disabled ? 'bg-gray-100 cursor-not-allowed text-gray-600' : 'bg-white'} ${className}`}
          style={{
            appearance: 'none',
            WebkitAppearance: 'none',
            MozAppearance: 'none',
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23232D3F' d='M10.293 3.293L6 7.586 1.707 3.293A1 1 0 00.293 4.707l5 5a1 1 0 001.414 0l5-5a1 1 0 10-1.414-1.414z'/%3E%3C/svg%3E")`,
            backgroundPosition: 'right 12px center',
            backgroundSize: '14px',
          }}
          {...props}
        >
          {placeholder && (
            <option value="" disabled={required}>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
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

export default Dropdown;
