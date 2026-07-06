import React from 'react';

export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-sm font-semibold text-amber-100 uppercase tracking-wide flex items-center gap-2">
      <span className="w-2 h-2 bg-amber-400 rounded-sm inline-block" />
      {children}
    </h3>
  );
}
