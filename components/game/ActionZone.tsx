"use client";

import React from 'react';
import { useDroppable } from '@dnd-kit/core';

export default function ActionZone() {
  const { isOver, setNodeRef } = useDroppable({ id: 'action' });
  return (
    <div className="mt-8 flex justify-center">
      <div
        ref={setNodeRef}
        className={`w-full max-w-[920px] h-56 rounded-xl relative flex items-center justify-center transition-all ${isOver ? 'scale-[1.01] shadow-[0_30px_80px_rgba(0,0,0,0.6)]' : 'shadow-[inset_0_8px_20px_rgba(0,0,0,0.6)]'}`}
      >
        {/* engraved frame */}
        <div className={`absolute inset-0 rounded-xl border-2 border-dashed ${isOver ? 'border-amber-200/95' : 'border-amber-400/40'} bg-gradient-to-b from-emerald-900/40 to-emerald-900/30`} />

        <div className="relative z-10 text-center px-6">
          <div className="text-lg font-semibold tracking-wide text-amber-100">ZONA DE ACCIONES</div>
          <div className="text-sm text-amber-200/70 mt-2">Arrastra una carta aquí para usar</div>
        </div>
      </div>
    </div>
  );
}
