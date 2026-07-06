"use client";

import React from 'react';
import { useDroppable } from '@dnd-kit/core';

export default function PopulationZone() {
  const { isOver, setNodeRef } = useDroppable({ id: 'population' });
  return (
    <div ref={setNodeRef} className={`h-56 rounded-lg relative overflow-hidden transition-all ${isOver ? 'scale-[1.02] shadow-[0_20px_60px_rgba(0,0,0,0.65)]' : 'shadow-inner'} `}>
      <div className={`absolute inset-0 rounded-lg border-2 border-dashed ${isOver ? 'border-yellow-300/90' : 'border-yellow-500/60'} bg-emerald-900/35`} />
      <div className="relative z-10 h-full flex flex-col items-center justify-center gap-2">
        <div className="px-3 py-1 rounded-md bg-yellow-900/20 border border-yellow-700/30 text-yellow-100 text-sm font-semibold">POBLACIÓN</div>
        <div className="text-yellow-200/80 opacity-40 text-4xl">👥</div>
      </div>
    </div>
  );
}
