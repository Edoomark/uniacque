# Piano di consegna — Uniacque Educational

**Stato attuale (2026-11-23):** sito **ufficialmente live** su
`https://educational.uniacque.bg.it` (e `www.educational.uniacque.bg.it`),
servito da Cloudflare Pages con certificato TLS attivo. Preview tecnica
sempre raggiungibile su `https://uniacque-scuole.pages.dev`.

**Timeline go-live:**
- 2026-11-15 — Go-live approvato da Giulia Vaini (Edoomark)
- 2026-11-15 — Draft #1 inviato ad Andrea Gamba (nuovo thread DNS)
- 2026-11-19 — IMteam (Alexandru Cadu) switcha il CNAME `educational`
  da Wix a `uniacque-scuole.pages.dev` (ticket #34369)
- 2026-11-23 — IMteam aggiorna anche `www.educational`; lato nostro
  collegato il custom domain su Cloudflare Pages (metodo "My DNS provider"
  → CNAME setup, TLS emesso automaticamente). Sito **online**.
- 2026-11-23 — Draft #1b (conferma go-live) inviato ad Andrea Gamba
  per chiusura ticket #34369

**Subdomain definitivo:** `educational.uniacque.bg.it` — continuità con
l'ex sito Wix (confermato da Antonio Sarti Deponti nel thread DNS del
2026-10-02). `astro.config.mjs` già aggiornato di conseguenza.

**Cosa resta per il wrap-up:**
- Smoke test end-to-end lato browser (form contatti → Resend + Skillherz)
- Verifica sitemap/canonical dopo il primo deploy post-DNS
- Draft #2 (handoff finale Giulia Vaini) quando tutti i punti sono chiusi

Gli step DNS opzionali (CDN R2 su `cdn.educational`, record Resend per
mittente `no-reply@educational.uniacque.bg.it`) restano in stand-by:
non servono per operare, apribili con richiesta puntuale se in futuro
si vuole portarli sotto dominio Uniacque.

Questo file documenta la strategia di handoff + i draft delle email.
Mantenere allineato con `TODO.md` sez. "Blocker esterni".

---

## Strategia in 4 step

### Step 1 — Showoff cliente su preview *(fatto)*
Demo e approvazione contenuti/UX su `https://uniacque-scuole.pages.dev`.
Approvazione Giulia Vaini: 2026-11-15.

### Step 2 — Email ad Andrea Gamba (Uniacque IT) — nuovo thread *(fatto)*
Draft #1 inviato il **2026-11-15**. Riscontro Andrea il **2026-11-19**:
Antonio Sarti Deponti autorizza l'intervento, IMteam apre il ticket
**#34369** e Alexandru Cadu esegue lo switch del CNAME `educational`
(TTL 20s già impostato da tempo, propagazione quasi immediata). Il
**2026-11-23** Andrea segnala che anche `www.educational` doveva essere
aggiornato: Alexandru lo fa in giornata.

### Step 3 — Operazioni post-DNS lato nostro *(fatto 2026-11-23)*
1. ✅ Cloudflare Pages → progetto `uniacque-scuole` → Custom domains →
   collegato `educational.uniacque.bg.it` (metodo "My DNS provider"
   → CNAME setup, Cloudflare rileva il CNAME già in zona, TLS emesso
   automaticamente). Stesso iter per `www.educational.uniacque.bg.it`.
2. ⏳ `astro.config.mjs` già su `https://educational.uniacque.bg.it`;
   verificare che `sitemap.xml` e canonical URL puntino al dominio
   corretto dopo il prossimo deploy
3. 🟦 *Stand-by* — Cloudflare R2 custom domain `cdn.educational.uniacque.bg.it`:
   non necessario per operare, apribile con richiesta DNS puntuale se
   si vuole brandizzare l'URL immagini
4. 🟦 *Stand-by* — `PUBLIC_R2_BASE_URL`: resta su URL R2 tecnico finché
   non si abilita il custom domain
