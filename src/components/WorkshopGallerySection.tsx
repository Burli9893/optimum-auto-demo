import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { useEffect, useState } from 'react';
import { WORKSHOP_GALLERY, WorkshopPhoto } from '../data/optimumData';
import { useReveal } from '../hooks/useReveal';

type GalleryFilter = 'toate' | WorkshopPhoto['group'];

const GALLERY_FILTERS: Array<{ id: GalleryFilter; label: string }> = [
  { id: 'toate', label: `Toate (${WORKSHOP_GALLERY.length})` },
  {
    id: 'atelier',
    label: `Atelier & Climă A/C (${WORKSHOP_GALLERY.filter((p) => p.group === 'atelier').length})`,
  },
  {
    id: 'motoare',
    label: `Motoare & Volantă (${WORKSHOP_GALLERY.filter((p) => p.group === 'motoare').length})`,
  },
];

export default function WorkshopGallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('toate');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { ref, visible } = useReveal<HTMLElement>();

  const photos =
    filter === 'toate'
      ? WORKSHOP_GALLERY
      : WORKSHOP_GALLERY.filter((p) => p.group === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight')
        setActiveIndex((i) => (i === null ? null : (i + 1) % photos.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] ?? null : null;

  return (
    <section
      id="galerie"
      ref={ref}
      className="border-b border-border-warm bg-chalk py-16 text-ink-main sm:py-20"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="flex flex-col justify-between gap-6 border-b border-border-warm pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
              Lucrări reale din atelierul Optimum Auto Invest
            </h2>
            <p className="mt-2.5 text-base text-ink-muted">
              Echipamente din hală și reparații reale de motoare, distribuții și ambreiaje — apasă
              pe orice imagine pentru a o mări.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrează galeria atelierului"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
          >
            {GALLERY_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(f.id);
                    setActiveIndex(null);
                  }}
                  className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-asphalt text-white'
                      : 'border border-border-warm bg-sheet text-ink-muted hover:text-ink-main'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Aligned Editorial Photo Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-sheet text-left transition-all hover:-translate-y-0.5 hover:border-copper/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-asphalt">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-asphalt/80 text-white opacity-90 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="p-4">
                <h3 className="font-display text-sm font-bold text-ink-main sm:text-base">
                  {photo.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-asphalt/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-gunmetal shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white">
              <div>
                <p className="font-display text-sm font-bold">{activePhoto.title}</p>
                <p className="text-xs text-slate-300">{activePhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Închide imaginea"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-asphalt p-2 sm:p-4">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[72vh] w-auto rounded-lg object-contain"
              />
            </div>

            {photos.length > 1 ? (
              <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-xs text-slate-300">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((i) => (i === null ? 0 : (i - 1 + photos.length) % photos.length))
                  }
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 font-semibold text-white hover:bg-white/10"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Înapoi
                </button>
                <span className="tabular-data">
                  {(activeIndex ?? 0) + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((i) => (i === null ? 0 : (i + 1) % photos.length))
                  }
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 font-semibold text-white hover:bg-white/10"
                >
                  Înainte
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
