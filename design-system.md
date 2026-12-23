# Design system

Dit document beschrijft de gedeelde keuzes en herbruikbare componenten voor het portfolio. De inhoud en de doelgroep staan in [content.md](content.md); de werkafspraken staan in [AGENTS.md](AGENTS.md).

## Tokens

De semantische tokens en onderliggende schalen staan in `@theme` in [css/tailwind-input.css](css/tailwind-input.css). De Tailwind-build schrijft ze naar `css/tailwind.css`, dat beide pagina’s vóór de overige stylesheets laden. Tailwind zoekt gebruikte klassen automatisch in de projectbestanden. Voeg eigen tokens toe aan het bronbestand en voer `npm run build:css` uit; gebruik `npm run watch:css` om tijdens het werken automatisch opnieuw te bouwen.

| Groep | Gebruik |
| --- | --- |
| `--color-page`, `--color-surface` | Pagina- en kaartachtergrond. |
| `--paper-texture` | Gedeelde papiertextuur voor kaarten en dialogen. |
| `--color-text`, `--color-text-muted`, `--color-heading` | Lopende tekst, minder nadrukkelijke tekst en titels. |
| `--color-brand`, `--color-accent`, `--color-decoration` | Merkkleur, accenten en decoratieve details. |
| `--color-tint`, `--color-border`, `--color-on-brand` | Licht kleurvlak, randen en tekst op de merkkleur. |
| `--font-body`, `--font-heading` | Lettertypes voor lopende tekst en titels. |
| `--space-icon-label`, `--space-control-block`, `--space-control-inline` | Ruimte in en rond knoppen en links. |
| `--radius-control`, `--size-control-min` | Afronding en minimale hoogte van een bediening. |
| `--color-skill-*`, `--radius-skill`, `--size-skill-*`, `--shadow-skill` | Uiterlijk en afmetingen van vaardigheidsknoppen. |
| `--radius-category` | Afronding van categorieknoppen. |
| `--color-contact-*` | Rand, achtergrond en tekst van contactknoppen. |
| `--motion-control` | Overgangstijd van herbruikbare knoppen. |
| `--size-navigation-height`, `--tracking-wayfinder` | Basishoogte van de navigatie en letterafstand van de wegwijzers. |
| `--color-navigation-*`, `--space-navigation-*`, `--size-navigation-active-indicator` | Kleuren en afstanden van de navigatie en haar actieve link. |
| `--color-ticket-*`, `--radius-ticket`, `--shadow-ticket-paper` | Kleuren, afgeronde hoeken en schaduw van projecttickets. |
| `--grid-template-columns-cv`, `--text-cv-heading` | Kolomindeling en titel van de cv-pagina. |
| `--width-skill-dialog`, `--text-dialog-close` | Maximale breedte van de vaardighedenmodal en tekstgrootte van de sluitknoppen. |
| `--shadow-project-link*` | Schaduw van de projectknop. |
| `--text-ticket-title*`, `--text-project-title*` | Titels van tickets en projectpagina’s. |
| `--shadow-project-nav*`, `--grid-template-columns-gallery*`, `--height-gallery-image` | Schaduw van projectnavigatie en afmetingen van de afbeeldingengalerij. |

De bestaande namen zoals `--bg` en `--primary` zijn aliassen in `@theme` en verwijzen naar de semantische kleuren. De schalen `--space-step-*`, `--size-step-*`, `--font-size-*`, `--leading-*` en `--tracking-*` behouden bestaande maten; componenttokens zoals `--radius-program-card` geven die waarden een specifieke betekenis.

## Afstanden

Gebruik waar mogelijk gewone Tailwind-afstanden en -afrondingen in de HTML. Gebruik standaard een veelvoud van 8 px, bijvoorbeeld `gap-2`, `p-4` of `mb-6`. Gebruik stappen van 4 px voor fijnere afstanden in compacte onderdelen, zoals tussen een icoon en een tekst. Tailwind telt in stappen van 4 px: `p-4` is 16 px. Behoud specifieke maten waar ze nodig zijn voor uitlijning of animaties.

## Schermformaten

Gebruik de standaardbreekpunten van Tailwind: `sm` vanaf 640 px, `md` vanaf 768 px, `lg` vanaf 1024 px, `xl` vanaf 1280 px en `2xl` vanaf 1536 px. Gebruik in HTML varianten zoals `md:` en `max-md:`. Houd mediaqueries in CSS en JavaScript bij dezelfde grenzen, zodat de vormgeving en interacties samen omschakelen.

## Herbruikbare componenten aanroepen

De componentstijlen staan in [css/components.css](css/components.css), dat op beide pagina's geladen wordt. De functies voor dynamisch opgebouwde knoppen staan in [js/components.js](js/components.js). De huidige pagina gebruikt ze niet; laad dit bestand vóór je eigen script als je deze functies opnieuw gebruikt.

Een categorieknop maakt een knop met de juiste stijl en `aria-pressed`:

