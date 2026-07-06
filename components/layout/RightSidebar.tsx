import React from "react";

function IconProgressLeaf(){
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M4 20c4-6 8-9 16-12-1 6-6 10-9 12-2-1-6-2-7-0z" fill="#D1FAE5" />
    </svg>
  );
}

function IconWarning(){
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 2l10 18H2L12 2z" stroke="#FDE68A" strokeWidth="1.2" strokeLinejoin="round" fill="#F97316"/>
    </svg>
  );
}

function ProgressRow({label, value, color}:{label:string; value:number; color?:string}){
  const barColor = color ?? 'bg-emerald-400';
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 flex items-center justify-center rounded bg-emerald-800/40 border border-emerald-700/30">
            <IconProgressLeaf />
          </div>
          <div className="text-xs text-amber-200/80">{label}</div>
        </div>
        <div className="font-semibold text-sm">{value}%</div>
      </div>

      <div className="h-2 bg-emerald-800/25 rounded-full overflow-hidden">
        <div className={`${barColor} h-full rounded-full`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function EventCard({title, desc, turns}:{title:string; desc:string; turns:number}){
  return (
    <div className="flex gap-3 p-3 bg-emerald-900/30 rounded-md border border-emerald-700/30 shadow-sm">
      <div className="w-10 h-10 rounded-md bg-amber-900/10 flex items-center justify-center border border-amber-800/10">
        <IconWarning />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold">{title}</div>
          <div className="text-xs text-amber-200/70">{turns} turnos</div>
        </div>
        <div className="text-xs text-amber-200/70 mt-1">{desc}</div>
      </div>
    </div>
  );
}

export default function RightSidebar(){
  return (
    <aside className="w-80 bg-emerald-900/70 text-amber-100 shadow-[inset_0_1px_0_rgba(0,0,0,0.6)] p-4 flex flex-col gap-6 border-l border-emerald-800/30">

      <div className="text-sm font-semibold tracking-wider">ESTADO DEL TERRITORIO</div>

      <div className="flex flex-col gap-3">
        <ProgressRow label="Deforestación" value={34} color="bg-rose-400" />
        <ProgressRow label="Biodiversidad" value={65} color="bg-emerald-400" />
        <ProgressRow label="Estabilidad Social" value={68} color="bg-emerald-300" />
        <ProgressRow label="Crecimiento Económico" value={42} color="bg-amber-400" />
        <ProgressRow label="Captura de Carbono" value={55} color="bg-emerald-300" />
        <ProgressRow label="Áreas Protegidas" value={28} color="bg-emerald-200" />
        <ProgressRow label="Riesgo Climático" value={72} color="bg-rose-400" />
      </div>

      <div className="text-sm font-semibold tracking-wider">EVENTOS ACTIVOS</div>
      <div className="flex flex-col gap-3">
        <EventCard title="Sequía Extrema" desc="Aumenta el riesgo de incendios" turns={2} />
        <EventCard title="Acuerdo Internacional" desc="Reduce impacto negativo de industria" turns={3} />
      </div>

      <div className="text-sm font-semibold tracking-wider">MODIFICADORES</div>
      <div className="flex flex-col gap-2 text-sm text-amber-200/70">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <div>Política Ambiental Fuerte</div>
          <div className="ml-auto text-xs">-1 impacto industrial</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <div>Innovación Tecnológica</div>
          <div className="ml-auto text-xs">+1 producción industria</div>
        </div>
      </div>

      <div className="mt-auto">
        <div className="text-sm font-semibold tracking-wider">PROGRESO DE MISIÓN</div>
        <div className="mt-2 p-3 bg-emerald-900/25 rounded-md border border-emerald-700/20 shadow-inner">
          <div className="text-sm font-medium">Transición Sostenible</div>
          <div className="text-xs text-amber-200/70 mt-1">12 / 20</div>
          <div className="mt-3 h-3 bg-emerald-800/20 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400 rounded-full" style={{ width: '60%' }} />
          </div>
        </div>
      </div>

    </aside>
  );
}
