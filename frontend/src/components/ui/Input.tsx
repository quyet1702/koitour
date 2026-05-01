import React from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { className = '', ...props },
  ref
) {
  const mergedClassName = ['form-control', className].filter(Boolean).join(' ');
  return <input ref={ref} className={mergedClassName} {...props} />;
});
