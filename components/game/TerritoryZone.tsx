"use client";

import React from 'react';
import { useDroppable } from '@dnd-kit/core';

export default function TerritoryZone() {
  const { isOver, setNodeRef } = useDroppable({ id: 'territory' });
  return (
    <div ref={setNodeRef} className={`h-56 rounded-lg relative overflow-hidden transition-all ${isOver ? 'scale-[1.02] shadow-[0_20px_60px_rgba(0,0,0,0.65)]' : 'shadow-inner'} `}>
      <div className={`absolute inset-0 rounded-lg border-2 border-dashed ${isOver ? 'border-lime-300/90' : 'border-lime-600/60'} bg-emerald-900/35`} />
      <div className="relative z-10 h-full flex flex-col items-center justify-center gap-2">
        <div className="px-3 py-1 rounded-md bg-lime-900/20 border border-lime-700/30 text-lime-100 text-sm font-semibold">TERRITORIO</div>
        <div className="text-lime-200/80 opacity-40 text-4xl">🌳</div>
      </div>
    </div>
  );
}
