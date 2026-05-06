// Form.tsx - Reusable form components
import './Form.css';
import { useState } from 'react';

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  disabled?: boolean;
  multiline?: boolean;
  rows?: number;
}

export function FormField({
  label,
  name,
  type = 'text',
  placeholder,
  required,
  error,
  value,
  onChange,
  disabled,
  multiline,
  rows = 4,
}: FormFieldProps) {
  return (
    <div className="form-field">
      <label htmlFor={name} className="form-label">
        {label}
        {required && <span className="required">*</span>}
      </label>
      {multiline ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          rows={rows}
          className={`form-input form-textarea ${error ? 'error' : ''}`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`form-input ${error ? 'error' : ''}`}
        />
      )}
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}

interface FormProps {
  children: React.ReactNode;
  onSubmit: (e: React.FormEvent) => void;
  className?: string;
}

export function Form({ children, onSubmit, className = '' }: FormProps) {
  return (
    <form onSubmit={onSubmit} className={`form ${className}`}>
      {children}
    </form>
  );
}

interface FormGroupProps {
  children: React.ReactNode;
  className?: string;
}

export function FormGroup({ children, className = '' }: FormGroupProps) {
  return <div className={`form-group ${className}`}>{children}</div>;
}

interface FormMessageProps {
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

export function FormMessage({ type, message }: FormMessageProps) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className={`form-message form-message-${type}`}>
      <div className="message-content">
        <span className="message-icon">
          {type === 'success' && '✓'}
          {type === 'error' && '✕'}
          {type === 'info' && 'ℹ'}
          {type === 'warning' && '!'}
        </span>
        <span className="message-text">{message}</span>
      </div>
      <button
        type="button"
        className="message-close"
        onClick={() => setVisible(false)}
      >
        ✕
      </button>
    </div>
  );
}
