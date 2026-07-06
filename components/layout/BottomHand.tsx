"use client";

import React from "react";
import Card from '@/components/cards/Card';
import type { CardType } from '@/types/card';

export default function BottomHand({ cards = [] }: { cards?: CardType[] }) {
  const count = cards.length;
  const center = (count - 1) / 2;

  return (
    <div className="absolute left-1/2 transform -translate-x-1/2 bottom-6 w-[94%] max-w-[1400px] pointer-events-auto">
      <div className="bg-emerald-900/80 backdrop-blur-sm rounded-2xl p-4 shadow-[0_30px_80px_rgba(0,0,0,0.7)] flex items-center justify-between gap-4">

        {/* Deck */}
        <div className="flex flex-col items-center w-28">
          <div className="w-20 h-28 bg-emerald-800/50 rounded-md border border-emerald-700/30 shadow-inner flex items-center justify-center">
            <div className="text-amber-200/80 text-sm">Mazo</div>
          </div>
          <div className="text-xs text-amber-200/70 mt-2">{count} cartas</div>
        </div>

        {/* Left arrow */}
        <button aria-label="Anterior" className="h-12 w-12 rounded-full bg-emerald-800/50 hover:bg-emerald-700/60 flex items-center justify-center shadow-md border border-emerald-700/20">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M15 6l-6 6 6 6" stroke="#FDE68A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Hand area */}
        <div className="relative flex-1 flex items-end justify-center px-6">
          <div className="relative w-full flex items-end justify-center" style={{ height: 180 }}>
            {cards.map((c, i) => {
              const offset = i - center;
              const rotation = offset * 6; // degrees
              const translateY = Math.abs(offset) * 6; // px
              const z = i;
              const leftPercent = 50 + (offset * 6);
              return (
                <div
                  key={c.id}
                  className="absolute bottom-0 transition-transform duration-300"
                  style={{
                    transform: `translateX(${leftPercent}%) translateY(${translateY}px) rotate(${rotation}deg) translateX(-50%)`,
                    zIndex: z,
                    pointerEvents: 'auto',
                  }}
                >
                  <div className="shadow-[0_20px_40px_rgba(0,0,0,0.6)]" style={{ transform: 'translateZ(0)' }}>
                    <Card {...c} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right arrow */}
        <button aria-label="Siguiente" className="h-12 w-12 rounded-full bg-emerald-800/50 hover:bg-emerald-700/60 flex items-center justify-center shadow-md border border-emerald-700/20">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M9 6l6 6-6 6" stroke="#FDE68A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Discard pile */}
        <div className="flex flex-col items-center w-28">
          <div className="w-20 h-28 bg-emerald-900/30 rounded-md border border-emerald-700/30 shadow-inner flex items-center justify-center">
            <div className="text-amber-200/70 text-sm">Descartar</div>
          </div>
          <div className="text-xs text-amber-200/70 mt-2">Descartar carta</div>
        </div>

      </div>
    </div>
  );
}
