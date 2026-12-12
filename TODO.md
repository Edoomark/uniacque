# TODO — Uniacque Scuole

Stato: **sito live su `https://educational.uniacque.bg.it`** (go-live
2026-11-23), redesign grafico completato e deployato (commit `ac61a4f`),
captcha rimosso, accessibilità di base coperta. Rimangono wrap-up
post-lancio (smoke test, handoff Giulia) e task opzionali.

> **2026-11-23** — Go-live completato. IMteam ha switchato CNAME
> `educational` + `www.educational` (ticket #34369); custom domain
> collegato su Cloudflare Pages, TLS attivo. Draft #1b di risposta ad
> Andrea Gamba preparato in `HANDOFF.md`.
>
> **2026-12-01** — Giulia Vaini segnala CTA Accedi/Registrati rotte su
> `/area-didattica/`. Verificato: `areariservata.uniacque.bg.it` non
> risolve (DNS KO). CTA nascoste sitewide via flag `auth.enabled=false`
> in `src/data/site.ts` (commit `5c9d4db`). Draft #3 inviato a
> `supporto.sistemistico@uniacque.bg.it` + Andrea Gamba in cc al gruppo
> IT. Attesa riscontro.
>
> **2026-12-12** — Giulia decide di NON riaccendere l'area Wix: ricreiamo
> internamente il flusso di registrazione agganciato al CRM Skillherz
> (in sviluppo). Antonio non coinvolto. Implementato soft gate
> client-side a 90 giorni: form registrazione a `/area-didattica/registrati/`
> (7 campi: Nome, Cognome, email, cellulare, provincia dropdown,
> privacy obbligatorio, marketing sì/no non vincolante — GDPR art. 7.4),
> pagina risorse protetta a `/area-didattica/risorse/` con placeholder
> sezioni. Submit a `skillherz-crm.sviluppo-4bd.workers.dev/v1/submit`.
> Flag `auth.enabled: true` con path interni. Env `PUBLIC_AUTH_*` rimosse.

---

## 🟡 Area riservata — lavori aperti

- [ ] **Materiali risorse**: in attesa che la stagista Edoomark scarichi
      e clusterizzi i contenuti dall'editor Wix (CTA Modifica → "Sezione
      didattiche pagina"). Al ricevimento: caricare PDF su R2
      (`uniacque-scuole-assets`), video brevi su R2, video lunghi su
      Cloudflare Stream. Popolare `src/pages/area-didattica/risorse.astro`
      sostituendo i placeholder "In caricamento".
- [ ] **Deduplica CRM**: quando il worker Skillherz CRM espone upsert by
      email, modificare submit in `src/pages/area-didattica/registrati.astro`
      (+ eventualmente `src/components/blocks/ContactForm.astro`) per
      usarlo. Oggi duplicati accettati.
- [ ] **CRM prod key**: sostituire `pub_test_*` con chiave di produzione
      Skillherz quando l'app CRM va live (sia `ContactForm.astro` sia
      `registrati.astro`).
- [ ] **Email transazionale di benvenuto** (opzionale): se Giulia la
      richiederà, aggiungere invio Resend post-registrazione via nuova
      Pages Function `/api/register` o estensione del worker Skillherz.

**File toccati dal nuovo flusso (per orientamento prossima sessione):**
- `src/data/province.ts` — dataset 107 province italiane (sigla + nome)
- `src/lib/authGate.ts` — utility `readGate` / `writeGate` / `clearGate`
- `src/pages/area-didattica/registrati.astro` — form + submit CRM
- `src/pages/area-didattica/risorse.astro` — gate check + sezioni placeholder
- `src/pages/area-didattica.astro` — landing semplificata, rimosso gate inline
- `src/data/site.ts` — `auth.enabled: true`, URL interni
- `src/components/blocks/CtaPair.astro` — `external` condizionale sull'href
- `.env.example` + `src/env.d.ts` — rimossi `PUBLIC_AUTH_LOGIN_URL/REGISTER_URL`

---

## 🟡 Wrap-up go-live (in corso)

- [ ] **Smoke test end-to-end** su `https://educational.uniacque.bg.it`:
      home, form contatti (verifica arrivo mail su `educational@uniacque.bg.it`
      via Resend + copia su CRM Skillherz), 2-3 pagine programma, flusso
      registrazione area didattica (compilazione → gate → risorse), 404
- [ ] **Verifica `sitemap.xml` + canonical URL** puntino a
      `https://educational.uniacque.bg.it` dopo il prossimo deploy
- [ ] **Invio Draft #1b** ad Andrea Gamba (conferma go-live + chiusura
      ticket #34369) — testo pronto in `HANDOFF.md`
- [ ] **Draft #2 — handoff a Giulia Vaini**: testo in `HANDOFF.md`,
      inviare a `giulia.vaini@edoomark.com` quando smoke test è ok

---

## 🔴 Blocker esterni residui

- [ ] **Testi finali approvati**: confermare che i draft in `src/content/**/*.md`
      siano definitivi, oppure ricevere i testi ufficiali
