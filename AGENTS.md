# Werken aan mijn portfolio

## Project en inhoud

Dit is het portfolio van Amélie Hermans, student Toegepaste Informatica. Recruiters, stagebegeleiders en andere bezoekers moeten snel mijn projecten, mijn bijdrage en mijn contactgegevens kunnen vinden.

- Lees `content.md` voor de sitemap, inhoud, beeldbeschrijvingen en openstaande informatie. Gebruik dat document als inhoudelijke referentie en houd het bij inhoudelijke wijzigingen gelijk met de site.
- Verzin geen projectresultaten, functies, cijfers, klantnamen, reviews of gebruikerstests. Is informatie onbekend, markeer die als ontbrekend of vraag het mij.
- Benoem bij groepsprojecten mijn eigen bijdrage. Gebruik geen projectgegevens die mij als enige maker voorstellen als dat niet klopt.
- Documenteer nieuwe externe beelden, teksten, lettertypes en iconen met bron en maker in `content.md`. Geef aan wanneer herkomst of rechten onbekend zijn.

## Schrijfstijl

**Stem:** persoonlijk, niet overdreven; nieuwsgierig, niet opschepperig.  
**Toon:** informeel en helder, in het Nederlands en in de ik-vorm. Schrijf korte, concrete zinnen.

Gebruik deze bestaande zinnen als voorbeelden van mijn stijl:

- “Ik combineer graag creativiteit en technologie en hou ervan om nieuwe dingen te leren en mezelf uit te dagen.”
- “Ik wandel graag in de natuur en in de bergen.”
- “Het is geweldig om mijn passie te delen, maar ik haal minstens evenveel voldoening uit het helpen van anderen en het zien hoe zij iets nieuws onder de knie krijgen.”
- “Daarnaast werkte ik het workshop- en reviewgedeelte uit en hielp ik mee aan de functionaliteit voor het bestellen van dessertjes.”

Schrijf **“ik maakte”** of **“ik werkte mee aan”**, niet “ik creëerde innovatieve oplossingen”. Schrijf **“bekijk project”**, niet “ontdek mijn indrukwekkende werk”. Gebruik de echte projectnaam en bijdrage in plaats van algemene marketingzinnen.

## UI- en ontwerpprincipes

- Maak de belangrijkste actie per onderdeel herkenbaar. Gebruik concrete knopteksten zoals “Bekijk project”, “Vergroot” en “Lees meer”. Geef icoonknoppen en links een toegankelijke naam.
- Groepeer informatie die bij elkaar hoort en lijn tekst en inhoud uit met de rest van de pagina. Beperk onnodige witruimte tussen secties.
- Gebruik voor gewone tekst minimaal 4,5:1 contrast en maak klik- en aanraakvlakken minstens 44 × 44 px.
- Controleer nieuwe afstanden op de bestaande schaal: bij voorkeur veelvouden van 8 px en 4 px voor kleine tussenruimtes.
- Bouw voort op mijn gekozen ontwerpen: het berglandschap met wegwijzers, projecttickets, het circusprogramma bij Over mij en bloemen op de vaardighedenkaart. Voeg geen gordijnen of donkeremoduskeuze toe.
- Houd mijn lichte achtergrond en bestaande kleurenpalet aan. Gebruik geen nieuwe kleuren zonder aanleiding. Zet decoratie nooit over tekst of belangrijke afbeeldingen.
- Gebruik animatie als aanvulling: inhoud moet zichtbaar en bedienbaar blijven. Respecteer `prefers-reduced-motion` en zorg dat toetsenbord- en aanraakbediening werken.
- Laat resterende vergelijkingsopties staan zolang ik nog geen definitieve keuze heb gemaakt; herstel geen eerder verwijderde keuzemenu's zonder opdracht.

## Code en design system

- De site is statisch en gebruikt HTML, CSS, JavaScript en gedeeltelijk Tailwind CSS. Voeg geen framework of buildproces toe zonder opdracht.
- Lees `design-system.md` en gebruik de semantische tokens in `@theme` in `tailwind-input.css`. De globale stijlen staan in `style.css`. Bekijk ook de geladen componentbestanden, zoals `skills-flowers.css` en `ervaring-zijpaneel.css`, en controleer bestaande overrides voordat je iets wijzigt.
- Hergebruik de componenten in `components.css` en de functies in `components.js`; voorbeelden staan in `design-system.md`. Gebruik Tailwind-utilities als ze de code vereenvoudigen; gebruik de automatische detectie van Tailwind-klassen en voer `npm run build:css` uit. Voeg geen Preflight-reset toe.
- Projecttickets staan in `index.html`; elk project heeft een eigen HTML-pagina met volledige inhoud zonder JavaScript. Houd bij inhoudelijke wijzigingen ook de oudere sjablonen in `project.html` gelijk en controleer de projectpagina apart.
- Gebruik geen rechtstreekse waarden zoals `text-[10px]`, hexkleuren of pixelafstanden in componenten. Gebruik bestaande Tailwind-klassen of voeg een semantische token toe in `@theme`.
- Zet eigen beelden in `img/` en projectbeelden in `img/projecten/`. Gebruik bestaande assets en controleer bestandsverwijzingen.

## Controleren

- Open bij wijzigingen de relevante pagina in de browser. Controleer leesbaarheid, afsnijding en interactie op een groot scherm en op 390 px breed.
- Behoud de mobiele navigatie, de aanduiding van de huidige sectie, de contactlinks en de navigatie tussen projectpagina's.
- Test bij wijzigingen aan tickets, modals of animaties de volledige interactie, ook met toetsenbord en bij verminderde beweging. Meld het duidelijk als een controle niet lukt.