5. 🟦 *Stand-by* — Resend: mittente resta `no-reply@edoolearning.com`
   (dominio Edoomark già verificato). Le mail arrivano regolarmente in
   casella `educational@uniacque.bg.it`. Migrazione a dominio Uniacque
   opzionale, non necessaria per operare.
6. ⏳ Smoke test end-to-end: home, form contatti (mail Resend +
   Skillherz), 2-3 pagine programma, Area Didattica con `?auth=1`

### Step 4 — Handoff finale a Giulia Vaini (Edoomark)
Email recap strutturata con tutto quanto consegnato: codice, hosting,
DNS, Resend, env, analytics, accessi. Da inviare **dopo** smoke test ok
e chiusura ticket #34369. Draft sotto.

---

## Draft #1 — Email ad Andrea Gamba (nuovo thread)

**A:** andrea.gamba@uniacque.bg.it
**Cc:** antonio.sartideponti@uniacque.bg.it, acadu@imteam.it, aperez@imteam.it
**Oggetto:** Uniacque Educational — go-live nuovo sito e sostituzione record DNS

Ciao Andrea,

riprendo il filo rispetto allo scambio di inizio ottobre sul nuovo sito
**Uniacque Educational**: lo sviluppo è concluso, i contenuti sono stati
approvati lato cliente e siamo pronti al go-live. Il dominio finale
resta quello attuale, **`educational.uniacque.bg.it`** (in continuità
con il sito esistente), quindi l'operazione da fare è una **sostituzione
del CNAME oggi puntato su Wix** con il nuovo target Cloudflare Pages.

Ti riepilogo tutto in un'unica richiesta così puoi valutarla in un colpo
solo, come da modello che avevi indicato (record puntuali sul DNS
autoritativo). Metto in copia anche Alexandru e Alex (IMteam) per la
parte operativa.

---

### 1) Sito web — sostituzione CNAME `educational.uniacque.bg.it`

È il record che oggi serve il sito Wix. Va sostituito con il nuovo
target Cloudflare Pages.

| Tipo  | Nome           | Valore attuale (da sostituire) | Nuovo valore                 | TTL  | Proxy |
|-------|----------------|--------------------------------|------------------------------|------|-------|
| CNAME | `educational`  | *(record Wix attuale)*         | `uniacque-scuole.pages.dev`  | Auto | No    |

> Appena la modifica è propagata, lato Cloudflare Pages collego il
> custom domain `educational.uniacque.bg.it` e la validazione del
> certificato TLS è automatica. Nessuna azione aggiuntiva da parte vostra.
>
> **Finestra di cutover**: se possibile, abbassare il TTL del record
> attuale a 300s qualche ora prima dello switch riduce al minimo la
> coda di propagazione (10-15 min invece di qualche ora). Non è
> indispensabile — fattibile anche a TTL standard, basta mettere in
> conto qualche ora di convivenza tra vecchio e nuovo.

---

### 2) CDN immagini — nuovo CNAME `cdn.educational.uniacque.bg.it` *(opzionale)*

Oggi le immagini del sito sono servite da un URL tecnico Cloudflare
(`pub-13224ea6388147de83adf583fe26b9fb.r2.dev`). Vorremmo esporle
sotto un sottodominio brandizzato per pulizia e cache control.

| Tipo  | Nome              | Valore                                                              | TTL  | Proxy |
|-------|-------------------|---------------------------------------------------------------------|------|-------|
| CNAME | `cdn.educational` | *(endpoint custom hostname R2 — vi giro il valore esatto se decidete di procedere)* | Auto | No    |

> Se preferite evitare questo passaggio, possiamo tenere l'URL R2
> attuale senza impatto funzionale: segnatelo e saltiamo il record.

---

### 3) Invio email transazionali — nuovi record Resend *(opzionale)*

Il form "Contattaci" del sito invia una mail a
`educational@uniacque.bg.it` tramite il provider Resend. Oggi usiamo
un mittente provvisorio `no-reply@edoolearning.com` (dominio Edoomark
già verificato). Per il go-live vorremmo spostarlo su
`no-reply@educational.uniacque.bg.it` così da avere mittente coerente
con il dominio del sito.