```js
const knop = PortfolioComponents.categoryButton({
  label: 'Technologieën',
  index: 0,
  selected: true
});
container.append(knop);
```

Een vaardigheidsknop krijgt een naam en optioneel een logo. De aanroepende code beheert de klik, selectie en uitleg; `logo` is alleen bedoeld voor vertrouwde, door de site zelf gemaakte HTML.

```js
const knop = PortfolioComponents.skillButton({
  name: 'PHP',
  index: 0,
  logo: notebookLogo('PHP')
});
container.append(knop);
```

Voor een contactlink of knop kan de CSS-component ook rechtstreeks in HTML gebruikt worden. Gebruik een link voor navigatie en een knop voor een actie; voeg een toegankelijke naam toe als die niet duidelijk uit de tekst blijkt.

```html
<a class="ds-contact-control" href="mailto:naam@voorbeeld.be">
  <span>naam@voorbeeld.be</span>
</a>
```

De categorieën en vaardigheden van de gekozen bloemenkaart staan in `index.html`. De vaardigheden staan per categorie in een `<template data-flower-template>`; een vaardigheidsknop bevat de naam in `data-flower-item` en de uitleg in `data-description`. Voeg bij een knop `type="button"` en `aria-pressed` toe. De lay-out staat met Tailwind-utilities in de HTML; gebruik standaardklassen of eigen tokens en bouw daarna de CSS opnieuw. `js/skills-flowers.js` verzorgt de selectie en mobiele modal. De uitlegkaart, bloemenhoek en indeling van de modal staan met Tailwind-klassen in de HTML. De bloemenachtergrond en verschijnanimatie staan in `css/skills-flowers.css`. De functies hierboven blijven beschikbaar voor andere dynamische componenten.

### Projectticket en navigatie

Projecttickets staan als herbruikbare HTML-structuur in `index.html`. Kopieer een `<article class="project-row">`, vul de projectgegevens in en geef de link het juiste `href`, `data-project-index` en een toegankelijke naam. De ticketstijlen staan in `css/style.css` en gebruiken de semantische tickettokens; de afscheuranimatie staat in `js/script.js`. Elk project heeft een eigen HTML-pagina in `paginas/`.

De indeling van de projectpagina's, de technologiechips, de tekstkaart en de galerij gebruiken Tailwind-klassen in de HTML. Gebruik standaard Tailwind-afmetingen waar ze overeenkomen; de berekende projectmaten en schaduwen staan in `css/tailwind-input.css`.

De navigatie staat als gewone HTML op beide pagina’s. Gebruik `class="topbar ds-navigation"` op de header en de bestaande `brand`- en navigatieklassen voor de inhoud. De pagina-specifieke links en de mobiele menu- en actieve-sectielogica blijven in de pagina en `js/navigation-active.js`.

De cv-pagina gebruikt Tailwind-klassen in `paginas/cv.html` voor de indeling en vormgeving. De downloadknop hergebruikt `ds-contact-control`; de cv-specifieke berekeningen staan als tokens in `css/tailwind-input.css`.

### Componentstatussen

Gedeelde categorie-, vaardigheids- en contactknoppen gebruiken de tokens voor hover, toetsenbordfocus, uitgeschakeld en `aria-invalid` in `css/components.css`. De tijdlijnknoppen hebben dezelfde statussen. Een statische kaart heeft geen knopstatussen; gebruik deze alleen bij interactieve componenten.

## Bestaande componenten

| Component | Vindplaats | Gebruik |
| --- | --- | --- |
| Navigatie en mobiel menu | `index.html`, `css/style.css`, `js/navigation-active.js` | Navigeren en de huidige sectie aanduiden. |
| Projectticket | `index.html`, `js/script.js`, `css/style.css` | Projectoverzicht en link naar een projectpagina. |
| Verhalenkaarten | `index.html` (Tailwind-utilities) | Foto en verhaal bij Over mij. |
| Vaardighedenkaart en mobiele uitleg | `index.html`, `js/skills-flowers.js`, `css/skills-flowers.css` | Vaardigheid kiezen en bijbehorende uitleg lezen. |
| Tijdlijn en zijpaneel | `index.html`, `js/script.js`, `js/ervaring-zijpaneel.js`, `css/ervaring-zijpaneel.css` | Het gekozen zijpaneel toont op mobiel een modal. |
| Contactlinks, footer en kopieermelding | `index.html` (footer met Tailwind-utilities), `js/contact-card-extra.js`, `css/style.css` | E-mail openen, telefoonnummer kopiëren en profielen bekijken. |

## Verder uitwerken

De categorieknoppen, vaardigheidsknoppen, directe contactknoppen, navigatie en projecttickets gebruiken de gedeelde componentlaag en semantische tokens. Sommige onderdelen hebben nog eigen waarden en oudere CSS-overrides. Zet die stapsgewijs om naar passende semantische tokens, controleer de werkelijke weergave en voeg pas een token toe als het een duidelijke functie heeft. Houd contrast, toetsenbordbediening, mobiele weergave en verminderde beweging bij elke wijziging in het oog.
