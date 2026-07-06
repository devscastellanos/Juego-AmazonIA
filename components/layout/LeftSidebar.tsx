import React from "react";

function IconBudget() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M4 7h16v10H4z" stroke="#CFF7D6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="#083226"/>
      <path d="M8 10h8" stroke="#A7F3D0" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

function IconPopulation() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 12a3 3 0 100-6 3 3 0 000 6z" fill="#DFFFEF" />
      <path d="M4 20c0-3 4-5 8-5s8 2 8 5" stroke="#CFF7D6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

function IconTerritory() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 3l7 4v7l-7 4-7-4V7l7-4z" stroke="#CFF7D6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="#073226"/>
    </svg>
  );
}

function Delta({n}:{n:number}){
  const up = n>0;
  return (
    <span className={`text-xs font-semibold ${up? 'text-emerald-300':'text-rose-300'}`}>{up? `+${n}`: `${n}`}</span>
  );
}

export default function LeftSidebar(){
  return (
    <aside className="w-72 bg-emerald-900/85 text-amber-100 shadow-[inset_0_1px_0_rgba(0,0,0,0.6)] p-4 flex flex-col gap-6 border-r border-emerald-800/40">

      <div className="text-sm font-semibold tracking-wider">RECURSOS</div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3 p-3 bg-emerald-800/40 rounded-lg border border-emerald-700/30 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center rounded-md bg-emerald-800/60 border border-emerald-700/30">
              <IconBudget />
            </div>
            <div>
              <div className="text-xs text-amber-200/80">Presupuesto</div>
              <div className="font-bold text-lg">24</div>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="text-xs text-amber-200/70">(+6)</div>
            <Delta n={6} />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 p-3 bg-emerald-800/40 rounded-lg border border-emerald-700/30 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center rounded-md bg-amber-900/10 border border-emerald-700/30">
              <IconPopulation />
            </div>
            <div>
              <div className="text-xs text-amber-200/80">Población</div>
              <div className="font-bold text-lg">72</div>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="text-xs text-amber-200/70">(+3)</div>
            <Delta n={3} />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 p-3 bg-emerald-800/40 rounded-lg border border-emerald-700/30 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center rounded-md bg-emerald-800/60 border border-emerald-700/30">
              <IconTerritory />
            </div>
            <div>
              <div className="text-xs text-amber-200/80">Territorio</div>
              <div className="font-bold text-lg">38</div>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="text-xs text-amber-200/70">(+2)</div>
            <Delta n={2} />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 p-3 bg-emerald-800/30 rounded-lg border border-emerald-700/30 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center rounded-md bg-emerald-800/50 border border-emerald-700/30">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 2v20" stroke="#CFF7D6" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <div className="text-xs text-amber-200/80">Biodiversidad</div>
              <div className="font-bold text-lg text-emerald-200">65</div>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="text-xs text-amber-200/70">(+1)</div>
            <Delta n={1} />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 p-3 bg-emerald-800/30 rounded-lg border border-emerald-700/30 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center rounded-md bg-amber-900/10 border border-emerald-700/30">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 2c4 0 7 3 7 7s-3 7-7 7-7-3-7-7 3-7 7-7z" fill="#E9D5FF"/>
              </svg>
            </div>
            <div>
              <div className="text-xs text-amber-200/80">Apoyo Político</div>
              <div className="font-bold text-lg">41</div>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="text-xs text-amber-200/70">(+1)</div>
            <Delta n={1} />
          </div>
        </div>
      </div>

      {/* Information block */}
      <div className="mt-3 bg-emerald-900/35 p-3 rounded-lg border border-emerald-700/20 shadow-inner">
        <div className="text-xs text-amber-200/70">INFORMACIÓN</div>
        <div className="mt-2 text-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-amber-200/70">Turno</div>
            <div className="font-semibold">8 / 20</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-amber-200/70">Fase</div>
            <div className="font-semibold">Acción</div>
          </div>
        </div>

        <div className="mt-3">
          <div className="h-2 bg-emerald-800/30 rounded-full overflow-hidden">
            <div className="h-full bg-amber-600 rounded-full" style={{ width: '40%' }} />
          </div>
          <div className="text-xs text-amber-200/60 mt-2">Objetivo: Transición Sostenible</div>
        </div>
      </div>

      <div className="mt-auto flex items-center gap-3">
        <button className="flex items-center gap-3 px-3 py-2 bg-emerald-800/50 rounded-md border border-emerald-700/30 shadow-sm">
          <div className="w-10 h-12 bg-emerald-800/60 rounded-md flex items-center justify-center border border-emerald-700/30"> 
            <div className="text-sm font-bold">A</div>
          </div>
          <div className="text-sm text-amber-200">Configuración</div>
        </button>
      </div>

    </aside>
  );
}
