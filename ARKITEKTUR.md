# Visorium Studio — arkitektur i korthet

## Vad det är
Statisk webbplats (HTML/CSS/vanilla JS, ingen byggprocess, inga npm-paket).
Serveras lokalt av `serve.py` på port 4173. Fyra sidor: `index.html` (Företag/Privat
på samma sida), `reklamfilmer.html`, `kundresa.html`, `integritetspolicy.html`.

## Sidkarta
```
index.html ──┬─ mode-toggle (Företag / Privat, samma DOM, byter <section data-view>)
             ├─ Offertformulär → Formspree (POST) → FormSubmit (bekräftelsemejl)
             └─ Boka möte → Calendly (laddas först vid klick, se script.js)
kundresa.html ── fristående sida, länkar tillbaka till index.html (#kontakt)
reklamfilmer.html ── fristående filmsida (videor via GitHub Release "vidoes")
integritetspolicy.html ── GDPR-information, länkas från formulär och cookie-banner
```

## Tredjepartstjänster (de enda externa anropen)
- **Formspree** – tar emot offertformuläret.
- **FormSubmit** – skickar automatiskt bekräftelsemejl.
- **Calendly** – bokningswidget, lazy-loaded vid klick (inte i `<head>`).
- Typsnitt är **självhostade** i `fonts/` sedan 2026-07-15 (tidigare Google Fonts).

## Beslut värda att komma ihåg (ADR-stil)
1. **Ingen backend, ingen databas.** Formspree/FormSubmit ersätter servern. Håller
   sajten enkel att drifta och tar bort hela klassen av backend-säkerhetsproblem
   (auth, secrets, SQL-injektion, sessions) eftersom det inte finns någon backend.
2. **Ingen build-process / inga npm-beroenden.** Inget dependency-scanning-problem
   eftersom det inte finns några paket att ha sårbarheter i.
3. **Typsnitt självhostas** (2026-07-15) istället för att laddas från Google Fonts,
   för att inga besökares IP-adresser ska skickas till Google innan samtycke.
4. **Calendly lazy-loadas på klick** (2026-07-15) istället för i `<head>`, av samma
   integritetsskäl plus snabbare förstasidladdning.
5. **Versionshantering infördes** (2026-07-15, `git init`) som enda "backup"-strategi
   för koden. Stora videofiler i `bilder/*.mp4` är medvetet undantagna (`.gitignore`)
   — de bör säkras separat (originalmaterial/molnbackup), inte i git.

## Drift / deploy
Statiska filer → kan läggas direkt på valfri statisk host (Netlify, Vercel, GitHub
Pages, vanligt webbhotell). HTTPS/TLS-certifikat sköts då automatiskt av hosten —
inget att hantera i koden.

## SEO (2026-11-25)
- Kanonisk domän: `https://visoriumstudio.se` (apex). `CNAME` styr GitHub Pages.
- `robots.txt`, `sitemap.xml`, `llms.txt` i roten – uppdatera sitemap (`lastmod`) och
  llms.txt när sidor läggs till/ändras väsentligt.
- Varje sida har canonical, Open Graph/Twitter-taggar (`bilder/og-image.jpg`, 1200×630)
  och JSON-LD (`@graph`: Organization, WebSite, WebPage + FAQPage/BreadcrumbList/VideoObject).
- FAQPage-JSON-LD i index.html är genererad från de synliga FAQ-frågorna – ändras en
  fråga/svar i HTML ska den ändras i JSON-LD också.
- Google Analytics laddas inte förrän ett mät-ID finns i `consent.js` och besökaren
  samtyckt till statistik.

## Rörelse & navigering (2026-11-30)
- Rörelselagret ligger i `experience.css` / `experience.js` (tokens `--ease-out`,
  `--ease-spring`, `--d-micro`, `--d-reveal`). Animera bara `transform`/`opacity`.
- Reveal: opacity + 18px uppglidning (ingen blur). Stagger per syskon i `script.js`,
  nollställs efter reveal så hover aldrig fördröjs.
- Scroll-driven djup (hero-drift, bilder som landar) bara via CSS `animation-timeline`
  – webbläsare utan stöd får ingen effekt, inget går sönder.
- Menyn markerar aktiv sektion (`.is-active`). På mobil (≤760px) är headern
  kompakt (2 rader) och glider undan vid scroll nedåt, tillbaka vid scroll uppåt.
- `prefers-reduced-motion: reduce` stänger av all rörelse och smooth scroll.
- Komplement (2026-11-30, idéer från motionsites.ai "AI Designer Portfolio", ombyggt
  i egen stil): kundloggor som rullar automatiskt i `.trust` (`.logos`, byggs av experience.js §10; loggfiler i `bilder/kunder/`), bildspår
  vid pekaren i heron (`.hero[data-trail]`, bara mus, bilder i `bilder/strip/`; CTA-banden borttagna 2026-12-01), och
  flytande `#dock` (logga = till toppen + CTA) som ersätter till-toppen-knappen.
  Dockans text styrs av `html[data-mode]` som sätts i `setMode()`.
- Bakgrundsvideo (2026-12-01): egen, i `bilder/bakgrund/` – `bg-720.mp4` (1,1 MB, dator),
  `bg-480.mp4` (0,2 MB, mobil/långsam uppkoppling), båda H.264 utan ljud med faststart,
  samt `poster.jpg` (första bildrutan) som visas direkt och preloadas i <head>.
  Original (16,5 MB) finns som Release-asset under taggen `vidoes`.
- 2026-12-01: Aurora-glöd och magnetiska knappar borttagna (för många pekareffekter).
  "Bakom kulisserna" i Företag-portfolion (`.bts`, bilder i `bilder/bts/`, fast
  grid-layout), samma bilder används i Företag-herons bildspår (`bilder/strip/bts-*.webp`).
- 2026-12-02: Alla filmer ligger nu i `bilder/film/` (egen domän, rätt MIME-typ, faststart).
  GitHub Release-länkar fungerade inte på mobil (servas som `application/octet-stream`
  + `Content-Disposition: attachment` via omdirigering). Originalen finns kvar i Release `vidoes`.

## Ny design "Cinematic minimalism" (2026-12-03) – gäller nu
- All styling i `studio.css` (designsystem: #101010 / #F1EFE9 / #898989 / #242424,
  Helvetica Neue m. Inter-fallback, rektangulära knappar, inga skuggor/gradienter).
  `styles.css`, `aura.css`, `experience.css`, `network.*` är borttagna.
- `index.html` = Företag (B2B): showreel-hero (`bilder/bakgrund/reel-*.mp4`), kunder,
  produktioner, tjänster, om oss, process, FAQ, kontakt. `privat.html` = Privat.
  Växeln "Företag | Privat" i sidhuvudet länkar mellan sidorna. Gamla `?mode=privat`
  omdirigeras till privat.html; `ny.html`/`ny-privat.html` är omdirigeringar.
- Logotyp: V-märke med gradienter (#1A9BFF→#0088FC / #0B4F93→#0A4584),
  "isorium" #0B1C3D, "STUDIO" #188EFB. Sidhuvudet alltid benvitt.
- `<body data-studio>` stänger av spiralbakgrund och 3D-tilt i experience.js.
- FAQPage-JSON-LD: index.html = Företag-frågorna, privat.html = Privat-frågorna
  (måste matcha synlig text).
