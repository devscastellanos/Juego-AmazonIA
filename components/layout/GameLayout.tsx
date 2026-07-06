"use client";

import React, { useState } from "react";
import TopBar from "../layout/TopBar";
import LeftSidebar from "../layout/LeftSidebar";
import RightSidebar from "../layout/RightSidebar";
import MainBoard from "../layout/MainBoard";
import BottomHand from "../layout/BottomHand";
import { DndContext, DragOverlay } from '@dnd-kit/core';
import Card from '@/components/cards/Card';
import type { CardType } from '@/types/card';

const sampleCards: CardType[] = [
  { id: 'card-1', title: 'Economía Circular', image: undefined, cost: 3, description: 'Reduce residuos', effects: ['+2 budget'], rarity: 'uncommon' },
  { id: 'card-2', title: 'Industria Solar', image: undefined, cost: 4, description: 'Energía limpia', effects: ['+2 territory'], rarity: 'rare' },
  { id: 'card-3', title: 'Restauración Ribereña', image: undefined, cost: 3, description: 'Reforestación', effects: ['+1 biodiversity'], rarity: 'common' },
];

export default function GameLayout() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeCard, setActiveCard] = useState<CardType | null>(null);

  function handleDragStart(event: any) {
    const id = event.active.id as string;
    setActiveId(id);
    const c = sampleCards.find((s) => s.id === id) ?? null;
    setActiveCard(c);
  }

  function handleDragEnd(event: any) {
    const { over, active } = event;
    // simple validation: accept drops only on 'action' zone
    if (!over) {
      // cancelled or dropped outside -> nothing (card returns)
    } else {
      const zoneId = over.id as string;
      if (zoneId === 'action') {
        // accepted drop — no gameplay: just log
        console.log(`Card ${active.id} dropped on action zone`);
      } else {
        // invalid drop — do nothing (card returns)
        console.log(`Invalid drop of ${active.id} on ${zoneId}`);
      }
    }
    setActiveId(null);
    setActiveCard(null);
  }

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="min-h-screen bg-emerald-950 text-amber-100 relative">
        <TopBar />

        <div className="max-w-[1400px] mx-auto px-6 py-6 flex gap-6">
          <LeftSidebar />

          <MainBoard />

          <RightSidebar />
        </div>

        <BottomHand cards={sampleCards} />

        <DragOverlay dropAnimation={{ duration: 150, easing: 'cubic-bezier(0.18, 0.67, 0.6, 1)' }}>
          {activeCard ? <Card {...activeCard} draggable={false} /> : null}
        </DragOverlay>
      </div>
    </DndContext>
  );
}