Resend richiede 3 record per verificare il dominio. I **valori esatti**
vengono generati da Resend quando aggiungo il dominio sul loro pannello
(DKIM key diversa per ogni dominio), quindi te li giro con un follow-up
appena li ho sotto mano. Per anticiparti, lo schema è:

| Tipo | Nome                               | Valore                                     | TTL  | Proxy |
|------|------------------------------------|--------------------------------------------|------|-------|
| MX   | `send.educational`                 | `feedback-smtp.eu-west-1.amazonses.com` (priority 10) | Auto | No    |
| TXT  | `send.educational`                 | `v=spf1 include:amazonses.com ~all`        | Auto | No    |
| TXT  | `resend._domainkey.educational`    | *(DKIM key — ~400 caratteri, giro il valore esatto in follow-up)* | Auto | No    |

> Opzionale, consigliato per policy anti-spoofing:
> | TXT | `_dmarc.educational` | `v=DMARC1; p=none; rua=mailto:dmarc@uniacque.bg.it` | Auto | No |

> Se preferite evitare questo blocco mantenendo il mittente
> `no-reply@edoolearning.com`, ditemelo: funziona già oggi e la mail
> arriva comunque in casella `educational@uniacque.bg.it`.

---

### Riepilogo richiesta minima (solo sito, senza R2 e Resend)

Se preferite partire col minimo indispensabile per andare live, basta
la sostituzione del CNAME del punto (1):

| Tipo  | Nome           | Nuovo valore                 |
|-------|----------------|------------------------------|
| CNAME | `educational`  | `uniacque-scuole.pages.dev`  |

Gli altri record si possono aggiungere in un secondo momento senza
impatto sul sito pubblico.

---

Resto a disposizione per qualsiasi dubbio o se preferite un formato
diverso dei record (es. zone file BIND).

Grazie per il supporto,
Marco

*(sviluppo@edoomark.com)*

---

## Draft #1b — Risposta ad Andrea Gamba (conferma go-live) *(inviato 2026-11-23)*

**A:** andrea.gamba@uniacque.bg.it
**Cc:** antonio.sartideponti@uniacque.bg.it, acadu@imteam.it, aperez@imteam.it, elisabetta.dalto@uniacque.bg.it
**Oggetto:** R: Uniacque Educational — go-live nuovo sito e sostituzione record DNS

Ciao Andrea,

grazie a te e ad Alexandru per il lavoro sul DNS. Il nuovo sito è
ufficialmente **online**: ho appena collegato `educational.uniacque.bg.it`
come custom domain sul progetto Cloudflare Pages e il certificato TLS è
stato emesso correttamente. Verificato anche `www.educational.uniacque.bg.it`:
risponde regolarmente con redirect al dominio principale.

Riepilogo rapido:

- `educational.uniacque.bg.it` → nuovo sito Cloudflare Pages ✅
- `www.educational.uniacque.bg.it` → nuovo sito Cloudflare Pages ✅
- Certificato TLS: attivo, emesso automaticamente da Cloudflare
- Form contatti "Contattaci": operativo, le mail arrivano su
  `educational@uniacque.bg.it`

Gli altri due record che avevo citato nella mia email del 15 novembre
(CDN immagini `cdn.educational` e record Resend per il mittente
`no-reply@educational.uniacque.bg.it`) non sono necessari per andare
live e per ora li lasciamo in stand-by: il sito è pienamente operativo
così com'è. Se in futuro vorremo portare anche il mittente delle email
transazionali sotto dominio Uniacque, apriremo una richiesta puntuale.

Per me il ticket **#34369** si può considerare chiuso. Resto a
disposizione se nei prossimi giorni emergesse qualcosa.

Grazie ancora,
Marco

---

## Draft #3 — Email supporto sistemistico Uniacque (area riservata offline) *(inviato 2026-12-01)*

