import { ArrowRight, Check, CheckCircle2, Clock } from 'lucide-react';
import { useState } from 'react';
import { AUTO_SERVICES, AutoServiceItem, MechanicalSystem } from '../data/optimumData';
import { useReveal } from '../hooks/useReveal';
import { buildGearPath } from './AutoPartsStage';

interface ServicesSectionProps {
  selectedServiceId: string;
  onSelectService: (svc: AutoServiceItem) => void;
  onPreviewPart: (part: MechanicalSystem) => void;
  scrollProgress: number;
}

const HEADER_GEAR_PATH = buildGearPath(24, 24, 21, 15, 10, 0);

export default function ServicesSection({
  selectedServiceId,
  onSelectService,
  onPreviewPart,
  scrollProgress,
}: ServicesSectionProps) {
  const [activeBayId, setActiveBayId] = useState<string>(AUTO_SERVICES[0].id);
  const { ref, visible } = useReveal<HTMLElement>();

  const activeBay = AUTO_SERVICES.find((s) => s.id === activeBayId) ?? AUTO_SERVICES[0];
  const scrollGearAngle = Math.round(scrollProgress * 240);

  return (
    <section
      id="servicii"
      ref={ref}
      className="border-b border-border-warm bg-sheet py-16 text-ink-main sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="flex flex-col justify-between gap-4 border-b border-border-warm pb-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
              Servicii mecanice &amp; diagnoză în atelier
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
              Selectează postul de lucru pentru a vedea exact ce verificăm înainte și în timpul
              intervenției.
            </p>
          </div>

          {/* Minimalist Scroll-Linked Timing Gear Dial */}
          <div className="hidden items-center gap-3 rounded-2xl border border-border-warm bg-chalk px-4 py-2.5 sm:inline-flex">
            <svg
              width="36"
              height="36"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
              style={{
                transform: `rotate(${scrollGearAngle}deg)`,
                transition: 'transform 120ms linear',
              }}
            >
              <path d={HEADER_GEAR_PATH} fill="#121417" stroke="#555B66" strokeWidth="1.5" />
              <circle cx="24" cy="24" r="7" fill="#D94E1F" />
            </svg>
            <div className="text-xs">
              <p className="font-semibold text-ink-main">Posturi multimarcă</p>
              <p className="tabular-data text-ink-muted">{AUTO_SERVICES.length} linii dedicate</p>
            </div>
          </div>
        </div>

        {/* Interactive Workshop Bay Switcher + Technical Detail Panel */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Left Bay Selector (Horizontal Scroll on Phone, Clean Stack on Desktop) */}
          <div
            role="tablist"
            aria-label="Selectează tipul de intervenție auto"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 lg:col-span-5 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {AUTO_SERVICES.map((svc) => {
              const isViewed = svc.id === activeBay.id;
              const isBooked = svc.id === selectedServiceId;
              return (
                <button
                  key={svc.id}
                  type="button"
                  role="tab"
                  aria-selected={isViewed}
                  onClick={() => {
                    setActiveBayId(svc.id);
                    onPreviewPart(svc.heroPart);
                  }}
                  className={`flex min-h-[48px] shrink-0 items-center justify-between gap-3 whitespace-nowrap rounded-xl border px-4 py-3 text-left transition-colors lg:w-full lg:whitespace-normal ${
                    isViewed
                      ? 'border-asphalt bg-asphalt text-white'
                      : 'border-border-warm bg-chalk/70 text-ink-main hover:border-ink-muted hover:bg-chalk'
                  }`}
                >
                  <div>
                    <span className="block font-display text-sm font-bold">{svc.name}</span>
                    <span
                      className={`mt-0.5 hidden text-xs lg:block ${
                        isViewed ? 'text-slate-300' : 'text-ink-muted'
                      }`}
                    >
                      {svc.subsystem}
                    </span>
                  </div>
                  <span
                    className={`tabular-data hidden shrink-0 rounded-md px-2 py-0.5 text-xs font-medium sm:inline-block ${
                      isBooked
                        ? 'bg-copper text-white'
                        : isViewed
                          ? 'bg-gunmetal text-slate-200'
                          : 'bg-sheet text-ink-muted'
                    }`}
                  >
                    {svc.durationHint}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Bay Specification Card */}
          <div
            role="tabpanel"
            aria-label={activeBay.name}
            className="flex flex-col justify-between rounded-2xl border border-border-warm bg-chalk p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-warm pb-4">
                <div>
                  <span className="text-xs font-semibold text-copper-deep">
                    {activeBay.subsystem}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-ink-main">
                    {activeBay.name}
                  </h3>
                </div>
                <span className="tabular-data inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-sheet px-3.5 py-1.5 text-xs font-semibold text-ink-main">
                  <Clock className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
                  Timp orientativ: {activeBay.durationHint}
                </span>
              </div>

              <p className="mt-5 text-base leading-relaxed text-ink-muted">{activeBay.summary}</p>

              <div className="mt-6 rounded-xl border border-border-warm bg-sheet p-5">
                <p className="font-display text-sm font-bold text-ink-main">
                  Ce verificăm concret la această lucrare:
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-ink-main">
                  {activeBay.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-copper"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-col items-stretch justify-between gap-3 border-t border-border-warm pt-5 sm:flex-row sm:items-center">
              <p className="text-xs text-ink-muted">
                Piese disponibile rapid după seria de șasiu (VIN).
              </p>

              <a
                href="#formular-programare"
                onClick={() => onSelectService(activeBay)}
                className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                  selectedServiceId === activeBay.id
                    ? 'bg-asphalt text-white'
                    : 'bg-copper text-white hover:bg-copper-hover'
                }`}
              >
                {selectedServiceId === activeBay.id ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Selectat pentru programare</span>
                  </>
                ) : (
                  <>
                    <span>Programează această intervenție</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
