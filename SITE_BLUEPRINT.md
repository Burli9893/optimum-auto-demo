# SITE_BLUEPRINT.md — Optimum Auto Service Iași

Document intern creat conform regulii proiectului pentru a ști exact **ce s-a construit, de ce arată și funcționează așa** și **ce trebuie schimbat când clientul acceptă versiunea finală de producție**.

---

## 1. De ce este construit așa (Concept & Diferențiere)
- **Fără fundal cu pătrățele / grilă:** Spre deosebire de proiectele cu textură tip planșă tehnică, acest site folosește o identitate proprie de **atelier auto modern (Asfalt `#121417` + Metal `#1B1F24` + Creta Caldă `#F5F2EB` + Portocaliu Cupru `#D94E1F` inspirat de etrierele de frână)** cu lumină radială discretă și borduri curate.
- **Animații reale cu piese auto (`src/components/AutoPartsStage.tsx` & `src/components/ServicesSection.tsx`):**
  1. **Sistem de frânare:** disc de frână ventilat și perforat care se rotește continuu în interiorul etrierului (`rotor-spin`).
  2. **Kit Distribuție:** două roți dințate de distribuție (12 dinți și 8 dinți) angrenate în sensuri opuse cu raport real 2:3 (`gear-cw` / `gear-ccw`), plus o roată dințată minimalistă în secțiunea Servicii care se rotește sincron cu scroll-ul paginii.
  3. **Mecanică Motor:** secțiune animată cu piston, bielă și manivelă în mișcare alternativă (`piston-stroke`).
  4. Toate animațiile se opresc automat dacă utilizatorul are activat `prefers-reduced-motion: reduce`.

---

## 2. Date reale colectate despre firmă (`src/data/optimumData.ts`)
- **Denumire comercială:** Optimum Auto Service (Iași)
- **Firmă juridică:** OPTIMUM AUTO INVEST S.R.L.
- **CUI:** `47963864`
- **Punct de lucru / Atelier:** Strada Sfântul Ioan nr. 1A, Iași (zona Aviației)
- **Sediu social înregistrat:** Str. Crângului nr. 9A, Valea Adâncă, Miroslava, Iași
- **Telefon & WhatsApp programări:** `0769 205 957` (`tel:+40769205957` / `https://wa.me/40769205957`)
- **Program afișat:** Luni–Vineri `08:30 – 17:30`, Sâmbătă–Duminică `Închis` (calculat live în `Europe/Bucharest` prin `src/utils/schedule.ts`)
- **Reputație Google Maps:** `5.0 / 5` (apreciat pentru diagnostic rapid și corect, transparență la preț, seriozitate și amabilitate)
- **Prezență online existentă la creare:** Doar Google Maps și Facebook (fără site web propriu).

---

## 3. Harta fișierelor și rolul lor
- `src/components/OptimumEmblem.tsx` — Emblema vectorială demo (disc + etrier + wordmark `Optimum Auto`). **Aici se înlocuiește cu sigla oficială de pe Facebook** dacă proprietarul ne-o trimite în format PNG/SVG.
- `src/components/Header.tsx` — Meniu sticky strict pe un singur rând (`flex-nowrap`), badge status live pe desktop mare, telefon `0769 205 957`, buton `Programează-te` cu scroll direct la `#formular-programare`.
- `src/components/Hero.tsx` — Zona principală pe fundal Asphalt `#121417`, CTA-uri spre formular și apel direct, plus scena interactivă `AutoPartsStage` cu selector pentru cele 3 ansamble mecanice animate.
- `src/components/ServicesSection.tsx` — Cele 6 servicii principale (*Revizie periodică*, *Diagnoză computerizată*, *Sistem de frânare*, *Kit Distribuție*, *Suspensie & Direcție*, *Ambreiaj & Mecanică Motor*) cu checklist de verificare și preselectare în formular.
- `src/components/ProcessAndReviewsSection.tsx` — Fluxul de lucru în 4 pași (de la programare până la deviz aprobat și garanție) + evidențierea recenziilor reale de 5 stele.
- `src/components/ContactSection.tsx` — Program live săptămânal, butoane directe Telefon / WhatsApp, hartă Google Maps protejată GDPR și formular de programare (cu select-ul inițial gol).
- `src/components/CookieBanner.tsx`, `src/components/LegalModal.tsx`, `src/components/MobileActionBar.tsx` — Conformitate GDPR, setări cookie și bară de acțiune rapidă jos pe telefon (`Sună`, `Servicii`, `Programare`).

---

## 4. Checklist de trecere de la Demo la Produs Final (când clientul acceptă)
1. **Identitate vizuală:** Cere proprietarului sigla originală de pe Facebook (PNG transparent / SVG) + 4–8 poze reale din atelier (elevator, diagnoză, fațadă Str. Sfântul Ioan 1A) și înlocuiește emblema SVG din `OptimumEmblem.tsx` + adaugă o galerie foto dedicată.
2. **Conectare formular real:** Înlocuiește simularea `Mod Demo` din `ContactSection.tsx` cu trimitere reală (email prin Formspree/Resend/SMTP pe adresa lor + buton direct de trimitere pre-completată pe WhatsApp `0769 205 957`).
3. **Verificare date finale cu owner-ul:** Confirmă dacă mai au adresă de email oficială, servicii suplimentare (ex. ITP partener, încărcare freon A/C, reglaj geometrie) și program exact Sâmbătă.
4. **Domeniu & SEO producție:** Elimină bannerul `Concept demo` din `Header.tsx`, actualizează `index.html` + `sitemap.xml` + `robots.txt` + date structurate `AutoRepair` Schema.org pentru domeniul ales de client (ex. `optimumautoiasi.ro`), activează SSL și trimite în Google Search Console + profilul Google Business.
