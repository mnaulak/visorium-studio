# MotionSites.ai: gratismallar och vad som passar Visorium Studio

*Research 2026-11-30. Inga ändringar i sajtens kod.*

---

## 0. Metod och begränsningar

- **Startsidan, galleriet, `/unlimited`, `/terms`, `/refund-policy`, `/3d-websites` och `/backgrounds`** hämtades med `curl` och renderades i headless Chromium (Playwright). Sajten är en React/Vite-SPA (byggd på Lovable), så allt innehåll laddas med JavaScript.
- **Gratisfiltret.** Galleriet har filtret *Pricing → Free / Premium*. Varje mall har flaggan `free` (eller `is_free`). Listan nedan kommer från två källor som stämmer överens: sajtens eget Free-filter i webbläsaren och mall-datat i JS-bundlen (`/assets/index-CZjdqQEf.js`, 122 mallar, varav **42 med `free: true`**).
- **Det gick inte att nå:** sajtens databas-API (Supabase). Där ligger prompttexterna och eventuella mallar som bara finns i databasen. Exakt fel från miljön:
  ```
  curl: (56) CONNECT tunnel failed, response 403
  [agent-proxy] mjofeydconwqhnyyylsd.supabase.co:443 — connect_rejected, HTTP 403
  ```
  I webbläsaren gav "Copy Prompt" därför felet *"Unable to copy – Could not fetch prompt text."* Det får tre följder:
  1. **Rörelsebeskrivningarna** bygger på sajtens egna förhandsvisnings-GIF:ar. Jag tog fem bildrutor per mall och granskade dem. Prompttexten har jag inte läst.
  2. **Tekniken** står inte per mall. Alla är AI-prompts som klistras in i Lovable, Bolt, Cursor, Claude, Google AI Studio eller Manus. Det som genereras blir i praktiken React + Tailwind (ofta med framer-motion). **Inga av dem är Framer- eller Webflow-mallar.** "Teknik" i tabellen betyder därför "AI-prompt → React/Tailwind".
  3. **Mallar som bara finns i databasen** och är gratis kan saknas i listan. `/3d-websites` och `/backgrounds` visade bara rubriker, eftersom deras innehåll också kommer från Supabase.

## 1. Pris och licens

| Plan | Pris | Kommentar |
|---|---|---|
| **Free** (inget konto krävs för gratismallar) | $0 | Prompttexten för mallar märkta *Free* kan kopieras ("Copy Prompt"). |
| 3 månader | $129 | Max 3 promptkopior per dag ("fair use") |
| År | $279 | Obegränsat |
| Livstid | $399 (ord. $759) | Obegränsat + uppdateringar |
| Promptpaket | $49 för 2–10 | Engångsköp |

**Licens (Terms of Use).** Det finns ingen separat gratislicens. Samma villkor gäller alla:
- ✅ Du får kopiera prompttext och källkod till egna projekt, ändra i den och publicera eller sälja de sajter du bygger ("Websites and apps you build with our prompts are yours"). Betalplanerna anger "For personal & client work".
- ❌ Du får inte sälja vidare, sprida eller dela själva prompttexten eller källkoden. Du får inte heller publicera biblioteket igen.
- ⚠️ **Videobakgrunderna, designen och varumärket tillhör MotionSites.** Många mallar bygger på deras hostade MP4-filer (`d8j0ntlcm91z4.cloudfront.net/...`).

> **Notera för Visorium:** `experience.js:153` laddar redan hero-videon från samma CloudFront-konto (`user_38xzZboKViGWJOttwIXH07lWA1P/...`) som MotionSites egna videor. Det är hotlinkning mot deras CDN. Den kan försvinna eller bytas ut när som helst, och licensen täcker inte uttryckligen videofiler. Ladda hellre ner en egen kopia (om licensen tillåter det) eller byt till eget material.

## 2. Alla gratismallar (42 st)

URL-mönster: `https://motionsites.ai/?prompt=<id>`. Teknik för alla: **AI-prompt → React/Tailwind**, licens enligt avsnitt 1. **Tema:** L = ljust, M = mörkt.

