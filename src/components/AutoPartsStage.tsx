import { MechanicalSystem } from '../data/optimumData';

interface AutoPartsStageProps {
  activePart: MechanicalSystem;
  onChangePart: (part: MechanicalSystem) => void;
}

const PART_TABS: Array<{
  id: MechanicalSystem;
  label: string;
  title: string;
  spec: string;
}> = [
  {
    id: 'brakes',
    label: 'Sistem Frânare',
    title: 'Disc ventilat perforat & etrier',
    spec: 'Curățare culise · Lichid DOT4 · Echilibru punte',
  },
  {
    id: 'timing',
    label: 'Kit Distribuție',
    title: 'Sincronizare 2:3 arbori & pompă apă',
    spec: 'Cale dedicate cod motor · Strângere la cuplu',
  },
  {
    id: 'engine',
    label: 'Mecanică Motor',
    title: 'Ansamblu piston, bielă & diagnoză',
    spec: 'Parametri live · Presiune · Revizie OEM',
  },
];

export function buildGearPath(
  cx: number,
  cy: number,
  outerR: number,
  rootR: number,
  teeth: number,
  phaseRad = 0
): string {
  const step = (Math.PI * 2) / teeth;
  const points: string[] = [];

  for (let i = 0; i < teeth; i += 1) {
    const a0 = phaseRad + i * step;
    const a1 = a0 + step * 0.2;
    const a2 = a0 + step * 0.32;
    const a3 = a0 + step * 0.62;
    const a4 = a0 + step * 0.74;

    const coords: Array<[number, number]> = [
      [cx + rootR * Math.cos(a0), cy + rootR * Math.sin(a0)],
      [cx + rootR * Math.cos(a1), cy + rootR * Math.sin(a1)],
      [cx + outerR * Math.cos(a2), cy + outerR * Math.sin(a2)],
      [cx + outerR * Math.cos(a3), cy + outerR * Math.sin(a3)],
      [cx + rootR * Math.cos(a4), cy + rootR * Math.sin(a4)],
    ];

    coords.forEach(([x, y], idx) => {
      points.push(`${i === 0 && idx === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`);
    });
  }

  return `${points.join(' ')} Z`;
}

const GEAR_MAIN_PATH = buildGearPath(124, 145, 72, 58, 12, 0);
const GEAR_PINION_PATH = buildGearPath(232, 145, 50, 36, 8, Math.PI / 8);

