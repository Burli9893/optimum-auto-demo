export interface AutoServiceItem {
  id: string;
  name: string;
  subsystem: string;
  durationHint: string;
  summary: string;
  checklist: string[];
}

export interface ReviewHighlight {
  id: string;
  aspect: string;
  summary: string;
  sourceLabel: string;
}

export interface WorkshopPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  group: 'atelier' | 'motoare';
}

export const WORKSHOP_INFO = {
  brand: 'Optimum Auto Invest',
  shortBrand: 'Optimum Auto Invest',
  legalName: 'OPTIMUM AUTO INVEST S.R.L.',
  cui: '47963864',
  city: 'Iași',
  workshopAddress: 'Strada Sfântul Ioan nr. 1A, Iași',
  zoneHint: 'Zona Aviației · Iași',
  legalAddress: 'Str. Crângului nr. 9A, Valea Adâncă, Miroslava, Iași',
  phoneDisplay: '0769 205 957',
  phoneHref: 'tel:+40769205957',
  whatsappHref: 'https://wa.me/40769205957',
  googleRating: '4.7',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Strada+Sfantul+Ioan+1A+Iasi+Optimum+Auto+Service',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Strada+Sf%C3%A2ntul+Ioan+1A,+Ia%C8%99i&output=embed',
  headline: 'Mecanică precisă, diagnoză corectă și deviz clar — în Iași.',
  subheadline:
    'Optimum Auto Invest — service auto multimarcă pe Strada Sfântul Ioan nr. 1A. Verificăm tehnic problema înainte de comandă, explicăm clar fiecare piesă înlocuită și lucrăm curat, la programări punctuale.',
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
  },
  {
    id: 'clima-ac',
    name: 'Climatizare A/C & Încărcare Freon (TEXA 705R)',
    subsystem: 'Confort & Climatizare',
    durationHint: '45 – 60 min',
    summary:
      'Încărcare freon R134a, recuperare agent frigorific, testare automată la vacuum și verificare etanșeitate instalație A/C cu stație profesională TEXA Konfort 705R.',
    checklist: [
      'Vidare completă și test etanșeitate înainte de încărcare',
      'Dozare exactă freon R134a și ulei compresor',
      'Verificare temperatură refulare la gurile de ventilație',
    ],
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
  },
  {
    id: 'suspensie',
    name: 'Suspensie, Direcție & Articole Rulare',
    subsystem: 'Stabilitate & Confort',
    durationHint: '1 – 3 ore',
    summary:
      'Eliminăm bătăile și jocurile din trenul de rulare: brațe, pivoți, capete de bară, bielete antiruliu, bucșe, amortizoare, arcuri și rulmenți de roată.',
    checklist: [
      'Verificare pe elevator LAUNCH pentru fiecare articulație',
      'Strângere bucșe la poziția normală de rulare',
      'Control burdufuri planetare și casetă de direcție',
    ],
  },
  {
    id: 'ambreiaj-motor',
    name: 'Ambreiaj, Volantă & Mecanică Motor',
    subsystem: 'Transmisie & Propulsie',
    durationHint: '4 – 8 ore',
    summary:
      'Înlocuire kit ambreiaj și volantă cu masă dublă LuK, garnituri Elring, rectificare și recondiționare chiulasă, strângere la cheie dinamometrică și reparații complexe de motor.',
    checklist: [
      'Montaj volantă masă dublă LuK & garnituri Elring',
      'Asamblare chiulasă și arbori cu came cu strângere la cuplu',
      'Testare dinamică și verificare etanșeitate post-montaj',
    ],
  },
];

export const WORKSHOP_GALLERY: WorkshopPhoto[] = [
  {
    id: 'w-audi-ac',
    src: './images/workshop/audi-texa-ac.jpg',
    alt: 'Audi A6 negru în atelierul Optimum Auto conectat la stația A/C TEXA Konfort 705R',
    title: 'Climatizare A/C · TEXA Konfort 705R',
    caption: 'Audi A6 conectat la stația automată TEXA 705R pentru testare și încărcare freon R134a.',
    group: 'atelier',
  },
  {
    id: 'w-bmw-lift',
    src: './images/workshop/bmw-elevator-launch.jpg',
    alt: 'BMW Seria 3 ridicat pe elevator LAUNCH 4000 kg în hala Optimum Auto',
    title: 'Hală dotată cu elevatoare LAUNCH 4t',
    caption: 'BMW Seria 3 pe elevator hidraulic LAUNCH în timpul verificării de tren de rulare și revizie.',
    group: 'atelier',
  },
  {
    id: 'w-volanta-luk',
    src: './images/workshop/volanta-luk-montaj.jpg',
    alt: 'Montaj volantă cu masă dublă LuK și blocaj de distribuție pe motor desfăcut',
    title: 'Montaj volantă masă dublă LuK',
    caption: 'Asamblare motor cu volantă nouă cu masă dublă LuK și cală de blocare distribuție.',
    group: 'motoare',
  },
  {
    id: 'w-motor-elring',
    src: './images/workshop/motor-distributie-elring.jpg',
    alt: 'Motor în montaj cu cheie dinamometrică, schemă de strângere și garnituri Elring',
    title: 'Asamblare cu cheie dinamometrică & Elring',
    caption: 'Strângere chiulasă după fișa de cuplu OEM, cu cheie dinamometrică și garnituri Elring.',
    group: 'motoare',
  },
  {
    id: 'w-chiulasa-came',
    src: './images/workshop/motor-chiulasa-came.jpg',
    alt: 'Chiulasă curățată cu doi arbori cu came și variatoare montate pe banc',
    title: 'Chiulasă DOHC recondiționată pe banc',
    caption: 'Chiulasă curățată integral, pregătită cu lagărele și arborii cu came verificați.',
    group: 'motoare',
  },
  {
    id: 'w-variatoare',
    src: './images/workshop/motor-variatoare-sus.jpg',
    alt: 'Vedere de sus asupra variatoarelor de distribuție și arborilor cu came',
    title: 'Sincronizare variatoare fază distribuție',
    caption: 'Control de precizie la montajul roților variatoare de distribuție și arborilor cu came.',
    group: 'motoare',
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
    aspect: 'Diagnostic rapid și intervenții dificile',
    summary:
      'Evaluările publice apreciază promptitudinea în diagnosticare și seriozitatea inclusiv la mașini mai vechi sau cu defecțiuni greu de depistat.',
    sourceLabel: 'Evaluări Google Maps · 4.7 / 5',
  },
  {
    id: 'rev-2',
    aspect: 'Transparență și explicații pe înțeles',
    summary:
      'Clienții menționează constant comunicarea deschisă, personalul amabil și faptul că fiecare lucrare este explicată clar înainte de montaj.',
    sourceLabel: 'Selecție Firma de Aur & Șoimii Auto-moto',
  },
  {
    id: 'rev-3',
    aspect: 'Calitate menținută în Iași',
    summary:
      'Inclus în topurile locale de calitate (Firma de Aur & Șoimii Auto-moto) pe baza recenziilor reale ale șoferilor care revin la atelier.',
    sourceLabel: 'Optimum Auto Invest S.R.L.',
  },
];