| # | Namn (id) | Typ | Tema | Rörelser och interaktioner (från förhandsvisningen) |
|---|---|---|---|---|
| 1 | Aetheris Voyage (`aetheris-voyage-hero`) | Hero | M | Serif-kursiv rubrik tonar in ur oskärpa. Flytande iriserande glas-/vätskeblob i videon. Bildspel med crossfade till en ny scen ("Production evolved", 3D-ö). Statistikkort i glas och logorad. |
| 2 | Digital Epoch (`digital-epoch-hero`) | Hero | **L** (pärlgrått glas) | Glansig blå 3D-ikon på vit plattform med en blå glöd som pulserar. **Oändlig logo-marquee** med pill-chips. Flytande pill-meny. |
| 3 | Velorah Focus (`velorah-focus-hero`) | Social media | M | Två stående videokort (moln/eld). Texten står still. *Flaggad som gratis i bundlen men syns inte i Free-filtret.* |
| 4 | RIVR (`rivr-hero`) | Hero | **L** (dimmigt blågrått) | Surrealistisk 3D-scen som långsam video där vattnet speglar. Glasmeny och glaskort i "inskurna" hörn. |
| 5 | Lumina (`lumina-footer`) | Footer | M | Videobakgrund med en ljusring runt en planet. Pill för e-post och footer i glas. |
| 6 | HAUL! (`haul-footer`) | Footer | L | Vitt footer-kort över en orange ökenbild. Bara statisk bild i förhandsvisningen. |
| 7 | Vize Footer (`vize-footer`) | Footer | **L** | Vitt kort och ett **jättestort mjukt ordmärke** under. Statisk förhandsvisning. |
| 8 | Glow Features (`glow-features`) | Features | M | Tre kort med neonkanter i gradient och glöd. Statisk förhandsvisning. |
| 9 | Kresna Footer (`kresna-footer`) | Footer | **L** + mörkblått kort | Kort med animerad blå ljusbåge (video), nyhetsbrev, svävande app-ikon med handskriven pil och **jättestort blekt ordmärke**. |
| 10 | Price Calculator (`price-calculator`) | Sektion/SaaS | M | **Interaktiv prisräknare:** radioknappar, slider, tilläggsval och leveranstid. Priserna **räknas upp live** i tre jämförelsekort. |
| 11 | SkyElite Private Jets (`skyelite-hero`) | Landing | **L** | Tunn, luftig rubrik och ett jetplan som kommer in över moln. Statisk förhandsvisning. |
| 12 | Securify (`securify-hero`) | Hero | M | Video i full bredd (snowboard) och jätterubrik i tre delar runt motivet. |
| 13 | Datacore Booking (`datacore-booking-hero`) | Hero | M (lila) | Norrskensvideo som böljar. Dashboard-mockup glider upp underifrån. |
| 14 | USD Halo (`halo-usd-landing`) | Landing | **L** (lavendel) | Snurrande, fallande 3D-mynt (video), logorad, bento-kort och 3D-objekt i kort. |
| 15 | Convix Software (`convix-software-hero`) | SaaS | **L** (himmel) | Molnhimmel med flygande fjärilar, rubrik som blandar serif och kursiv, dashboard-kort. |
| 16 | Digitwist (`digitwist-hero`) | SaaS | M (elblå) | Skimrande vertikala ljuspelare i en shader-liknande loop. |
| 17 | CodeNest (`codenest-hero`) | Landing | M | Flimrande "data rain"-staplar i glitch-stil och stor rubrik i versaler. |
| 18 | Velorah (`velorah-hero`) | Agency | M | Stjärnhimmelsvideo med mycket långsam rörelse och serif-rubrik i blandade vikter. |
| 19 | Neuralyn (`neuralyn-hero`) | SaaS | M | Dashboard-mockup, CTA i gradient-pill och växtsilhuetter som vajar. |
| 20 | Orbis NFT (`orbis-nft-landing`) | Landing | M | Animerad 3D-karaktär (video), kondenserade versaler och rad med samlarkort. |
| 21 | Bloom AI (`bloom-ai-hero`) | Hero | M (grön) | Glaspaneler över en roterande jordglob och bento-kort. |
| 22 | Taskly (`taskly-hero`) | Hero | **L** | Blå 3D-blob som formar om sig och logorad. |
| 23 | Nexora Automation (`nexora-hero`) | SaaS | **L** | Serif-rubrik och illustrerad skog i kanterna i **parallax-lager** som glider in. Dashboard-mockup. |
| 24 | Mindloop (`mindloop-landing`) | Landing | M | Lång sida i mobilram med 3D-ö, svävande ikoner och stjärnor. |
| 25 | Power AI (`power-ai-hero`) | Hero | M (lila) | Böljande 3D-band, rubrik i gradient och **logo-marquee**. |
| 26 | Luminex (`luminex-hero`) | Hero | M | Flödande ljusstrimmor i orange och blått. |
| 27 | Prisma Creative Studio (`prisma-landing`) | Landing | M (varm) | Filmisk video i rundat kort, jättestort ordmärke och **"om"-text där orden färgas in efter hand**. Kortrad. |
| 28 | Aethera Studio (`aethera-hero`) | Hero | **L** (vit) | Serif-rubrik i två toner och 3D-dalgång (video) med vatten som rinner. Mycket lugn. |
| 29 | Asme (`asme-hero`) | Hero | M | Ljusspiraler som roterar runt en person och e-postfält. |
| 30 | Transform Data (`transform-data-hero`) | Hero | **L**/grön | Drönarglid över en grön dal och AI-inmatningsruta. |
| 31 | 3D Portfolio (`3d-jack-portfolio-hero`) | Portfolio | – | Ingen förhandsvisning finns i bundlen (den kommer från databasen). |
| 32 | Dot (`dot-hero`) | Hero | **L** (strand) | 3D-telefon där skärmtexten **skrivs fram tecken för tecken** ("Yes, I am", "Speak soon" …). Lugnt hav. |
| 33 | Duolingo Styleguide (`duolingo-styleguide-hero`) | Styleguide | L + navy | En stilguide som scrollar. *Använder ett tredje parts varumärke, så den är inte aktuell.* |
| 34 | Portfolio Cosmic (`portfolio-cosmic-hero`) | Portfolio | M | **Egen cirkelpekare.** Projektlista med **hoverbild som följer pekaren**, tunnelbakgrund och flera sektioner. |
| 35 | DesignPro Academy (`designpro-hero`) | Hero | M | 3D-band i glas som böljar och rubrik i blå gradient. |
| 36 | Stellar AI (`stellar-ai-hero`) | Hero | **L** (vit) | Rubrik i två toner och videofönster med ett **flytande UI-kort som går igenom steg** (Setup → Training → Tests → Deploy) med progressbar. Logorad. |
| 37 | AI Designer Portfolio (`vortex-studio-hero`) | Landing/portfolio | **L** (vit, serif) | Introtext i serif och **horisontell rad med projektkort som glider förbi**. **Karusell för kundomdömen** med pilar. **"Partner with us"-CTA** där avatar-pillen vid hover **fäller ut en bunt miniatyrer**. **Flytande dock-pill längst ner** ("Start a chat") som följer med hela vägen. Egen pekare. |
| 38 | Email Marketing (`design-rocket-email-hero`) | E-postmall | M + neongul | Nyhetsbrev i smal kolumn. |
| 39 | Innovation (`innovation-landing`) | Landing | M | Serif-kursiv rubrik och ett huvud som löses upp i partiklar (video). |
| 40 | VEX Ventures (`vex-ventures-hero`) | Hero | ljus/mörk | Video i full bredd med stad och moln som driver. Rubriken nere till vänster. |
| 41 | Portal (`portal-hero`) | Hero | M (varm orange) | Filmisk video, metadatarad och **knappar för föregående/nästa** (bildväxlare). |
| 42 | Sentinel AI (`sentinel-ai-hero`) | Hero | M (grön) | **3D-kubvägg som reagerar på pekaren**: kuberna lyser upp och trycks in. |