- [ ] **Brand guideline Uniacque**: hex colori esatti + eventuali font ufficiali
      diversi da Fredoka + Inter (per ora self-hosted da Fontsource)
- [ ] **Illustrazioni custom aggiuntive**: le 11 flat/vettoriali attuali
      (astronaut, laboratory, vr, doc, roboto, graduation, design-science
      e 4 Missione Comune) sono in uso. Eventuali asset extra brand da fornire.
- [ ] **URL privacy/cookie policy definitivi** (ora placeholder in `src/data/site.ts`)
- [ ] **OG image di default** in `public/` — in attesa dell'illustrazione
      brand Uniacque dedicata (1200x630 PNG)

---

## 🟡 Fase 0 — da chiudere lato utente (fattibile senza DNS Uniacque)

Dettagli operativi nel README + tutorial in conversazione.

- [x] **Resend**: account creato, API key ottenuta.
      **Opzione A** — dominio `edoolearning.com` verificato (`sending: enabled`).
      - `CONTACT_FROM_EMAIL=no-reply@edoolearning.com`
      - `CONTACT_TO_EMAIL=educational@uniacque.bg.it` (destinatario reale)
      - Il form arriva davvero in casella Uniacque anche in produzione provvisoria.
      - Pre-golive opzionale: migrazione a `no-reply@scuole.uniacque.bg.it`
        quando DNS disponibile.
- [x] **R2**: bucket `uniacque-scuole-assets` creato, public access
      abilitato su `https://pub-13224ea6388147de83adf583fe26b9fb.r2.dev`,
      38 asset caricati nelle cartelle attese, tutti i path verificati 200
- [x] **Cloudflare Stream**: Starter Bundle attivato, 12 video FSL
      caricati, UID applicati. Fix URL embed `/iframe` suffix in `lib/stream.ts`.
      Subdomain: `customer-vg6r6z68e7cwtk8f.cloudflarestream.com`
- [x] **Turnstile**: ~~widget creato~~ **rimosso dal codice** su richiesta cliente
      (commit `45ae311`). Form contatti senza captcha. Se in futuro si vuole
      riattivare: ripristinare il widget in `ContactForm.astro` + verifica
      server-side in `functions/api/contact.ts`.
- [x] Compilare `.env` locale con tutti i valori raccolti
- [ ] Test locale `npm run dev` — opzionale, già verificato in produzione
- [ ] Test locale `npx wrangler pages dev -- npm run dev` (contact form → Resend)
      — opzionale, già verificabile in produzione (ora senza captcha)

---

## 🟢 Fase 0 — chiuso lato Claude

- [x] UID Stream reali in `fsl.md`
- [x] Commit scaffold (`cadd623`)

---

## Fase 2 — Gap tecnici

- [ ] Paginazione news statica (`src/pages/news/[...page].astro` con `paginate()`)
      — rimandata: `src/content/news/` è vuota
- [x] Pagina 404 (`src/pages/404.astro`) + verifica che Cloudflare Pages la serva
      sulle route inesistenti (confermato live)
- [x] `sitemap.xml` (integrazione `@astrojs/sitemap`)
- [x] `robots.txt` statico
- [x] `@tailwindcss/typography` v4 plugin
- [x] CTA frontmatter puliti
- [x] Menu mobile aria-expanded/aria-controls/aria-label dinamico
- [ ] Feed RSS news (opzionale) — rimandato finché non ci sono news

---

## Fase 3 — Qualità e pre-lancio

- [x] **Accessibilità base** (commit `45ae311`):
      - Nuovo token `--color-warm-ink #8A4A0F` (contrast AAA su white)
        per testo warm, warm puro resta solo per decorazioni
      - Focus visibili con ring warm offset su logo header, nav desktop/mobile,
        cards cliccabili (FeatureCard, HomeFeatureCard, water-school edizioni)
      - `aria-current="page"` su nav attiva via SSR path-based
- [ ] **A11y audit completo**: `<main>`/`<nav>` landmarks (già presenti? verifica),
      alt reali per immagini R2 editoriali (già dal frontmatter, verifica
      caso per caso), focus trap/escape nel menu mobile
- [ ] **Lighthouse audit** ≥95 su Home + Educational Center + Area didattica.
      Lancia da Chrome DevTools (Claude non ha browser automation).
- [ ] **Test mobile reale** iOS Safari + Android Chrome (serve device fisico)
- [x] **Image Transformations supporto codice** (commit `45ae311`):
      helper `cfImage()` + `cfSrcset()` in `lib/r2.ts`, prop `widths`/`sizes`
      in `R2Image`. Opt-in via `PUBLIC_CF_IMAGE_RESIZING=1`.
- [ ] **Attivare Image Transformations lato account**: richiede piano Cloudflare
      Pro+, abilitare "Image Resizing" sul dominio, aggiungere
      `PUBLIC_CF_IMAGE_RESIZING=1` nelle env Pages, poi passare `widths` sui
      componenti `R2Image` che vogliamo responsivi

