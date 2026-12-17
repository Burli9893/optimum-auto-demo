import { Star } from 'lucide-react';
import { PROCESS_STEPS, REVIEW_HIGHLIGHTS, WORKSHOP_INFO } from '../data/optimumData';
import { useReveal } from '../hooks/useReveal';

export default function ProcessAndReviewsSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={`reveal-block ${visible ? 'is-visible' : ''}`}>
      {/* Transparent 4-Step Service Flow */}
      <section
        id="proces"
        className="border-b border-border-warm bg-chalk py-16 text-ink-main sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
              Cum lucrăm la fiecare mașină intrată în service
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
              Fără surprize pe factură: verificăm mai întâi pe elevator sau cu testerul și îți
              comunicăm costul clar înainte de montaj.
            </p>
          </div>

          <ol className="mt-8 grid divide-y divide-border-warm overflow-hidden rounded-2xl border border-border-warm bg-sheet md:grid-cols-4 md:divide-x md:divide-y-0">
            {PROCESS_STEPS.map((item) => (
              <li key={item.step} className="p-5 sm:p-6">
                <span className="tabular-data inline-flex h-8 w-8 items-center justify-center rounded-full bg-asphalt text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink-main">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Verified 4.7★ Reputation Summary */}
      <section
        id="recenzii"
        className="border-b border-border-warm bg-sheet py-16 text-ink-main sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-border-warm pb-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
                De ce șoferii din Iași recomandă {WORKSHOP_INFO.brand}
              </h2>
              <p className="mt-2.5 text-base text-ink-muted">
                Puncte apreciate constant în evaluările publice de pe Google Maps și directoarele
                auto locale.
              </p>
            </div>

            <a
              href={WORKSHOP_INFO.mapsQueryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-xl border border-border-warm bg-chalk px-4 py-2 text-xs font-semibold text-ink-main transition-colors hover:border-copper hover:text-copper sm:text-sm"
            >
              <Star className="h-4 w-4 fill-copper text-copper" aria-hidden="true" />
              <span className="tabular-data">{WORKSHOP_INFO.googleRating} / 5 pe Google Maps</span>
            </a>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {REVIEW_HIGHLIGHTS.map((rev) => (
              <article
                key={rev.id}
                className="flex flex-col justify-between rounded-2xl border border-border-warm bg-chalk p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-copper" aria-label="Rating 5 din 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-copper text-copper" aria-hidden="true" />
                    ))}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink-main">
                    {rev.aspect}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{rev.summary}</p>
                </div>

                <p className="mt-5 border-t border-border-warm pt-3 text-xs font-medium text-ink-muted">
                  {rev.sourceLabel}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