## 3. Vad Visorium redan har

`experience.css`/`experience.js`, `styles.css` och `script.js` har redan:
- scroll-progressbar
- reveal-uppglidning med stagger
- 3D-tilt med glans på kort
- magnetiska knappar
- count-up-siffror
- aurora-glöd som följer pekaren
- aktiv sektion i menyn
- smart header på mobil
- crossfade mellan Företag och Privat
- scroll-driven hero-drift och bild-"settle" (`animation-timeline`)
- hero-video
- stöd för reduced motion

Det som **saknas** (och som mallarna ovan har):
1. **Horisontell, kontinuerlig rörelse.** Allt rör sig vertikalt i dag. `.trust-logos` är en statisk rad.
2. **Kontextuell pekare.** Aurora-glöden är dekoration. Ingen pekare säger "Spela film" eller "Visa bild".
3. **En ständigt nåbar CTA.** Det finns bara en till-toppen-knapp.
4. **Interaktiv offertupplevelse.** Formuläret är statiskt.
5. **Berättande "visa, inte säg".** Processtegen är text, inget som rör sig steg för steg.

Princip för urvalet: ljust, lugnt och premium. Inget som pulserar i loop (den regeln står redan i `experience.css` §5). Inga mörka neon-effekter. Ny rörelse ska vara **horisontell eller kontextuell**, eftersom det vertikala lagret redan är fullt.

## 4. Topp 3 komplement

### 🥇 1. AI Designer Portfolio (`vortex-studio-hero`)
Det är den enda gratismallen som **är en kreativ studios portfolio** i ett **ljust, vitt serif-uttryck**. Det ligger närmast Visoriums "Pärlglas" (varmt beige, lugnt). Rörelserna är lågmälda men tydliga, och nästan alla fyller luckorna i avsnitt 3: horisontell rad, dock-CTA, omdömeskarusell och "partner"-CTA med utfällda miniatyrer. Ingen mörk video och inga neonkanter, så det blir inte rörigt.

