# Sweet Home Tolmezzo · sito statico

Sito per l'appartamento Sweet Home (Via Roma 25/A, Tolmezzo), con prenotazione diretta tramite **Welora**.
HTML, CSS e JS puri, senza dipendenze: si pubblica così com'è su qualsiasi hosting statico
(GitHub Pages, Netlify, Cloudflare Pages, Apache/Nginx).

## Pagine

| File | URL | Contenuto |
|---|---|---|
| `index.html` | `/` | Home: presentazione, widget di ricerca Welora, stanze, galleria, servizi, dintorni, sapori, posizione, info, FAQ, contatti |
| `prenota.html` | `/prenota` | **Pagina risultati** del widget Welora (disponibilità, prezzi, conferma) |
| `guida-tolmezzo-carnia.html` | `/guida-tolmezzo-carnia` | Guida a Tolmezzo e alla Carnia con itinerari (contenuto per la SEO) |
| `condizioni.html` | `/condizioni` | Condizioni di prenotazione (link richiesto da Welora) |
| `privacy.html` | `/privacy` | Informativa privacy (link richiesto da Welora) |
| `404.html` | — | Pagina non trovata |

`assets/style.css` (stile), `assets/site.js` (menu, galleria, mappa su consenso), `assets/fonts/` (font in locale),
`img/` (foto WebP 480/960/1400 px, ritagliate senza filigrana).

## Prenotazioni Welora: configurazione

Il widget è lo stesso usato per La Farie nel sito dell'Albergo Diffuso Socchieve:

```html
<!-- home: barra di ricerca, rimanda alla pagina risultati -->
<div data-welora-booking data-slug="ad" data-mode="stays" data-view="search" data-branding="none"></div>
<!-- /prenota: risultati e conferma -->
<div data-welora-booking data-slug="ad" data-mode="stays" data-view="results" data-branding="none"></div>
<script src="https://portal.welora.it/assets/js/booking-widget.js?v=20261113-5" defer></script>
```

Lo slug `ad` è quello della pagina pubblica Welora "Prenota con Sweet Home" (`portal.welora.it/booking/ad/stays`).

In **Welora → Configurazione → Sito e widget → Widget soggiorni**, sezione *3. Collegamento al sito*:

1. attivare **Abilita questo widget nel sito esterno**;
2. **Dominio autorizzato**: il dominio definitivo del sito (es. `https://sweethometolmezzo.it`);
3. **Pagina risultati nel sito**: `/prenota`;
4. salvare. In *Informative* del motore soggiorni inserire i link a `/condizioni` e `/privacy`.

Finché il dominio non è autorizzato il widget risponde con un errore CORS: in anteprima locale (`localhost`)
è normale vedere "Failed to fetch".

I colori del widget sono impostati in `assets/style.css` con le variabili `--welora-*` (miele `#e6a53c`,
testo `#1d2b29`, font Inter Tight, raggio 14px), quindi non serve incollare altro CSS nel portale.

## Anteprima locale

```bash
python _tools/serve.py 8000   # http://localhost:8000, URL senza .html come in produzione
```

## Prima della messa online

- Sostituire `https://sweethometolmezzo.it` (canonical, Open Graph, sitemap, robots) se il dominio sarà diverso.
- Far verificare **privacy** e **condizioni** (titolare, tempi di conservazione, penali di cancellazione/no-show uguali a quelle impostate in Welora).
- Orari: il sito usa quelli del sito ufficiale (check-in 14:30–20:00, check-out 10:30); su Bedandbreakfast.eu risultano 15–19 / 8–10: allinearli.
- Capienza massima: non indicata nelle fonti; la decide la tariffa in Welora.
- Google Business Profile e Search Console: stesso nome, indirizzo e telefono del sito; inviare `sitemap.xml`.
