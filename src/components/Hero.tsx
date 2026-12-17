import { ArrowDownRight, Clock, MapPin, Phone, Star, Wrench } from 'lucide-react';
import { PointerEvent, useState } from 'react';
import { WORKSHOP_INFO } from '../data/optimumData';
import { LiveScheduleStatus } from '../utils/schedule';
import HeroGearBackdrop from './HeroGearBackdrop';

interface HeroProps {
  scheduleStatus: LiveScheduleStatus;
}

const MARQUEE_SERVICES = [
  'Revizie periodică Ulei & Filtre',
  'Încărcare freon & Climă A/C (TEXA 705R)',
  'Diagnoză computerizată multimarcă',
  'Schimb discuri, plăcuțe & etriere',
  'Kit Distribuție curea și lanț',
  'Ambreiaj, volantă LuK & recondiționare motor',
  'Strada Sfântul Ioan nr. 1A, Iași',
];

export default function Hero({ scheduleStatus }: HeroProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  function handlePointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.round(relX * 12 * 10) / 10,
      y: Math.round(relY * 8 * 10) / 10,
    });
  }

  function handlePointerLeave() {
    setParallax({ x: 0, y: 0 });
  }

  return (
    <section
      id="acasa"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden border-b border-white/10 bg-asphalt text-white"
    >
      {/* Full-bleed real workshop photo backdrop + soft directional dark scrim */}
      <img
        src="./images/workshop/audi-texa-ac.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(18, 20, 23, 0.96) 0%, rgba(18, 20, 23, 0.87) 52%, rgba(18, 20, 23, 0.72) 100%)',
        }}
      />

      {/* Subtle slow rotating metallic gear outlines in background (zero squares) */}
      <HeroGearBackdrop />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-gunmetal/90 px-3.5 py-1.5 text-xs text-white backdrop-blur-sm">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                scheduleStatus.isOpen ? 'bg-emerald-400' : 'bg-copper'
              }`}
              aria-hidden="true"
            />
            <span className="font-semibold">{scheduleStatus.statusLabel}</span>
            <span className="text-slate-300">· {scheduleStatus.detailLabel}</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
            {WORKSHOP_INFO.headline}
          </h1>

          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-slate-200 sm:mt-5 sm:text-lg">
            {WORKSHOP_INFO.subheadline}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#formular-programare"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-copper px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-copper-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-asphalt sm:w-auto"
            >
              <span>Programează o verificare</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={WORKSHOP_INFO.phoneHref}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-gunmetal/90 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/10 sm:w-auto"
            >
              <Phone className="h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
              <span className="tabular-data">Sună: {WORKSHOP_INFO.phoneDisplay}</span>
            </a>
          </div>

          {/* Grounded Workshop Metrics */}
          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-6 sm:gap-5">
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-slate-300">
                <Star className="h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                <span>Google Maps</span>
              </dt>
              <dd className="tabular-data mt-1 font-display text-base font-bold text-white sm:text-xl">
                {WORKSHOP_INFO.googleRating} / 5
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-slate-300">
                <Wrench className="h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                <span>Intervenții</span>
              </dt>
              <dd className="mt-1 font-display text-base font-bold text-white sm:text-xl">
                Multimarcă
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                <span>Adresă Iași</span>
              </dt>
              <dd className="mt-1 font-display text-base font-bold text-white sm:text-xl">
                Sf. Ioan 1A
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Editorial Real Workshop Photo + Real Brand Crest */}
        <div className="lg:col-span-6">
          <div
            className="overflow-hidden rounded-3xl border border-white/15 bg-gunmetal/90 p-3.5 shadow-2xl backdrop-blur-sm sm:p-5"
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-asphalt">
              <img
                src="./images/workshop/audi-texa-ac.jpg"
                alt="Audi A6 negru în atelierul Optimum Auto Invest Iași cu stația A/C TEXA 705R"
                width={1400}
                height={1172}
                className="aspect-[16/11] w-full object-cover object-center"
              />
            </div>

            <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-white/10 bg-asphalt/90 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <img
                  src="./images/logo-full-clean.png"
                  alt="Logo oficial Optimum Auto Invest"
                  width={120}
                  height={108}
                  className="h-16 w-auto shrink-0 object-contain"
                />
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    {WORKSHOP_INFO.brand}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">{WORKSHOP_INFO.workshopAddress}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-3 text-xs sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                <span className="inline-flex items-center gap-1.5 text-slate-200">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                  L–V 08:30 – 17:30
                </span>
                <span className="tabular-data text-slate-400">CUI {WORKSHOP_INFO.cui}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Marquee Capabilities Strip */}
      <div className="marquee-wrap relative z-10 overflow-hidden border-t border-white/10 bg-gunmetal/85 py-3">
        <div className="marquee-track flex items-center gap-8 text-xs font-medium text-slate-300 sm:text-sm">
          {MARQUEE_SERVICES.map((item) => (
            <span
              key={`o1-${item}`}
              className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-copper" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
          {MARQUEE_SERVICES.map((item) => (
            <span
              key={`o2-${item}`}
              aria-hidden="true"
              className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
