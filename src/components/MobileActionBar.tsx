import { CalendarCheck2, Phone, Wrench } from 'lucide-react';
import { WORKSHOP_INFO } from '../data/optimumData';

export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border-warm bg-sheet/95 px-3 pt-2 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-3 gap-2 pb-2">
        <a
          href={WORKSHOP_INFO.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border-warm bg-chalk px-2 text-xs font-semibold text-ink-main"
        >
          <Phone className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
          <span>Sună</span>
        </a>
        <a
          href="#servicii"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border-warm bg-chalk px-2 text-xs font-semibold text-ink-main"
        >
          <Wrench className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
          <span>Servicii</span>
        </a>
        <a
          href="#formular-programare"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-copper px-2 text-xs font-semibold text-white"
        >
          <CalendarCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Programare</span>
        </a>
      </div>
    </div>
  );
}
