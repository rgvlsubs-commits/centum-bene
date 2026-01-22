import { forwardRef } from 'react';

export const Input = forwardRef(({
  label,
  error,
  className = '',
  containerClassName = '',
  ...props
}, ref) => {
  return (
    <div className={containerClassName}>
      {label && (
        <label className="block text-sm text-zinc-400 mb-2">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={`input-field ${error ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20' : ''} ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-2 text-sm text-red-400">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export const CodeInput = forwardRef(({
  length = 6,
  value = '',
  onChange,
  error,
  className = '',
  ...props
}, ref) => {
  const handleChange = (e) => {
    const newValue = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, length);
    onChange?.(newValue);
  };

  return (
    <div>
      <input
        ref={ref}
        type="text"
        value={value}
        onChange={handleChange}
        maxLength={length}
        className={`input-field text-center text-3xl font-mono font-bold tracking-[0.3em] uppercase ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-2 text-sm text-red-400 text-center">{error}</p>
      )}
    </div>
  );
});

CodeInput.displayName = 'CodeInput';

export default Input;
