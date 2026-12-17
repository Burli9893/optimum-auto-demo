import { X } from 'lucide-react';
import { WORKSHOP_INFO } from '../data/optimumData';

export type LegalTab = 'gdpr' | 'termeni' | null;

interface LegalModalProps {
  tab: LegalTab;
  onChangeTab: (tab: LegalTab) => void;
}

export default function LegalModal({ tab, onChangeTab }: LegalModalProps) {
  if (!tab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Informații legale"
      className="fixed inset-0 z-50 flex items-center justify-center bg-asphalt/75 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-warm bg-sheet p-5 text-ink-main shadow-2xl sm:p-7">
        <div className="flex items-center justify-between border-b border-border-warm pb-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onChangeTab('gdpr')}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold ${
                tab === 'gdpr' ? 'bg-asphalt text-white' : 'bg-chalk text-ink-muted'
              }`}
            >
              Politică GDPR
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('termeni')}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold ${
                tab === 'termeni' ? 'bg-asphalt text-white' : 'bg-chalk text-ink-muted'
              }`}
            >
              Termeni &amp; Condiții
            </button>
          </div>

          <button
            type="button"
            onClick={() => onChangeTab(null)}
            aria-label="Închide fereastra"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-warm hover:bg-chalk"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
          {tab === 'gdpr' ? (
            <>
              <h3 className="font-display text-lg font-bold text-ink-main">
                Prelucrarea datelor cu caracter personal (GDPR)
              </h3>
              <p>
                Această pagină este un concept demo propus pentru{' '}
                <strong>{WORKSHOP_INFO.brand}</strong> ({WORKSHOP_INFO.legalName}, CUI{' '}
                {WORKSHOP_INFO.cui}). Datele completate în formular sunt validate exclusiv local
                în browser și nu sunt transmise către servere externe.
              </p>
              <p>
                În versiunea finală de producție, datele sunt transmise exclusiv către service
                pentru programări și identificarea pieselor compatibile după seria de șasiu (VIN).
              </p>
            </>
          ) : (
            <>
              <h3 className="font-display text-lg font-bold text-ink-main">
                Termeni și condiții de utilizare (Concept Demo)
              </h3>
              <p>
                Datele publice afișate (adresă punct de lucru {WORKSHOP_INFO.workshopAddress}, telefon{' '}
                {WORKSHOP_INFO.phoneDisplay}, program și evaluări) reflectă profilul public al
                atelierului din Iași.
              </p>
              <p>
                La activarea versiunii finale pe domeniu propriu, se vor adăuga fotografiile reale
                din atelier și emblema oficială a companiei.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
