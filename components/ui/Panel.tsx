import React from 'react';

export interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'muted';
}

export default function Panel({ children, variant = 'default', className = '', ...rest }: PanelProps) {
  const base = 'rounded-lg p-4 shadow-lg';
  const variants: Record<string,string> = {
    default: 'bg-emerald-900/80 text-amber-100',
    muted: 'bg-emerald-900/60 text-amber-200/80'
  };

  return (
    <div className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </div>
  );
}
