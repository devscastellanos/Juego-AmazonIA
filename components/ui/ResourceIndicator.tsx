import React from 'react';

export interface ResourceIndicatorProps {
  label: string;
  value: number | string;
  delta?: number;
}

export default function ResourceIndicator({ label, value, delta }: ResourceIndicatorProps) {
  const deltaClass = delta && delta > 0 ? 'text-emerald-300' : 'text-red-300';
  return (
    <div className="flex items-center justify-between w-full">
      <div className="text-sm text-amber-100/90">{label}</div>
      <div className="flex items-center gap-2">
        <div className="font-semibold">{value}</div>
        {typeof delta === 'number' && (
          <div className={`text-xs ${deltaClass}`}>{delta > 0 ? `+${delta}` : delta}</div>
        )}
      </div>
    </div>
  );
}
