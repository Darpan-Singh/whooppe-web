import React from 'react';

export const Badge = ({ children, className = '' }) => (
  <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border ${className}`}>
    {children}
  </span>
);

export const Button = ({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  asChild = false,
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-8 py-6 text-base'
  };

  const variantClasses = {
    primary: 'bg-primary text-white hover:opacity-90',
    outline: 'border border-primary text-primary hover:bg-primary hover:text-white'
  };

  const Element = asChild ? 'a' : 'button';

  return (
    <Element
      className={`inline-flex items-center justify-center rounded-lg font-semibold transition-all ${
        sizeClasses[size]
      } ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </Element>
  );
};
