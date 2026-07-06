import React from 'react';

export interface TooltipProps {
  label: React.ReactNode;
  children: React.ReactElement;
}

export default function Tooltip({ label, children }: TooltipProps) {
  return (
    <div className="relative group inline-block">
      {children}
      <div className="pointer-events-none absolute left-1/2 transform -translate-x-1/2 -translate-y-2 opacity-0 group-hover:opacity-100 transition-opacity bg-amber-900 text-amber-50 text-xs rounded-md px-2 py-1 mt-0 whitespace-nowrap shadow-sm">
        {label}
      </div>
    </div>
  );
}
