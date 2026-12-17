import { ArrowDownRight, MapPin, Phone, Star, Wrench } from 'lucide-react';
import { MechanicalSystem, WORKSHOP_INFO } from '../data/optimumData';
import { LiveScheduleStatus } from '../utils/schedule';
import AutoPartsStage from './AutoPartsStage';

interface HeroProps {
  scheduleStatus: LiveScheduleStatus;
  activePart: MechanicalSystem;
  onChangePart: (part: MechanicalSystem) => void;
}

const MARQUEE_SERVICES = [
  'Revizie periodică Ulei & Filtre',
  'Diagnoză computerizată multimarcă',
  'Schimb discuri, plăcuțe & etriere',
  'Kit Distribuție curea și lanț',
  'Suspensie, pivoți & casetă direcție',
  'Ambreiaj, volantă & mecanică motor',
  'Strada Sfântul Ioan nr. 1A, Iași',
];

export default function Hero({ scheduleStatus, activePart, onChangePart }: HeroProps) {
  return (
    <section
      id="acasa"
      className="relative overflow-hidden border-b border-white/10 bg-asphalt text-white"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 68% 58% at 78% 28%, rgba(217, 78, 31, 0.16) 0%, rgba(18, 20, 23, 0) 72%)',
      }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-gunmetal px-3.5 py-1.5 text-xs text-white">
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

          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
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
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-gunmetal px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10 sm:w-auto"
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

        {/* Right Kinetic Mechanical Stage */}
        <div className="lg:col-span-6">
          <AutoPartsStage activePart={activePart} onChangePart={onChangePart} />
        </div>
      </div>

      {/* Continuous Marquee Capabilities Strip */}
      <div className="marquee-wrap overflow-hidden border-t border-white/10 bg-gunmetal/80 py-3">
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