**A:** supporto.sistemistico@uniacque.bg.it, andrea.gamba@uniacque.bg.it
**Cc:** antonio.sartideponti@uniacque.bg.it, elisabetta.dalto@uniacque.bg.it, acadu@imteam.it, aperez@imteam.it
**Oggetto:** Uniacque Educational — `areariservata.uniacque.bg.it` irraggiungibile

Ciao a tutti,

una segnalazione rapida sul nuovo sito Uniacque Educational (online dal
23 novembre). Nella pagina **Area didattica**
(`https://educational.uniacque.bg.it/area-didattica/`) sono presenti due
CTA, **Accedi** e **Registrati**, che puntano all'area riservata
Uniacque:

- `https://areariservata.uniacque.bg.it/login`
- `https://areariservata.uniacque.bg.it/register`

In questi giorni il dominio `areariservata.uniacque.bg.it` non risponde:
il DNS non risolve, il browser restituisce errore di connessione. Di
conseguenza le CTA risultavano rotte.

Nel frattempo, per non lasciare link non funzionanti in produzione, ho
nascosto entrambe le CTA (deploy fatto oggi). Riattivarle è una modifica
di una riga di codice: le riporto online non appena mi confermate che
l'area riservata è tornata raggiungibile.

Un paio di domande per capire come muoverci:

1. L'area riservata `areariservata.uniacque.bg.it` è gestita internamente
   o da un fornitore? C'è un piano di ripristino o una ETA?
2. Il subdomain resterà lo stesso (`areariservata.uniacque.bg.it`) o è
   prevista una migrazione? Nel secondo caso mi serve il nuovo URL per
   aggiornare la configurazione del sito.

Nessuna urgenza lato nostro: il sito gira regolarmente, solo le due CTA
sono momentaneamente nascoste. Resto in attesa di un vostro riscontro.

Grazie,
Marco

*(sviluppo@edoomark.com)*

---

## Rework area riservata — flusso interno *(2026-12-12)*

Giulia ha deciso di **non riaccendere l'area Wix**: ricreiamo il flusso
registrazione dentro il sito, agganciato al CRM Skillherz in sviluppo.
Antonio Sarti Deponti non viene coinvolto, decisione interna Edoomark.

**Cosa è stato fatto:**
- Nuovo form registrazione a `/area-didattica/registrati/` con 7 campi
  (Nome, Cognome, email, cellulare, provincia dropdown 107 italiane,
  consenso privacy obbligatorio, consenso marketing sì/no non vincolante
  per GDPR art. 7.4).
- Pagina risorse protetta a `/area-didattica/risorse/` con gate
  client-side (localStorage `uniacque_auth_v3`, TTL 90 giorni) e 5
  sezioni placeholder in attesa dei materiali.
- Submit al worker Skillherz esistente
  (`https://skillherz-crm.sviluppo-4bd.workers.dev/v1/submit`,
  `campagna: 'Registrazione Area Riservata Uniacque'`,
  `consenso_versione: 'v1-registrazioneuniacque'`).
- Flag `auth.enabled: true` con URL interni. Rimosse env
  `PUBLIC_AUTH_LOGIN_URL` / `PUBLIC_AUTH_REGISTER_URL`.

**Cosa resta aperto:**
- **Materiali risorse**: Giulia (10 dic) propone stagista Edoomark per
  scaricare i contenuti dall'editor Wix (CTA Modifica → "Sezione
  didattiche pagina") e organizzarli in cartelle per sezione.
  Al ricevimento: PDF e video brevi su R2 (`uniacque-scuole-assets`),
  video lunghi su Cloudflare Stream. Popolare `risorse.astro`
  sostituendo i placeholder.
- **Deduplica CRM**: da aggiungere quando il worker Skillherz esporrà
  upsert by email (per ora duplicati accettati, costo marginale).
- **Prod key Skillherz**: switchare da `pub_test_*` a chiave di
  produzione quando l'app CRM va live.