export default function AutoPartsStage({ activePart, onChangePart }: AutoPartsStageProps) {
  const current = PART_TABS.find((t) => t.id === activePart) ?? PART_TABS[0];

  return (
    <div className="rounded-3xl border border-white/15 bg-gunmetal p-4 shadow-2xl sm:p-6">
      {/* Interactive Mechanical System Switcher */}
      <div
        role="tablist"
        aria-label="Ansamblu mecanic animat"
        className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 sm:pb-0"
      >
        {PART_TABS.map((tab) => {
          const active = tab.id === activePart;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangePart(tab.id)}
              className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-copper text-white'
                  : 'border border-white/10 bg-asphalt text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Smooth Radial Metallic Stage (Zero Squares / Grids) */}
      <div
        className="relative mt-4 flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border border-white/10"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(217, 78, 31, 0.14) 0%, rgba(27, 31, 36, 0.96) 54%, #101215 100%)',
        }}
      >
        {activePart === 'brakes' ? (
          <svg
            viewBox="0 0 320 290"
            className="h-full max-h-[270px] w-auto"
            role="img"
            aria-label="Disc de frână ventilat și etrier în rotație"
          >
            {/* Outer ventilated disc + drilled holes rotating cleanly */}
            <g className="mech-rotor">
              <circle cx="160" cy="145" r="102" fill="#2A3039" stroke="#64748B" strokeWidth="2.5" />
              <circle cx="160" cy="145" r="88" fill="#1F242C" stroke="#475569" strokeWidth="1.2" />
              <circle cx="160" cy="145" r="46" fill="#14171C" stroke="#94A3B8" strokeWidth="2" />

              {/* Cross-drilled ventilation patterns across 8 spokes */}
              {Array.from({ length: 8 }).map((_, i) => {
                const deg = i * 45;
                return (
                  <g key={deg} transform={`rotate(${deg} 160 145)`}>
                    <circle cx="160" cy="59" r="3" fill="#0F1115" stroke="#64748B" strokeWidth="0.8" />
                    <circle cx="171" cy="72" r="2.8" fill="#0F1115" stroke="#64748B" strokeWidth="0.8" />
                    <circle cx="182" cy="85" r="2.6" fill="#0F1115" stroke="#64748B" strokeWidth="0.8" />
                    <circle cx="160" cy="113" r="4.5" fill="#D94E1F" opacity="0.88" />
                  </g>
                );
              })}

              {/* Center wheel hub ring */}
              <circle cx="160" cy="145" r="20" fill="#0E1014" stroke="#CBD5E1" strokeWidth="2" />
              <circle cx="160" cy="145" r="7" fill="#D94E1F" />
            </g>

            {/* Stationary Copper Brake Caliper Clamped Over Disc */}
            <path
              d="M212 42 C258 68, 282 118, 274 176 L236 168 C242 124, 224 89, 190 69 Z"
              fill="#D94E1F"
              stroke="#FCA58B"
              strokeWidth="1.5"
            />
            <circle cx="248" cy="100" r="8" fill="#16181D" stroke="#F8FAFC" strokeWidth="1.4" />
            <circle cx="256" cy="138" r="8" fill="#16181D" stroke="#F8FAFC" strokeWidth="1.4" />
          </svg>
        ) : null}

        {activePart === 'timing' ? (
          <svg
            viewBox="0 0 340 290"
            className="h-full max-h-[270px] w-auto"
            role="img"
            aria-label="Roți dințate de distribuție sincronizate în mișcare"
          >
            {/* Support shaft axis */}
            <line
              x1="60"
              y1="145"
              x2="288"
              y2="145"
              stroke="rgba(148,163,184,0.22)"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />

            {/* 12-tooth Primary Cam Gear (clockwise 9s) */}
            <g className="mech-gear-cw">
              <path d={GEAR_MAIN_PATH} fill="#2B323C" stroke="#94A3B8" strokeWidth="2" />
              <circle cx="124" cy="145" r="40" fill="#14171D" stroke="#475569" strokeWidth="1.5" />
              {Array.from({ length: 4 }).map((_, i) => (
                <rect
                  key={i}
                  x="119"
                  y="108"
                  width="10"
                  height="26"
                  rx="4"
                  fill="#232830"
                  transform={`rotate(${i * 90} 124 145)`}
                />
              ))}
              <circle cx="124" cy="145" r="14" fill="#D94E1F" stroke="#FDEEE8" strokeWidth="1.5" />
              <circle cx="124" cy="145" r="5" fill="#121417" />
            </g>

            {/* 8-tooth Driven Pinion Gear (counter-clockwise 6s = exact 2:3 gear ratio) */}
            <g className="mech-gear-ccw">
              <path d={GEAR_PINION_PATH} fill="#363E4A" stroke="#CBD5E1" strokeWidth="2" />
              <circle cx="232" cy="145" r="21" fill="#14171D" stroke="#D94E1F" strokeWidth="2" />
              <circle cx="232" cy="145" r="7" fill="#F8FAFC" />
            </g>
          </svg>
        ) : null}

        {activePart === 'engine' ? (
          <svg
            viewBox="0 0 320 290"
            className="h-full max-h-[270px] w-auto"
            role="img"
            aria-label="Secțiune piston și bielă în funcțiune"
          >
            {/* Cylinder block sleeve */}
            <rect
              x="104"
              y="34"
              width="112"
              height="180"
              rx="14"
              fill="#171A20"
              stroke="#475569"
              strokeWidth="2.5"
            />
            {/* Combustion & Valve Top Valves */}
            <line x1="138" y1="22" x2="138" y2="54" stroke="#94A3B8" strokeWidth="4" />
            <line x1="126" y1="54" x2="150" y2="54" stroke="#D94E1F" strokeWidth="4" strokeLinecap="round" />
            <line x1="182" y1="22" x2="182" y2="54" stroke="#94A3B8" strokeWidth="4" />
            <line x1="170" y1="54" x2="194" y2="54" stroke="#D94E1F" strokeWidth="4" strokeLinecap="round" />

            {/* Reciprocating Piston + Connecting Rod */}
            <g className="mech-piston">
              {/* Connecting Rod */}
              <g className="mech-rod">
                <rect
                  x="151"
                  y="112"
                  width="18"
                  height="86"
                  rx="7"
                  fill="#475569"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
                <circle cx="160" cy="194" r="14" fill="#2A3039" stroke="#CBD5E1" strokeWidth="2" />
              </g>

              {/* Piston Crown & Compression Rings */}
              <rect
                x="116"
                y="68"
                width="88"
                height="54"
                rx="8"
                fill="#CBD5E1"
                stroke="#F8FAFC"
                strokeWidth="1.5"
              />
              <line x1="118" y1="78" x2="202" y2="78" stroke="#1E293B" strokeWidth="2.5" />
              <line x1="118" y1="86" x2="202" y2="86" stroke="#1E293B" strokeWidth="2.5" />
              <line x1="118" y1="94" x2="202" y2="94" stroke="#D94E1F" strokeWidth="2.5" />
              <circle cx="160" cy="108" r="8" fill="#1E293B" stroke="#D94E1F" strokeWidth="2" />
            </g>

            {/* Lower Crankcase Housing */}
            <circle
              cx="160"
              cy="228"
              r="38"
              fill="#111317"
              stroke="#475569"
              strokeWidth="2.5"
            />
            <g className="mech-gear-cw">
              <circle cx="160" cy="228" r="24" fill="#252A33" stroke="#94A3B8" strokeWidth="1.5" />
              <circle cx="160" cy="210" r="5" fill="#D94E1F" />
              <circle cx="160" cy="228" r="8" fill="#0F1115" stroke="#E2E8F0" strokeWidth="1.5" />
            </g>
          </svg>
        ) : null}
      </div>

      {/* Mechanical Spec Footer Strip */}
      <div className="mt-4 flex flex-col justify-between gap-2 border-t border-white/10 pt-3.5 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-bold text-white">{current.title}</p>
          <p className="mt-0.5 text-xs text-slate-300">{current.spec}</p>
        </div>
        <span className="tabular-data w-fit rounded-lg border border-white/15 bg-asphalt px-2.5 py-1 text-xs font-medium text-copper-soft">
          Stand Atelier Iași
        </span>
      </div>
    </div>
  );
}
