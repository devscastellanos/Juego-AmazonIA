
"use client";

import React, { useState, useEffect, useRef } from 'react';
import type { CardType, Rarity } from '@/types/card';
import { useDraggable } from '@dnd-kit/core';

export interface CardProps extends Partial<CardType> {
  id: string;
  title: string;
  image?: string;
  cost?: number;
  description?: string;
  effects?: string[];
  rarity?: Rarity;
  category?: string;
  selected?: boolean;
  disabled?: boolean;
  onSelect?: (id: string) => void;
  draggable?: boolean;
}

const rarityClasses: Record<Rarity, { border: string; glow: string }> = {
  common: { border: 'border-amber-700/20', glow: 'shadow-[0_6px_24px_rgba(217,119,6,0.04)]' },
  uncommon: { border: 'border-emerald-500/60', glow: 'shadow-[0_8px_30px_rgba(16,185,129,0.06)]' },
  rare: { border: 'border-sky-400/60', glow: 'shadow-[0_8px_30px_rgba(56,189,248,0.06)]' },
  epic: { border: 'border-violet-500/70', glow: 'shadow-[0_10px_40px_rgba(139,92,246,0.08)]' },
  legendary: { border: 'border-yellow-400/80', glow: 'shadow-[0_12px_48px_rgba(245,158,11,0.10)]' },
};

export default function Card({
  id,
  title,
  image,
  cost,
  description,
  effects = [],
  rarity = 'common',
  category,
  selected: selectedProp,
  disabled = false,
  onSelect,
  draggable = true,
}: CardProps) {
  const [hovered, setHovered] = useState(false);
  const [selected, setSelected] = useState<boolean>(!!selectedProp);
  // dnd-kit draggable (optional)
  const draggableHook = draggable ? useDraggable({ id }) : null;
  const attributes = draggableHook?.attributes ?? {};
  const listeners = draggableHook?.listeners ?? {};
  const setNodeRef = draggableHook?.setNodeRef ?? (() => {});
  const transform = draggableHook?.transform ?? undefined;
  const isDragging = draggableHook?.isDragging ?? false;

  useEffect(() => {
    if (typeof selectedProp === 'boolean') setSelected(selectedProp);
  }, [selectedProp]);

  function handleClick() {
    if (disabled) return;
    const next = !selected;
    if (typeof selectedProp !== 'boolean') setSelected(next);
    onSelect?.(id);
  }

  const borderClass = rarityClasses[rarity];

  const style = transform ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` } : undefined;

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(e) => { if (e.key === 'Enter') handleClick(); }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={style}
      className={`relative w-44 h-64 bg-emerald-900/20 rounded-xl overflow-visible transform transition-all duration-200 ${disabled ? 'opacity-40 pointer-events-none' : 'cursor-pointer'} ${selected ? 'ring-4 ring-amber-400/30' : ''} ${hovered || isDragging ? 'scale-105 z-50' : ''} ${borderClass.border} ${borderClass.glow}`}
    >

      {/* Artwork frame */}
      <div className="absolute -top-2 left-2 right-2 rounded-xl overflow-hidden bg-gradient-to-b from-emerald-900/40 to-emerald-900/30 border border-emerald-800/30 shadow-[inset_0_8px_20px_rgba(0,0,0,0.6)]" style={{ height: 180 }}>
        <div className="relative w-full h-full bg-black/10 flex items-center justify-center">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/cards/${image}`} alt={title} className="w-full h-full object-cover" />
          ) : (
            <div className="text-amber-200/50">No Image</div>
          )}

          {/* artwork frame glow */}
          <div className={`absolute inset-0 pointer-events-none ${hovered || isDragging ? 'ring-4 ring-amber-300/20' : ''}`} />
        </div>
      </div>

      {/* Card body */}
      <div className="absolute left-3 right-3 bottom-3 top-[120px] flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="text-sm leading-tight font-extrabold text-amber-50 drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">{title}</div>
          {/* Cost badge */}
          <div className="ml-3">
            <div className="w-9 h-9 rounded-full bg-amber-700/90 flex items-center justify-center text-sm font-bold text-amber-50 border-2 border-amber-900/40 shadow-md">{cost ?? ''}</div>
          </div>
        </div>

        <div className="text-[12px] text-amber-200/70 mt-2 line-clamp-3">{description}</div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex gap-2">
            {effects.slice(0,3).map((e, i) => (
              <span key={i} className="text-xs px-2 py-0.5 rounded bg-amber-900/30 text-amber-100">{e}</span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* category icon */}
            <div className="w-7 h-7 rounded-md bg-emerald-800/60 flex items-center justify-center border border-emerald-700/30 text-xs text-amber-100">
              {category ? category.charAt(0).toUpperCase() : '?' }
            </div>
            <div className="text-[10px] text-amber-200/70 uppercase">{category}</div>
          </div>
        </div>
      </div>

      {/* Rarity gem */}
      <div className="absolute left-3 top-3">
        <div className="px-2 py-0.5 rounded text-xs font-semibold text-amber-50 bg-black/30 border border-amber-900/20">
          {rarity}
        </div>
      </div>

      {/* Hover expanded description */}
      <div className={`absolute -top-6 left-1/2 -translate-x-1/2 w-[320px] rounded-lg bg-black/80 p-3 text-amber-50 transition-opacity duration-200 ${hovered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="text-sm font-bold">{title}</div>
        <div className="text-xs mt-2 max-h-24 overflow-auto">{description}</div>
        <div className="mt-3 text-xs flex justify-between items-center">
          <div className="text-amber-200/80">{effects.join(' • ')}</div>
          <div className="text-xs text-amber-200/70 uppercase">{category}</div>
        </div>
      </div>

    </div>
  );
}
