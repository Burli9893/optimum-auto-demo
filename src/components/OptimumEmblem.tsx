interface OptimumEmblemProps {
  inverted?: boolean;
}

export default function OptimumEmblem({ inverted = false }: OptimumEmblemProps) {
  const titleColor = inverted ? 'text-white' : 'text-ink-main';
  const subColor = inverted ? 'text-slate-300' : 'text-ink-muted';

  return (
    <span className="inline-flex shrink-0 items-center gap-2.5">
      {/* Precision Disc + Caliper Brand Mark (replaces stock emoji/icons; swappable with Facebook PNG) */}
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="20"
          cy="20"
          r="17"
          fill={inverted ? '#1B1F24' : '#121417'}
          stroke={inverted ? '#38414E' : '#2D323B'}
          strokeWidth="1.5"
        />
        <circle cx="20" cy="20" r="11.5" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 2.5" />
        <circle cx="20" cy="20" r="5" fill="#D94E1F" />
        <path
          d="M27.5 6.8C32.4 9.7 35.5 14.9 35.5 20.6C35.5 23.1 34.8 25.4 33.7 27.4L29.1 24.7C29.9 23.4 30.3 22 30.3 20.5C30.3 16.7 28.2 13.3 25.1 11.4L27.5 6.8Z"
          fill="#D94E1F"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span className={`font-display text-base font-bold tracking-tight sm:text-lg ${titleColor}`}>
          Optimum <span className="text-copper">Auto</span>
        </span>
        <span className={`mt-0.5 text-xs font-medium ${subColor}`}>Service Iași</span>
      </span>
    </span>
  );
}
