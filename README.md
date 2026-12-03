# Kviss · TDT4136 H26

Mobil eksamenstrening i introduksjon til kunstig intelligens. «Start økten» på oversikten åpner begrepskort i Søk. Emnebiblioteket gir tilgang til alle emner, og søkefeltet finner norske og engelske fagtermer og forkortelser.

## Kjør lokalt

Bruk Node.js 22 og npm. Kjør i repoets rot.

```sh
npm install
npm run dev
```

Åpne Local-adressen Vite skriver ut. På en telefon på samme Wi-Fi åpner du Network-adressen fra samme utskrift. Nettverket og maskinens brannmur må tillate forbindelsen.

```sh
npm run check
npm run build
npm run preview
```

Produksjonsbygget ligger i `dist/` og kan serveres som statiske filer. Font, figurer og oppgaver følger med bygget. Appen bruker React, TypeScript og Vite.

## Bruk og lagring

- **Begrepskort** har spørsmål, fasit, forklaring, eksempel og kilde. Snu kortet og velg Kan, Usikker eller Øv igjen. Omvendte kort spør etter fagbegrepet.
- **Quiz** blander fagtermer og anvendelsesoppgaver. Hvert spørsmål har fire svaralternativer med én fasit.
- **Neste steg** følger én konkret oppgave. BFS og DFS deler en graf. UCS, grådig søk og A* deler en vektet graf. De korte quizvariantene varierer blant annet kantkostnader, utfall og ord med reproduserbare seed.
- En økt har opptil ti svar. Feil kan komme igjen én gang etter minst to mellomliggende oppgaver. Kort som fortsatt er vanskelige finnes i **Øv på feil**. En ny økt erstatter den aktive økten og bevarer tidligere fremgang.
- Økten, kortets bakside, valgt svar, repetisjonskøen og fremgang lagres i nettleserens `localStorage` under `kviss.tdt4136.h26.v1`. Et mestret begrep har fått Kan eller et riktig quizsvar ved siste vurdering. Stegoppgaver spores separat. Fremgang følger nettleserprofilen og opprinnelsen, inkludert vert og port.

## Fagbank

| Emne | Ordinære kort |
| --- | ---: |
| Agenter og miljøer | 39 |
| Søk | 63 |
| Komplekse søkemiljøer | 39 |
| Begrensningsproblemer | 33 |
| Spillsøk | 35 |
| Spillteori | 29 |
| Utsagnslogikk | 38 |
| Førsteordenslogikk | 43 |
| Kunnskapsrepresentasjon | 31 |
| Planlegging | 34 |
| Språkteknologi | 62 |
| Filosofi og etikk | 33 |
| **Sum** | **479** |

Ordinær quiz har **550 spørsmålsmaler**. Det er én per begrep, hvorav 24 har egne anvendelsesspørsmål med håndskrevne svaralternativer, samt 71 delsteg som også egner seg som selvstendige flervalgsoppgaver. Neste steg har **20 flertrinnsoppgaver med 76 delsteg** i den faste øvingsvarianten. Tallene teller hver mal én gang uansett rekkefølge på svaralternativer. Tilleggsdelen har to egne kort og to quizspørsmål.

Faginnholdet ligger i `src/data/`. Hver fagfil har én rad per begrep med sju felt adskilt av loddrett strek. Feltene er stabil slug, norsk term, engelsk term, spørsmål, svar, forklaring og eksempel. Emne-ID og slug utgjør kortets permanente ID. Emnet og kildeoppslaget i `src/model.ts` gir kildevisningen. Anvendelsesspørsmål refererer til samme ID i `src/data/applied.ts`. Flertrinnsoppgaver og illustrasjonsdata ligger i `src/exercises/`.

### Pensumavgrensning

Katalogen følger oppgitt H26-avgrensning for AIMA, fjerde globale utgave, kapittel 1–11, utvalgte deler av 24–25 og kapittel 28. Spillteori bruker §§17.2.1–17.2.3 som støtte. Oppgavene og eksemplene er egenformulerte.

Forelesning 9 omtaler lærte ordvektorer med henvisning til §25.1 på PDF-side 27, sekvens-til-sekvens, attention og transformere i oversettelse på PDF-side 53, samt språkmodellering på PDF-side 8, 23 og 57. Appen bruker disse konkrete temaene i ordinære økter. De nøyaktige eksamensparagrafene i kapittel 25 er uavklarte. Kontekstuelle representasjoner og fortrening ligger derfor under **Mulig tillegg · kap. 25**, utenfor blandede standardøkter og pensumprogresjon.

Eksklusjonslisten omfatter §§5.3.3, 5.3.4, 5.5, 7.7, 9.4.2–9.4.5, 9.5.4, 10.2.3, 10.4, 10.6, 11.1.2–11.1.3, 11.2.3–11.2.4, 11.3.1–11.3.2, 11.4.3, 11.6, 24.2.1, 24.3.1–24.3.2, 24.4, 24.5 og 28.3.5–28.3.6. Vanlig backtracking, DPLL, WalkSAT, baklengskjeding, førsteordensresolusjon og databasesemantikk i §8.2.8 inngår.

## GitHub Pages

[Åpne Kviss](https://adrianjlundd.github.io/kviss/) eller gå direkte til [English Flashcards](https://adrianjlundd.github.io/kviss/#/english-flashcards). Kildekoden ligger på `main`. GitHub Pages serverer roten av `gh-pages`.

For en ny utgivelse, kjør `npm ci`, `npm run check` og `npm run build:pages`. Kopier innholdet i `dist/` til en separat utsjekk av `gh-pages`, behold `.nojekyll`, og commit og push utgivelsen. Pages-bygget bruker `/kviss/` som grunnsti.

## Vercel

1. Legg repoet i en Git-konto som Vercel har tilgang til.
2. Velg **Add New → Project** i Vercel, finn repoet og velg **Import**.
3. Velg repoets rot som Root Directory og **Vite** som Framework Preset. Bruk `npm run build` som byggekommando og `dist` som Output Directory. Appen krever ingen miljøvariabler.
4. Velg **Deploy** når du selv vil publisere.

Emner, register og økter bruker fragmentruter som `/#/emne/search`, `/#/register/IDDFS` og `/#/okt`. Nettleseren ber serveren om rotfilen ved oppfrisking av et bokmerke. Øktbokmerket åpner den økten som er lagret i den aktuelle nettleseren. [Vercels Vite-dokumentasjon](https://vercel.com/docs/frameworks/frontend/vite)

## Kontroll

`npm run check` validerer ID-er, felt, emnetilhørighet, referanser, quizalternativer, grafkanter, utvalgte eksklusjoner og at tilleggsstoff holdes adskilt. Den sammenligner løsningssteg med forventede fasiter, sjekker begge seedvariantene og tester øktvalg, repetisjon og beskyttelse mot dobbeltvurdering. Byggekommandoen kjører TypeScript-kontroll før Vite lager produksjonsfilene.
