# SITE_BLUEPRINT.md — Optimum Auto Invest Iași

Document intern creat conform regulii de aur a proiectului pentru a ști exact **ce s-a construit, de ce arată și funcționează așa** și **ce trebuie actualizat când clientul aprobă versiunea de producție**.

---

## 1. De ce este construit așa (Identitate & Diferențiere)
- **Fără fundal cu pătrățele / grilă:** Identitate proprie de atelier auto modern (`Asfalt #121417` + `Gunmetal #1B1F24` + `Creta Caldă #F5F2EB` + `Portocaliu Cupru #D94E1F`), complet diferită de site-urile anterioare.
- **Emblema reală decupată fără fundal:**
  - `public/images/logo-full-clean.png` (`520x469` PNG transparent cu textul complet `OPTIMUM AUTO INVEST`).
  - `public/images/logo-shield-clean.png` (`260x212` PNG transparent doar scutul, folosit în navbar-ul compact pe un singur rând alături de textul clar `Optimum Auto Invest · Service Auto Iași`).
- **Hero cu fotografie reală de atelier + rotițe discrete pe fundal:**
  - `public/images/workshop/audi-texa-ac.jpg` (fotografie reală cu Audi A6 negru, plăcuța `OPTIMUM AUTO` și stația A/C `TEXA Konfort 705R`) este randată pe toată lățimea Hero-ului cu gradient de lizibilitate + card editorial în dreapta împreună cu `logo-full-clean.png`.
  - `src/components/HeroGearBackdrop.tsx` adaugă două rotițe metalice subțiri pe fundal care se rotesc lent (`42s`/`56s`), respectând automat `prefers-reduced-motion: reduce`.
- **Galerie reală din atelier (`public/images/workshop/` — 6 fotografii optimizate <=1400px):**
  1. `audi-texa-ac.jpg` — Climatizare A/C pe Audi A6 cu stație TEXA Konfort 705R (R134a).
  2. `bmw-elevator-launch.jpg` — Hală service cu elevatoare LAUNCH 4000 kg și BMW Seria 3 la lucru.
  3. `volanta-luk-montaj.jpg` — Montaj volantă cu masă dublă LuK și blocaj distribuție.
  4. `motor-distributie-elring.jpg` — Asamblare motor cu cheie dinamometrică, fișă de cuplu și garnituri Elring.
  5. `motor-chiulasa-came.jpg` — Chiulasă DOHC curățată integral și arbori cu came.
  6. `motor-variatoare-sus.jpg` — Sincronizare și control variatoare de fază distribuție.

---

## 2. Date reale colectate despre firmă (`src/data/optimumData.ts`)
- **Denumire brand:** Optimum Auto Invest (`Service Auto Iași`)
- **Firmă juridică:** OPTIMUM AUTO INVEST S.R.L.
- **CUI:** `47963864`
- **Punct de lucru / Atelier:** Strada Sfântul Ioan nr. 1A, Iași (zona Aviației)
- **Sediu social:** Str. Crângului nr. 9A, Valea Adâncă, Miroslava, Iași
- **Telefon & WhatsApp programări:** `0769 205 957` (`tel:+40769205957` / `https://wa.me/40769205957`)
- **Program afișat:** Luni–Vineri `08:30 – 17:30`, Sâmbătă–Duminică `Închis` (calculat live în `Europe/Bucharest`)
- **Evaluări publice:** Scor `4.7 / 5` pe Google Maps și selecție *Firma de Aur* / *Șoimii Auto-moto* (mențiuni privind diagnosticarea rapidă, seriozitatea și explicațiile transparente).

---

## 3. Harta fișierelor și rolul lor
- `src/components/OptimumEmblem.tsx` — Afișează `logo-shield-clean.png` + titlul `Optimum Auto Invest` sau emblema completă `logo-full-clean.png`.
- `src/components/HeroGearBackdrop.tsx` — Rotițele discrete din fundalul Hero.
- `src/components/Header.tsx` — Bară sticky strict pe un singur rând (`flex-nowrap`), badge live program, telefon și CTA `Programează-te` -> `#formular-programare`.
- `src/components/Hero.tsx` — Hero atmosferic cu `hero-workshop.jpg` + `HeroGearBackdrop` + card dreapta cu sigla completă `logo-full-clean.png` și paralelax fin desktop.
- `src/components/ServicesSection.tsx` — Posturile de lucru interactive (`Revizie`, `Diagnoză`, `Frânare`, `Distribuție`, `Suspensie`, `Ambreiaj & Motor`) cu checklist real.
- `src/components/ProcessAndReviewsSection.tsx` — Proces în 4 pași + rezumatele reale ale evaluărilor de `4.7 / 5`.
- `src/components/ContactSection.tsx` — Orar live, telefon/WhatsApp, hartă Google Maps protejată GDPR și formular cu select inițial gol.

---

## 4. Checklist pentru versiunea finală de producție
1. **Poze reale din atelier (de pe Facebook):** Când owner-ul oferă pozele reale de pe pagina lor de Facebook (mașini pe elevator, echipa, hală), înlocuim `hero-workshop.jpg` și adăugăm o secțiune „Galerie din atelier” cu zoom/filtre.
2. **Recenzii nominale exacte:** Dacă dorește 3 recenzii exacte cu numele clienților din Google Maps, le înlocuim pe cele 3 carduri din `REVIEW_HIGHLIGHTS`.
3. **Formular real & SEO producție:** Conectare formular pe email/WhatsApp, eliminare banner `Concept demo`, configurare SSL + `sitemap.xml` + `Schema.org AutoRepair` + Search Console pe domeniul lor final.
