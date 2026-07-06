"use client";

import React from 'react';
import { useDroppable } from '@dnd-kit/core';

export default function IndustryZone() {
  const { isOver, setNodeRef } = useDroppable({ id: 'industry' });
  return (
    <div ref={setNodeRef} className={`h-56 rounded-lg relative overflow-hidden transition-all ${isOver ? 'scale-[1.02] shadow-[0_20px_60px_rgba(0,0,0,0.65)]' : 'shadow-inner'} `}>
      <div className={`absolute inset-0 rounded-lg border-2 border-dashed ${isOver ? 'border-red-300/90' : 'border-red-700/60'} bg-emerald-900/35`} />
      <div className="relative z-10 h-full flex flex-col items-center justify-center gap-2">
        <div className="px-3 py-1 rounded-md bg-red-900/20 border border-red-700/30 text-red-100 text-sm font-semibold">INDUSTRIA</div>
        <div className="text-red-200/80 opacity-40 text-4xl">🏭</div>
      </div>
    </div>
  );
}
