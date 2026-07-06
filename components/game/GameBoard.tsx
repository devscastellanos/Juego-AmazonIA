"use client";

import React from 'react';
import IndustryZone from './IndustryZone';
import PopulationZone from './PopulationZone';
import TerritoryZone from './TerritoryZone';
import EcosystemZone from './EcosystemZone';
import ActionZone from './ActionZone';
import BoardOverlay from './BoardOverlay';

export default function GameBoard() {
  return (
    <div className="w-full min-h-[72vh] relative rounded-xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
      {/* Rainforest background */}
      <img src="/backgrounds/rainforest.svg" alt="rainforest" className="absolute inset-0 w-full h-full object-cover brightness-90" />

      {/* Vignette + subtle dark overlay to create depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.0)_0%,rgba(0,0,0,0.55)_100%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center py-8">
        <div className="max-w-[1400px] w-full px-6">
          {/* Premium framed board */}
          <div className="bg-emerald-950/20 border border-emerald-800/30 rounded-xl p-6 shadow-[inset_0_8px_20px_rgba(0,0,0,0.6)]">
            <div className="grid grid-cols-4 gap-8">
              <IndustryZone />
              <PopulationZone />
              <TerritoryZone />
              <EcosystemZone />
            </div>

            <ActionZone />
          </div>
        </div>
      </div>

      <BoardOverlay />
    </div>
  );
}
