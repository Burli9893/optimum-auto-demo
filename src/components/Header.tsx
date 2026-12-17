import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { WORKSHOP_INFO } from '../data/optimumData';
import { LiveScheduleStatus } from '../utils/schedule';
import OptimumEmblem from './OptimumEmblem';

interface HeaderProps {
  scheduleStatus: LiveScheduleStatus;
  scrollProgress: number;
}

const NAV_LINKS = [
  { href: '#servicii', label: 'Servicii', mobileLabel: 'Servicii Atelier' },
  { href: '#galerie', label: 'Galerie', mobileLabel: 'Galerie reală din atelier' },
  { href: '#proces', label: 'Proces', mobileLabel: 'Cum lucrăm (4 pași)' },
  { href: '#recenzii', label: 'Recenzii', mobileLabel: 'Evaluări Google 4.7' },
  { href: '#contact', label: 'Contact', mobileLabel: 'Orar, Adresă & Hartă' },
];

export default function Header({ scheduleStatus, scrollProgress }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm bg-sheet/95 backdrop-blur-md">
      {/* Transparent Demo Strip */}
      <div className="border-b border-white/10 bg-asphalt px-3 py-1.5 text-center text-xs leading-snug text-slate-200 sm:px-4">
        Concept demo propus pentru <span className="font-semibold text-white">Optimum Auto Invest Iași</span> ·
        Prezentare programări &amp; atelier
      </div>

      <div className="mx-auto flex max-w-6xl flex-nowrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <a
          href="#acasa"
          className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
        >
          <OptimumEmblem />
        </a>

        <nav aria-label="Meniu principal" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap rounded text-sm font-medium text-ink-muted transition-colors hover:text-ink-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 flex-nowrap items-center gap-2">
          <div className="hidden shrink-0 whitespace-nowrap items-center gap-2 rounded-full border border-border-warm bg-chalk px-3 py-1.5 text-xs font-medium text-ink-main xl:inline-flex">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                scheduleStatus.isOpen ? 'bg-open-green' : 'bg-copper'
              }`}
              aria-hidden="true"
            />
            <span>{scheduleStatus.statusLabel}</span>
          </div>

          <a
            href={WORKSHOP_INFO.phoneHref}
            className="hidden min-h-[40px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-border-warm bg-chalk px-3 py-2 text-sm font-semibold text-ink-main transition-colors hover:border-copper/50 hover:bg-sheet sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
            <span className="tabular-data">{WORKSHOP_INFO.phoneDisplay}</span>
          </a>

          <a
            href="#formular-programare"
            className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center justify-center rounded-lg bg-copper px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-copper-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 sm:px-4 sm:text-sm"
          >
            Programează-te
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Închide meniul' : 'Deschide meniul'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-warm text-ink-main transition-colors hover:bg-chalk lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Scroll progress bar */}
      <div className="h-[2px] w-full bg-stone" aria-hidden="true">
        <div
          className="h-full bg-copper transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Meniu mobil"
          className="border-t border-border-warm bg-sheet px-4 pb-5 pt-3 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-border-warm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-between text-base font-medium text-ink-main transition-colors hover:text-copper"
              >
                <span>{link.mobileLabel}</span>
              </a>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-border-warm bg-chalk px-3.5 py-2.5 text-xs text-ink-muted">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                scheduleStatus.isOpen ? 'bg-open-green' : 'bg-copper'
              }`}
              aria-hidden="true"
            />
            <span>
              {scheduleStatus.statusLabel} · {scheduleStatus.detailLabel}
            </span>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