### 🥈 2. Price Calculator (`price-calculator`)
Mallen är mörk, men **mekaniken** är det som är värt att ta: tjänstetyp med radioknappar, slider, tilläggsval och ett pris som räknas upp live. Byggd i Pärlglas-tema blir den en **prisindikation i offertsektionen** ("Film 60 s · 1 inspelningsdag · undertexter → från X kr"). Den gör offertformuläret från ett formulär till ett verktyg, och sajten har redan count-up-logik (`experience.js` §4) att återanvända.

### 🥉 3. Stellar AI (`stellar-ai-hero`)
Den är ljus och vit med rubrik i två toner. Kärnan är **ett flytande UI-kort som går igenom steg med progressbar över ett videofönster**. Det passar processektionen direkt: *Brief → Planering → Inspelning → Redigering → Leverans*. Kortet växlar mjukt över en stillbild eller ett klipp från en riktig inspelning, och processen visas i stället för att bara listas.

**Hedersomnämnanden:**
- **Digital Epoch:** pärlglas med blå accent, nästan samma färgvärld. Ta **logo-marqueen** men inte den pulserande glöden.
- **Kresna Footer / Vize Footer:** ett **jättestort blekt ordmärke "Visorium"** i footern är ett elegant avslut.
- **Aethera:** rubrik i två toner (ord i `--muted`).
- **Portfolio Cosmic:** hoverbild som följer pekaren i en lista. Mallen är mörk, men idén passar `reklamfilmer.html`.

## 5. Vinnaren: fem effekter att porta från AI Designer Portfolio

Allt ska byggas om i vanilla JS/CSS i befintliga `experience.css`/`experience.js`. Utan React och utan MotionSites videor. Hela regeln: progressiv förbättring, `pointer: fine` för pekareffekter och `prefers-reduced-motion` som gör allt statiskt.

1. **Horisontell projektrad (marquee) → sektionen `trust` (Företag och Privat) samt överst i `portfolio`.**
   - Byt den statiska `.trust-logos`-raden mot en långsam, oändlig rad med 6–10 stillbilder från reklamfilmer och foto i rundade Pärlglas-kort.
   - Teknik: CSS `@keyframes translateX` på en duplicerad lista, cirka 60–80 s per varv. Den **pausar vid hover och fokus** och har mjuka kanter med `mask-image`. Med reduced motion blir den en statisk rad som kan scrollas.
2. **Flytande dock-pill → global, längst ner i mitten.**
   - "Visorium · **Begär offert**" i en glas-pill med `--accent` #2D8EFF på knappen.
   - Den glider upp när hero har passerat och **döljs när `[data-section="kontakt"]` syns** (IntersectionObserver finns redan i `activeNav`).
   - Slå ihop den med eller flytta den nuvarande till-toppen-knappen så att det inte blir två flytande element. På mobil ersätter den behovet av att öppna menyn för att nå kontakt.
3. **Kontextuell pekar-etikett → `portfolio`-kort (Företag), privatgalleriet (masonry) och `reklamfilmer.html`.**
   - Ovanpå filmkort följer en liten pill med "▶ Spela", och ovanpå galleribilder en med "Visa". Den följer pekaren med samma lerp som aurora-glöden.
   - **Stäng av aurora-glöden** medan etiketten visas, så att det aldrig blir två pekareffekter samtidigt.
   - Bara för `pointer: fine`.
4. **"Partner with us"-CTA med utfällda miniatyrer → rubriken i `kontakt`.**
   - Stor serif-rubrik, till exempel "Låt oss skapa något tillsammans", med en pill-knapp.
   - Vid hover eller fokus **fälls 3–4 små portfoliominiatyrer ut** bakom pillen (rotate/translate med `--ease-spring`). Det är en tyst påminnelse om vad kunden får, precis vid beslutsögonblicket.
5. **Karusell för kundomdömen → ny liten sektion mellan `process` och `faq` (Företag).**
   - Två kort syns åt gången, med pilar och svep. Använd `scroll-snap` i stället för ett JS-bibliotek.
   - ⚠️ Använd **bara riktiga, godkända kundcitat**. Finns de inte ännu: hoppa över punkt 5 eller fyll den med kundlogotyper och projektnamn.

**Ordning:** 1 → 2 → 3 ger mest "drag" för minst risk. Därefter Price Calculator-mekaniken (#2 ovan) i `kontakt`, och sist Stellar-kortet (#3 ovan) i `process`.
