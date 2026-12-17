import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { AUTO_SERVICES, WORKSHOP_INFO } from '../data/optimumData';
import { useReveal } from '../hooks/useReveal';
import { LiveScheduleStatus, WEEKLY_SCHEDULE } from '../utils/schedule';

interface ContactSectionProps {
  selectedServiceId: string;
  onSelectServiceId: (id: string) => void;
  mapsAllowed: boolean;
  onAllowMaps: () => void;
  onOpenPrivacy: () => void;
  scheduleStatus: LiveScheduleStatus;
}

export default function ContactSection({
  selectedServiceId,
  onSelectServiceId,
  mapsAllowed,
  onAllowMaps,
  onOpenPrivacy,
  scheduleStatus,
}: ContactSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [carModel, setCarModel] = useState('');
  const [vin, setVin] = useState('');
  const [notes, setNotes] = useState('');
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demoSubmitted, setDemoSubmitted] = useState<{
    name: string;
    serviceName: string;
  } | null>(null);

  useEffect(() => {
    setDemoSubmitted(null);
  }, [selectedServiceId]);

  const selectedServiceName =
    AUTO_SERVICES.find((s) => s.id === selectedServiceId)?.name ??
    'Verificare tehnică / Programare service';

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || name.trim().length < 2) {
      setError('Te rugăm să completezi numele tău.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 6) {
      setError('Te rugăm să introduci un număr de telefon valid.');
      return;
    }
    if (!carModel.trim() || carModel.trim().length < 3) {
      setError('Indică pe scurt marca și modelul mașinii (ex. Skoda Octavia 2017).');
      return;
    }
    if (!gdprAccepted) {
      setError('Bifează acordul GDPR pentru prelucrarea datelor de contact.');
      return;
    }

    setDemoSubmitted({
      name: name.trim(),
      serviceName: selectedServiceName,
    });
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="bg-chalk py-16 text-ink-main sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="max-w-2xl border-b border-border-warm pb-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
            Programare atelier, Orar &amp; Locație Iași
          </h2>
          <p className="mt-2.5 text-base text-ink-muted">
            Sună direct pentru programări rapide sau completează formularul cu modelul mașinii și
            seria VIN pentru constatare și deviz înainte de montaj.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Schedule, Phone/WhatsApp, GDPR Map */}
          <div className="space-y-6 lg:col-span-6">
            {/* Live Schedule */}
            <div className="rounded-2xl border border-border-warm bg-sheet p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-warm pb-4">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-copper" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-ink-main">
                    Program de lucru atelier
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    scheduleStatus.isOpen
                      ? 'bg-emerald-50 text-open-green'
                      : 'bg-copper-soft text-copper-deep'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      scheduleStatus.isOpen ? 'bg-open-green' : 'bg-copper'
                    }`}
                    aria-hidden="true"
                  />
                  {scheduleStatus.statusLabel}
                </span>
              </div>

              <dl className="mt-4 divide-y divide-border-warm text-sm">
                {WEEKLY_SCHEDULE.map((row, idx) => {
                  const isToday = idx === scheduleStatus.todayIndex;
                  return (
                    <div
                      key={row.day}
                      className={`flex items-center justify-between py-2.5 ${
                        isToday ? 'font-semibold text-ink-main' : 'text-ink-muted'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{row.day}</span>
                        {isToday ? (
                          <span className="rounded bg-copper-soft px-2 py-0.5 text-xs font-semibold text-copper-deep">
                            Astăzi
                          </span>
                        ) : null}
                      </dt>
                      <dd className="tabular-data">{row.hours}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            {/* Direct Phone & WhatsApp Card */}
            <div className="rounded-2xl border border-border-warm bg-sheet p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold text-ink-main">
                Contact direct Optimum Auto Service
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink-main">
                      {WORKSHOP_INFO.workshopAddress}
                    </dt>
                    <dd className="mt-0.5 text-ink-muted">{WORKSHOP_INFO.zoneHint}</dd>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                  <a
                    href={WORKSHOP_INFO.phoneHref}
                    className="tabular-data font-semibold text-ink-main hover:text-copper"
                  >
                    {WORKSHOP_INFO.phoneDisplay}
                  </a>
                </div>
              </dl>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={WORKSHOP_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-asphalt px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-gunmetal"
                >
                  <Phone className="h-4 w-4 text-copper" aria-hidden="true" />
                  <span>Sună atelierul</span>
                </a>
                <a
                  href={WORKSHOP_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-border-warm bg-chalk px-4 py-2 text-xs font-semibold text-ink-main transition-colors hover:border-copper hover:text-copper"
                >
                  <MessageCircle className="h-4 w-4 text-open-green" aria-hidden="true" />
                  <span>Scrie pe WhatsApp</span>
                </a>
              </div>
            </div>

            {/* GDPR Protected Map */}
            <div className="overflow-hidden rounded-2xl border border-border-warm bg-sheet">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-warm bg-stone px-4 py-2.5">
                <span className="text-xs font-semibold text-ink-main">
                  Localizare Google Maps · Str. Sfântul Ioan 1A
                </span>
                <a
                  href={WORKSHOP_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-copper-deep hover:underline"
                >
                  Deschide în Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {mapsAllowed ? (
                <iframe
                  title="Hartă Optimum Auto Service Iași — Strada Sfântul Ioan 1A"
                  src={WORKSHOP_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-60 w-full border-0"
                />
              ) : (
                <div className="flex flex-col items-start justify-between gap-4 bg-asphalt p-5 text-white sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <p className="inline-flex items-center gap-2 text-sm font-semibold">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                      Hartă externă protejată GDPR
                    </p>
                    <p className="text-xs leading-relaxed text-slate-300">
                      Harta Google Maps ({WORKSHOP_INFO.workshopAddress}) se încarcă exclusiv cu
                      acordul tău.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onAllowMaps}
                    className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center rounded-xl bg-copper px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-copper-hover sm:w-auto"
                  >
                    Încarcă harta
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Demo Appointment Form */}
          <div className="lg:col-span-6">
            <div
              id="formular-programare"
              className="scroll-mt-28 rounded-2xl border border-border-warm bg-sheet p-5 shadow-sm sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-warm pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink-main">
                    Solicită programare în service
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">
                    Mod Demo — solicitarea este simulată local, fără expediere către server.
                  </p>
                </div>
                <span className="rounded-full bg-copper-soft px-3 py-1 text-xs font-semibold text-copper-deep">
                  Mod Demo
                </span>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <div>
                  <label htmlFor="opt-svc" className="block text-sm font-semibold text-ink-main">
                    Serviciu / Intervenție dorită
                  </label>
                  <select
                    id="opt-svc"
                    value={selectedServiceId}
                    onChange={(e) => onSelectServiceId(e.target.value)}
                    className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-warm bg-chalk px-3.5 py-2.5 text-sm text-ink-main focus:border-copper focus:bg-sheet focus:outline-none"
                  >
                    <option value="">Alege serviciul dorit (opțional)...</option>
                    {AUTO_SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="opt-name" className="block text-sm font-semibold text-ink-main">
                      Nume complet
                    </label>
                    <input
                      id="opt-name"
                      type="text"
                      placeholder="Ex. Radu Ionescu"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-warm bg-chalk px-3.5 py-2.5 text-sm text-ink-main focus:border-copper focus:bg-sheet focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="opt-phone" className="block text-sm font-semibold text-ink-main">
                      Telefon
                    </label>
                    <input
                      id="opt-phone"
                      type="tel"
                      placeholder="07xx xxx xxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-warm bg-chalk px-3.5 py-2.5 text-sm text-ink-main focus:border-copper focus:bg-sheet focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="opt-car" className="block text-sm font-semibold text-ink-main">
                      Mașină (marcă, model, an)
                    </label>
                    <input
                      id="opt-car"
                      type="text"
                      placeholder="Ex. Audi A4 B9 2.0 TDI 2018"
                      value={carModel}
                      onChange={(e) => setCarModel(e.target.value)}
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-warm bg-chalk px-3.5 py-2.5 text-sm text-ink-main focus:border-copper focus:bg-sheet focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="opt-vin" className="block text-sm font-semibold text-ink-main">
                      Serie șasiu / VIN (opțional)
                    </label>
                    <input
                      id="opt-vin"
                      type="text"
                      maxLength={17}
                      placeholder="17 caractere din talon…"
                      value={vin}
                      onChange={(e) => setVin(e.target.value.toUpperCase())}
                      className="tabular-data mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-warm bg-chalk px-3.5 py-2.5 text-sm text-ink-main focus:border-copper focus:bg-sheet focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="opt-notes" className="block text-sm font-semibold text-ink-main">
                    Simptome / Zi preferată (opțional)
                  </label>
                  <textarea
                    id="opt-notes"
                    rows={3}
                    placeholder="Descrie pe scurt zgomotul, martorul aprins în bord sau ziua preferată pentru verificare..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1.5 block w-full rounded-xl border border-border-warm bg-chalk px-3.5 py-2.5 text-sm text-ink-main focus:border-copper focus:bg-sheet focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-ink-muted">
                  <input
                    type="checkbox"
                    checked={gdprAccepted}
                    onChange={(e) => setGdprAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-copper"
                  />
                  <span>
                    Sunt de acord cu prelucrarea datelor exclusiv pentru confirmarea programării
                    conform{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="font-semibold text-copper-deep underline underline-offset-2"
                    >
                      Politicii GDPR
                    </button>
                    .
                  </span>
                </label>

                {error ? (
                  <p role="alert" className="rounded-xl bg-copper-soft px-3.5 py-2.5 text-xs font-medium text-copper-deep">
                    {error}
                  </p>
                ) : null}

                {demoSubmitted ? (
                  <div
                    role="status"
                    className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs leading-relaxed text-emerald-950"
                  >
                    <p className="inline-flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="h-4 w-4 text-open-green" aria-hidden="true" />
                      Programare validată în Mod Demo
                    </p>
                    <p className="mt-1">
                      Mulțumim, <strong>{demoSubmitted.name}</strong>! Solicitarea pentru{' '}
                      <strong>{demoSubmitted.serviceName}</strong> a fost simulată local. Pentru
                      programare reală imediată la Optimum Auto Service, sună la{' '}
                      <a href={WORKSHOP_INFO.phoneHref} className="tabular-data font-semibold underline">
                        {WORKSHOP_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>
                ) : null}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-copper px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-copper-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Trimite cererea de programare (Demo)</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
