export type MechanicalSystem = 'brakes' | 'timing' | 'engine';

export interface AutoServiceItem {
  id: string;
  name: string;
  subsystem: string;
  durationHint: string;
  summary: string;
  checklist: string[];
  heroPart: MechanicalSystem;
}

export interface ReviewHighlight {
  id: string;
  aspect: string;
  summary: string;
  sourceLabel: string;
}

export const WORKSHOP_INFO = {
  brand: 'Optimum Auto Service',
  shortBrand: 'Optimum Auto',
  legalName: 'OPTIMUM AUTO INVEST S.R.L.',
  cui: '47963864',
  city: 'Iași',
  workshopAddress: 'Strada Sfântul Ioan nr. 1A, Iași',
  zoneHint: 'Zona Aviației · Iași',
  legalAddress: 'Str. Crângului nr. 9A, Valea Adâncă, Miroslava, Iași',
  phoneDisplay: '0769 205 957',
  phoneHref: 'tel:+40769205957',
  whatsappHref: 'https://wa.me/40769205957',
  googleRating: '5.0',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Strada+Sfantul+Ioan+1A+Iasi+Optimum+Auto+Service',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Strada+Sf%C3%A2ntul+Ioan+1A,+Ia%C8%99i&output=embed',
  headline: 'Mecanică precisă, diagnoză corectă și deviz clar — în Iași.',
  subheadline:
    'Service auto multimarcă pe Strada Sfântul Ioan nr. 1A. Verificăm tehnic problema înainte de comandă, explicăm clar fiecare piesă înlocuită și lucrăm curat, la programări punctuale.',
};

export const AUTO_SERVICES: AutoServiceItem[] = [
  {
    id: 'revizie',
    name: 'Revizie periodică (Ulei & Filtre)',
    subsystem: 'Întreținere motor',
    durationHint: '45 – 90 min',
    summary:
      'Schimb ulei motor conform normei constructorului și înlocuire completă filtre (ulei, aer, combustibil, habitaclu), plus verificare vizuală 12 puncte pe elevator.',
    checklist: [
      'Ulei cu normă exactă OEM & filtre calitate OE',
      'Resetare interval service în computerul de bord',
      'Control scurgeri, nivel lichide, frâne și articulații',
    ],
    heroPart: 'engine',
  },
  {
    id: 'diagnoza',
    name: 'Diagnoză computerizată multimarcă',
    subsystem: 'Electronică & Injecție',
    durationHint: '30 – 60 min',
    summary:
      'Identificare rapidă și corectă a erorilor din modulele motorului, ABS/ESP, DPF, turbină sau instalație electrică, urmată de interpretare reală — nu doar ștergere de coduri.',
    checklist: [
      'Citire coduri defect și parametri live în sarcină',
      'Testare injectoare, presiune rampă, EGR și turbină',
      'Verificare baterie, alternator și încărcare 12V',
    ],
    heroPart: 'engine',
  },
  {
    id: 'franare',
    name: 'Sistem de frânare',
    subsystem: 'Siguranță activă',
    durationHint: '1 – 2 ore',
    summary:
      'Înlocuire discuri, plăcuțe, saboți, etriere blocate și conducte de frână, plus curățare culise și înlocuire lichid DOT4 cu aerisire completă.',
    checklist: [
      'Curățare și gresare ghidaje/culise etrier la fiecare schimb',
      'Verificare grosime disc și echilibru punte spate/față',
      'Testare punct de fierbere lichid frână DOT4',
    ],
    heroPart: 'brakes',
  },
  {
    id: 'distributie',
    name: 'Kit Distribuție (Curea / Lanț)',
    subsystem: 'Sincronizare motor',
    durationHint: '3 – 6 ore',
    summary:
      'Montaj precis cu cale de blocare dedicate pentru distribuții pe curea sau lanț, pompă de apă, role ghidare și întinzătoare, cu strângere la cuplu calibrat.',
    checklist: [
      'Calare distribuție cu truse dedicate fiecărui cod motor',
      'Înlocuire pompă apă, simeringuri și curea accesorii',
      'Aerisire instalație răcire și test temperatură lucru',
    ],
    heroPart: 'timing',
  },
  {
    id: 'suspensie',
    name: 'Suspensie, Direcție & Articole Rulare',
    subsystem: 'Stabilitate & Confort',
    durationHint: '1 – 3 ore',
    summary:
      'Eliminăm bătăile și jocurile din trenul de rulare: brațe, pivoți, capete de bară, bielete antiruliu, bucșe, amortizoare, arcuri și rulmenți de roată.',
    checklist: [
      'Verificare pe elevator pentru fiecare articulație și pivot',
      'Strângere bucșe la poziția normală de rulare',
      'Control burdufuri planetare și casetă de direcție',
    ],
    heroPart: 'brakes',
  },
  {
    id: 'ambreiaj-motor',
    name: 'Ambreiaj, Volantă & Mecanică Motor',
    subsystem: 'Transmisie & Propulsie',
    durationHint: '4 – 8 ore',
    summary:
      'Înlocuire kit ambreiaj și volantă cu masă dublă, rulment hidraulic, garnituri chiulasă/carter, termostate, galerie admisie și reparații complexe ale motorului.',
    checklist: [
      'Inspecție volantă masă dublă și cilindru receptor hidraulic',
      'Verificare nivel ulei cutie de viteze manuală/automată',
      'Testare dinamică și verificare etanșeitate post-montaj',
    ],
    heroPart: 'timing',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Programare scurtă & Serie VIN',
    detail: 'Ne spui simptomele și modelul mașinii; pregătim din timp variantele compatibile de piese.',
  },
  {
    step: '02',
    title: 'Constatare reală pe elevator',
    detail: 'Verificăm mecanic și cu testerul înainte să comandăm piese — nu schimbăm pe ghicite.',
  },
  {
    step: '03',
    title: 'Deviz transparent înainte de lucru',
    detail: 'Aprobi clar costul pieselor și manoperei înainte de intervenție, fără costuri ascunse.',
  },
  {
    step: '04',
    title: 'Montaj curat & Verificare finală',
    detail: 'Primești mașina verificată și explicații clare despre ce s-a înlocuit și starea viitoare.',
  },
];

export const REVIEW_HIGHLIGHTS: ReviewHighlight[] = [
  {
    id: 'rev-1',
    aspect: 'Diagnostic rapid și la obiect',
    summary:
      'Clienții din Iași evidențiază identificarea corectă a defectului din prima vizită, fără înlocuiri inutile de piese.',
    sourceLabel: 'Profil Google Maps · 5.0 / 5',
  },
  {
    id: 'rev-2',
    aspect: 'Comunicare clară și seriozitate',
    summary:
      'Personal amabil care explică pe înțeles problema tehnică, arată piesele uzate și respectă termenul stabilit.',
    sourceLabel: 'Recenzii clienți Iași · 5.0 / 5',
  },
  {
    id: 'rev-3',
    aspect: 'Lucrări curate și preț corect',
    summary:
      'Raport corect între calitatea pieselor montate, atenția la montaj și prețul final comunicat transparent.',
    sourceLabel: 'Optimum Auto Service · Iași',
  },
];
