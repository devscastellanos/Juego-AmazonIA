import React from "react";

function IconLeaf() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M3 21c6-6 8-8 14-14 0 0-1 6-6 11s-8 3-8 3z" fill="#D6F6E8" opacity="0.9" />
    </svg>
  );
}

function IconUndo() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 5v4l-6-6 6-6v4c5 0 9 4 9 9 0 1.5-.4 2.9-1.1 4.1" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconRestart() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M20 12a8 8 0 10-2.4 5.6L20 20v-8z" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

function IconBell() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M15 17H9a3 3 0 006 0zM18 8a6 6 0 10-12 0c0 7-3 7-3 7h18s-3 0-3-7z" stroke="#FDE68A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

export default function TopBar() {
  return (
    <header className="w-full bg-gradient-to-b from-emerald-900/95 to-emerald-800/90 text-amber-100 border-b border-amber-900/10 shadow-md">
      <div className="max-w-[1400px] mx-auto px-6 py-3 flex items-center justify-between gap-6">

        {/* Left: Brand */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-800/50 rounded-md flex items-center justify-center border border-amber-800/10 shadow-inner">
              <IconLeaf />
            </div>

            <div className="leading-none">
              <div className="text-2xl font-extrabold tracking-wide">AmazonIA</div>
              <div className="text-xs text-amber-200/80 -mt-0.5">El Desafío</div>
            </div>
          </div>
        </div>

        {/* Center: Status */}
        <div className="flex items-center gap-3 flex-1 justify-center">
          <div className="flex items-center gap-3">
            <div className="px-3 py-2 bg-emerald-800/60 rounded-md text-sm flex items-center gap-3 shadow-sm border border-emerald-700/40">
              <div className="text-xs text-amber-200/80">TURNO</div>
              <div className="font-semibold">8 / 20</div>
            </div>

            <div className="px-3 py-2 bg-emerald-800/60 rounded-md text-sm flex items-center gap-3 shadow-sm border border-emerald-700/40">
              <div className="text-xs text-amber-200/80">FASE</div>
              <div className="font-semibold">Acción</div>
            </div>

            <div className="flex items-center px-3 py-2 bg-amber-900/8 rounded-md text-sm gap-3 border border-amber-800/10 shadow-inner">
              <div className="w-6 h-6 bg-amber-800/20 rounded flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M12 2v6l4 2" stroke="#FDE68A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="text-xs">
                <div className="text-amber-200/80">OBJETIVO ACTUAL</div>
                <div className="font-medium">Transición Sostenible — Reduce deforestación al 20%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <button aria-label="Deshacer" className="p-2 rounded-md bg-emerald-800/60 hover:bg-emerald-700/60 border border-emerald-700/30">
            <IconUndo />
          </button>

          <button aria-label="Reiniciar turno" className="p-2 rounded-md bg-emerald-800/60 hover:bg-emerald-700/60 border border-emerald-700/30">
            <IconRestart />
          </button>

          <div className="relative">
            <button aria-label="Notificaciones" className="p-2 rounded-md bg-emerald-800/60 hover:bg-emerald-700/60 border border-emerald-700/30">
              <IconBell />
            </button>
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold text-white bg-red-600 rounded-full">2</span>
          </div>

          <button aria-label="Finalizar turno" className="ml-3 px-4 py-2 bg-red-600 hover:bg-red-500 text-amber-50 rounded-md shadow-md border border-red-700/40">FINALIZAR TURNO</button>
        </div>
      </div>
    </header>
  );
}
