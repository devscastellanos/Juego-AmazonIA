import React from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg';
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-md font-medium transition-shadow';
  const sizes: Record<string,string> = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-3 text-base'
  };

  const variants: Record<Variant,string> = {
    primary: 'bg-emerald-600 text-amber-50 shadow-sm hover:shadow-md',
    secondary: 'bg-emerald-800 text-amber-100/90 hover:bg-emerald-700',
    ghost: 'bg-transparent text-amber-100/90',
    danger: 'bg-red-600 text-white'
  };

  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
