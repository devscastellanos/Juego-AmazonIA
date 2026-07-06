import React from 'react';

export default function BoardOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="max-w-[1400px] mx-auto h-full flex flex-col justify-center items-stretch gap-6">
        <div className="grid grid-cols-4 gap-8 px-2">
          <div className="zone-label text-xs text-amber-200/90 uppercase tracking-wide">INDUSTRIA</div>
          <div className="zone-label text-xs text-amber-200/90 uppercase tracking-wide">POBLACIÓN</div>
          <div className="zone-label text-xs text-amber-200/90 uppercase tracking-wide">TERRITORIO</div>
          <div className="zone-label text-xs text-amber-200/90 uppercase tracking-wide">ECOSISTEMAS</div>
        </div>

        <div className="px-2 mt-8">
          <div className="zone-label text-sm text-amber-200/80 uppercase tracking-wide">ZONA DE ACCIONES</div>
        </div>
      </div>
    </div>
  );
}