Il draft #3 inviato a `supporto.sistemistico@uniacque.bg.it` resta
senza risposta ma non è più bloccante: il nuovo flusso non dipende da
loro.

---

## Draft #2 — Email di handoff a Giulia Vaini

> Da inviare **solo dopo** la chiusura di tutti i punti tecnici
> (DNS live, Resend sul dominio Uniacque, env Pages aggiornate,
> smoke test ok). Lo scopo è lasciarle un documento operativo per
> gestire il rapporto con Uniacque in autonomia.

**A:** giulia.vaini@edoomark.com
**Oggetto:** Uniacque Educational — handoff finale e documentazione

Ciao Giulia,

ti riepilogo lo stato finale del progetto Uniacque Educational, con
tutti i riferimenti operativi che ti servono per gestirlo in
autonomia d'ora in avanti.

### Sito pubblico
- URL definitivo: `https://educational.uniacque.bg.it` (live dal 2026-11-23)
- Alias: `https://www.educational.uniacque.bg.it`
- URL preview tecnico (sempre attivo): `https://uniacque-scuole.pages.dev`
- Repository: `github.com/Edoomark/uniacque` (branch `main` =
  produzione, push → auto-deploy su Cloudflare Pages)

### Hosting e infrastruttura
- **Cloudflare Pages**: progetto `uniacque-scuole`, piano Free,
  build automatica da `main`.
- **Cloudflare R2**: bucket `uniacque-scuole-assets`, immagini e
  video esposti via `https://cdn.educational.uniacque.bg.it`.
- **Cloudflare Stream**: Starter Bundle, 12 video FSL caricati,
  subdomain `customer-vg6r6z68e7cwtk8f.cloudflarestream.com`.

### DNS su `uniacque.bg.it`
CNAME `educational` e `www.educational` sostituiti (da Wix a Cloudflare
Pages, target `uniacque-scuole.pages.dev`) il **2026-11-19 / 2026-11-23**
da IMteam (ticket #34369). Record CDN R2 (`cdn.educational`) e record
Resend non attivati: non necessari per operare.

### Email transazionali (form contatti)
- Provider: **Resend**
- Mittente: `no-reply@edoolearning.com` (dominio Edoomark verificato —
  scelta Fase 0, migrazione a dominio Uniacque opzionale)
- Destinatario: `educational@uniacque.bg.it`
- API key presente nelle env di Cloudflare Pages (Production + Preview)
- Invio parallelo al CRM Skillherz (fire-and-forget, `pub_test_*`)

### Analytics
- Cloudflare Web Analytics attivo via snippet condizionale
  (`PUBLIC_WEB_ANALYTICS_TOKEN` nelle env Pages).

### Flusso redazionale news
Documentato in dettaglio in `README.md` del repo, sezione
"Flusso redazionale news": file markdown + upload R2 + commit →
auto-deploy. Posso girare un tutorial se serve.

### Punti ancora aperti / nice-to-have
- Illustrazione definitiva per la pagina **FSL** (ora placeholder
  `roboto.png`)
- OG image brand Uniacque dedicata (1200×630 PNG) — ora c'è un
  fallback generico
- Attivazione **Image Transformations** lato account Cloudflare
  (richiede piano Pro, codice già pronto, opt-in via env var)

### Referenti operativi lato Uniacque
- **Comunicazione / contenuti**: Antonio Sarti Deponti
- **IT / DNS**: Andrea Gamba
- **Fornitore IT**: Alexandru Cadu + Alex Perez (teamQUALITY /
  Gruppo IMteam) — in cc per visibilità

Resto a disposizione per il passaggio di consegne, anche con una
call se preferisci.

Un abbraccio,
Marco

---

## Riferimenti incrociati

- `TODO.md` → sez. "Blocker esterni" (DNS Uniacque)
- `CHECKLIST-GOLIVE.md` → sez. 14 (Open points residui)
- Memoria `reference_dns_uniacque.md` → catena di contatto completa
- Memoria `project_handoff_giulia.md` → promemoria email finale a Giulia
