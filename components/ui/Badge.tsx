import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export default function Badge({ children, className = '', ...rest }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-amber-900 text-amber-50 ${className}`} {...rest}>
      {children}
    </span>
  );
}
