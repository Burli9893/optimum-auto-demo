function buildMinimalGear(
  cx: number,
  cy: number,
  outerR: number,
  rootR: number,
  teeth: number
): string {
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i += 1) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.64;
    const a4 = a0 + step * 0.76;
    const c: Array<[number, number]> = [
      [cx + rootR * Math.cos(a0), cy + rootR * Math.sin(a0)],
      [cx + rootR * Math.cos(a1), cy + rootR * Math.sin(a1)],
      [cx + outerR * Math.cos(a2), cy + outerR * Math.sin(a2)],
      [cx + outerR * Math.cos(a3), cy + outerR * Math.sin(a3)],
      [cx + rootR * Math.cos(a4), cy + rootR * Math.sin(a4)],
    ];
    c.forEach(([x, y], idx) => {
      pts.push(`${i === 0 && idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    });
  }
  return `${pts.join(' ')} Z`;
}

const BIG_GEAR = buildMinimalGear(160, 160, 146, 128, 18);
const SMALL_GEAR = buildMinimalGear(92, 92, 82, 68, 12);

export default function HeroGearBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.09]"
    >
      <svg
        viewBox="0 0 320 320"
        className="mech-gear-slow-cw -right-20 -top-24 absolute h-[380px] w-[380px] text-slate-300"
        fill="none"
      >
        <path d={BIG_GEAR} stroke="currentColor" strokeWidth="1.5" />
        <circle cx="160" cy="160" r="88" stroke="currentColor" strokeWidth="1" />
        <circle cx="160" cy="160" r="34" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <svg
        viewBox="0 0 184 184"
        className="mech-gear-slow-ccw absolute bottom-10 left-[-52px] h-[240px] w-[240px] text-copper"
        fill="none"
      >
        <path d={SMALL_GEAR} stroke="currentColor" strokeWidth="1.5" />
        <circle cx="92" cy="92" r="42" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}
