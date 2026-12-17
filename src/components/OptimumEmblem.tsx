interface OptimumEmblemProps {
  variant?: 'compact' | 'full';
  inverted?: boolean;
}

export default function OptimumEmblem({
  variant = 'compact',
  inverted = false,
}: OptimumEmblemProps) {
  if (variant === 'full') {
    return (
      <img
        src="./images/logo-full-clean.png"
        alt="Optimum Auto Invest — Service Auto Iași"
        width={180}
        height={162}
        className="h-auto w-36 object-contain sm:w-44"
      />
    );
  }

  const titleColor = inverted ? 'text-white' : 'text-ink-main';
  const subColor = inverted ? 'text-slate-300' : 'text-ink-muted';

  return (
    <span className="inline-flex shrink-0 items-center gap-2.5">
      <img
        src="./images/logo-shield-clean.png"
        alt="Emblemă Optimum Auto Invest"
        width={44}
        height={36}
        className="h-9 w-auto shrink-0 object-contain sm:h-10"
      />

      <span className="flex flex-col leading-none">
        <span className={`font-display text-sm font-bold tracking-tight sm:text-base ${titleColor}`}>
          Optimum Auto <span className="text-copper">Invest</span>
        </span>
        <span className={`mt-0.5 text-xs font-medium ${subColor}`}>Service Auto Iași</span>
      </span>
    </span>
  );
}
