import React from 'react';

export interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  height?: number;
}

export default function ProgressBar({ value, max = 100, color = 'bg-emerald-400', height = 8 }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));

  return (
    <div className="w-full bg-emerald-900/30 rounded-full overflow-hidden" style={{ height }}>
      <div className={`${color} h-full`} style={{ width: `${pct}%` }} />
    </div>
  );
}
