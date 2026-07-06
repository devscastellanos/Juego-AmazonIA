import React from 'react';

export interface FrameProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export default function Frame({ children, className = '', ...rest }: FrameProps) {
  return (
    <div className={`rounded-xl border border-amber-800/30 bg-emerald-900/40 shadow-inner ${className}`} {...rest}>
      {children}
    </div>
  );
}
