import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className = '', ...props },
  ref
) {
  const mergedClassName = ['btn', className].filter(Boolean).join(' ');
  return <button ref={ref} className={mergedClassName} {...props} />;
});