---

## Fase 4 — Deploy Cloudflare Pages

- [x] Push repo su GitHub (`Edoomark/uniacque`, main)
- [x] Repo collegato a Cloudflare Pages, preset Astro
- [x] Env vars configurate (Production + Preview): `PUBLIC_*`, `RESEND_API_KEY`,
      `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`
- [x] **Sito online**: https://uniacque-scuole.pages.dev
      (production branch `main`, auto-deploy on push)
- [x] Auto-deploy preview branch: `*.uniacque-scuole.pages.dev` per ogni push
      su branch non-main
- [x] **Custom domain Cloudflare Pages** collegato il 2026-11-23:
      `educational.uniacque.bg.it` + `www.educational.uniacque.bg.it`,
      TLS attivo. `astro.config.mjs` già su quell'URL.

---

## Integrazioni CRM

- [x] **CRM Skillherz** — invio parallelo fire-and-forget dal form contatti
      (commit `fc144c2`, 2026-11-17). Ambiente **test** (`pub_test_*`,
      `consenso_versione: v1-modulouniacque`). Endpoint:
      `https://skillherz-crm.sviluppo-4bd.workers.dev/v1/submit`.
      Verificato live: preflight 204 + POST 200, invio originale a
      `/api/contact` invariato. Mappa form → payload:
      `name → "nome e cognome"`, `email → email`,
      `school → "Istituto Scolastico"`, `message → Messaggio`,
      campi standard: `sito_web` (honeypot), `campagna: "Modulo Uniacque"`,
      `pagina`, `utm_*`, `secondi`.
- [ ] **CRM Skillherz — passaggio a produzione**: sostituire la chiave
      `pub_test_*` con la chiave live quando il CRM sarà pronto; eventuale
      aggiornamento `consenso_versione`. Unico file toccato:
      `src/components/blocks/ContactForm.astro`.

---

## Fase 5 — Post-lancio

- [x] **Cloudflare Web Analytics (snippet)**: beacon condizionale in
      `BaseHead.astro`, opt-in via `PUBLIC_WEB_ANALYTICS_TOKEN`
      (commit `45ae311`)
- [ ] **Attivare Web Analytics lato account**: creare site in CF dashboard
      → Web Analytics, copiare il token, aggiungere `PUBLIC_WEB_ANALYTICS_TOKEN`
      nelle env Pages (Production + Preview)
- [x] **Flusso redazionale news**: documentato nel README (file `.md` +
      frontmatter + upload R2 + commit → auto-deploy, sezione "Flusso
      redazionale news")
- [x] **Preview branch su Pages**: già operativo per default (ogni push su
      branch ≠ main genera `<branch>.uniacque-scuole.pages.dev`)
- [ ] **Opzionale post-golive**: migrazione mittente Resend al dominio
      Uniacque (`no-reply@educational.uniacque.bg.it`). Richiede 3 record
      DNS (MX + 2 TXT) + aggiornamento `CONTACT_FROM_EMAIL` in env Pages.
      Nessun deploy di codice. Stand-by: mittente attuale
      `no-reply@edoolearning.com` funziona regolarmente.
- [ ] **Opzionale post-golive**: custom domain R2
      (`cdn.educational.uniacque.bg.it`) per brandizzare l'URL immagini —
      richiede CNAME `cdn.educational` + sostituzione `PUBLIC_R2_BASE_URL`
      nelle env Pages. Stand-by: URL R2 tecnico attuale funziona.

---

## Redesign grafico (completato)

- [x] Palette estesa con `accent-soft`/`accent-cloud` (azzurro ghiaccio),
      `warm-soft` (badge), `cream`/`cream-dark`, `warm-ink` (testo accessibile)
- [x] HeroCard: media full viewport (`h-screen min-h-[600px] max-h-[920px]`),
      card bianca title/intro/CTA overlappata in basso-sx, mascot opzionale
- [x] HomeHero / index: video R2 full viewport con titolo/intro in overlay
      sinistra, scrim gradient navy per leggibilità
- [x] Hero area-didattica, news: navy drenched con dots pattern, blobs
      decorativi, mascot ruotata (graduation / doc)
- [x] FeatureCard / HomeFeatureCard: hover lift, freccia direzionale, mascot
      overlap, link completo cliccabile con focus-visible ring
- [x] InfoBox: card azzurro ghiaccio con label uppercase warm-ink
- [x] ProgramLayout: slot body `.md` in `<article>` card bianca; `note` box
      senza side-stripe; `contactEmail` in banner navy con blob decorativo
- [x] Container prose vuoto condizionale (fix striscia bianca su home/educational/water-school)
- [x] Header: pittogramma SVG goccia d'acqua, nav font-display con pill
      arancione + underline on `aria-current`, auto-rewrite `#anchor` →
      `/#anchor` da pagine non-home
- [x] 11 illustrazioni self-hosted in `public/illustrations/`
- [x] Fix video Stream URL `/iframe` suffix
