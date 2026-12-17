# RideShare — Java 14

## Çfarë ndërtova

Gjate Java 14 vazhdova zhvillimin e aplikacionit RideShare, duke u fokusuar ne testimin e pranimit te kerkesave per udhetim.

Nga Java 13 ne Java 14 shtova konfigurimin e testeve automatike duke perdorur `node:test` te Node.js. Ne `package.json` shtova komanden `test`, ndersa krijova skedarin `tests/pranim.test.mjs`.

Testimi u fokusua ne tri raste:
- Pranimi i kerkeses nga shoferi pronar kur ka vende te lira.
- Refuzimi i kerkeses se dyte kur vendi i fundit eshte zene.
- Ndalimi i nje shoferi tjeter qe nuk eshte pronar i udhetimit.

## Prova 1 — Testet dhe ndërtimi

- Skedari i testit: `aplikacioni/tests/pranim.test.mjs`
- Komanda: `npm test`
- Rezultati: 3 teste kaluan, 0 deshtuan.
- Komanda e ndertimit: `npm run build`
- Rezultati: Build perfundoi me sukses, pa gabime TypeScript.
- Commit-i i testuar: Ende nuk eshte krijuar commit per ndryshimet e Java 14.

| Rasti | Gjendja dhe veprimi | Pritshmeria | Rezultati real pas rileximit | Niveli i proves |
| --- | --- | --- | --- | --- |
| 1 · Pranimi i vlefshem | Dritoni pranon kerkesen e Artes kur ka nje vend te lire. | Kerkesa pranohet dhe vendet zbresin nga 1 ne 0. | Testi kaloi. | Simulim lokal |
| 2 · Vendi i fundit eshte zene | Dritoni pranon kerkesen e pare dhe provohet kerkesa e dyte. | Kerkesa e dyte mbetet ne pritje dhe pergjigjja eshte 409. | Testi kaloi. | Simulim lokal |
| 3 · Shoferi tjeter nuk ka leje | Beni provon te pranoje kerkesen ne udhetimin e Dritonit. | Pergjigjja eshte 403 dhe kerkesa mbetet ne pritje. | Testi kaloi. | Simulim lokal |

### Testimi i gabimit te perkohshem

Gabimi u krijua ne testin e pare duke hequr perkohesisht zbritjen e numrit te vendeve:

`udhetimi.vende -= 1;`

Testi i pare e kapi gabimin. Vlera reale ishte 1, ndersa vlera e pritur ishte 0. Kjo tregoi se testi mund ta identifikoje rastin kur vendet nuk zvogelohen pas pranimit.

Pas rikthimit te rreshtit te sakte, ekzekutova perseri `npm test`. Te tri testet kaluan me sukses.

### Kontrolli i versionit para publikimit

Kontrollin e bera manualisht ne terminal duke ekzekutuar:

- `npm test` — 3 teste kaluan.
- `npm run build` — ndertimi perfundoi me sukses.

Kontrolli automatik ne GitHub Actions dhe publikimi perfundimtar ende nuk jane verifikuar.

## Prova 2 — Demonstrimi publik

Demonstrimi publik ende nuk eshte realizuar dhe verifikuar per Java 14.

Per demonstrimin do te perdoren dy sesione te ndara:
- Arta hyn si udhetare dhe dergon kerkese per udhetim.
- Dritoni hyn si shofer dhe pranon kerkesen.
- Pas rifreskimit do te kontrollohet qe te dy perdoruesit shohin statusin e njejte te kerkeses dhe numrin e sakte te vendeve te lira.

Adresa publike, commit-i i publikuar, pajisja dhe shfletuesi do te plotesohen pas demonstrimit real.

## Prova 3 — Udhëzimet në README

Rruga lokale e projektit:

`C:\Users\User\Documents\GitHub\rideshare-mobile\aplikacioni`

Komandat per instalim, nisje dhe testim:

Instalimi i varesiveve:

`npm install`

Nisja e aplikacionit ne zhvillim:

`npm run dev`

Ekzekutimi i testeve:

`npm test`

Ndertimi per production:

`npm run build`

Aplikacioni perdor Neon PostgreSQL per databazen.

Variabla e konfigurimit te databazes:

`DATABASE_URL`

Vlerat private ruhen ne `.env.local` dhe nuk duhet te publikohen ne GitHub.

## Kufizimet dhe hapi i ardhshëm

Testet aktuale jane simulime lokale. Ato nuk therrasin drejtpersedrejti funksionin real `pranoKerkese()` dhe nuk verifikojne pergjigjet reale HTTP 403 dhe 409.

Ende duhet te verifikohen:
- Testimi i funksionit real dhe API-se.
- Ruajtja e sakte e statusit dhe vendeve ne databaze.
- Demonstrimi publik me dy sesione te ndara.
- Ekzekutimi i GitHub Actions.
- Verifikimi i commit-it te publikuar.

Keto prova do te realizohen para dorezimit perfundimtar te detyres.

## Përdorimi i AI

Gjate realizimit te Java 14, perdorimi i AI ka qene shume i kufizuar. Pjesen me te madhe te punes e kam realizuar vete. AI me ka ndihmuar vetem ne disa sqarime te vogla lidhur me organizimin e testeve dhe interpretimin e rezultateve. Testet i kam ekzekutuar dhe rezultatet i kam verifikuar vete ne terminal