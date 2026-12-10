# RideShare · Java 13

## Pika e nisjes

- **Faqja dhe skenari fiktiv:** Faqja e detajeve te udhetimit `/udhetimi/1`, me udhetimin Prishtine – AAB.
- **Pajisja ose emulimi, gjeresia, shfletuesi dhe versioni:** Emulimi Moto G Power ne Lighthouse, shfletuesi Chromium 158.0.0.0 dhe Lighthouse 13.5.0. Gjeresia e ekranit nuk eshte regjistruar.
- **Menyra e nisjes, profili i rrjetit dhe gjendja e cache-it:** Aplikacioni eshte nisur ne menyren production me `npm run build` dhe `npm run start`. Lighthouse eshte perdorur me profilin Slow 4G dhe Mobile. Cache eshte perdorur sipas gjendjes normale te shfletuesit.
- **Problemi qe pashe dhe cfare parashikova:** Ne disa matje verejta levizje te vogel te elementeve gjate ngarkimit te faqes. Parashikova se rezervimi i hapesires per seksionin e kerkesave do ta bente pamjen me stabile.

## Matjet

Metrika e zgjedhur: Largest Contentful Paint (LCP), ne sekonda.

| Versioni | Commit | Metrika / njesia | Matja 1 | Matja 2 | Matja 3 | Mediana |
| --- | --- | --- | --- | --- | --- | --- |
| Para | Nuk eshte regjistruar | LCP / sekonda | 1.9 s | 4.8 s | 2.2 s | 2.2 s |
| Pas | Nuk eshte regjistruar | LCP / sekonda | 2.0 s | 2.0 s | 1.8 s | 2.0 s |

## Ndryshimi

- **Cfare ndryshova dhe ne cilin skedar:** Ne skedarin `src/app/globals.css` shtova `min-height: 180px` per klasen `.kerkesat`, me qellim qe seksioni i kerkesave te kete hapesire te rezervuar gjate ngarkimit.

```css
/* Java 13 - Stabiliteti i pamjes */
.kerkesat {
  min-height: 180px;
}
```

- **Cfare tregojne matjet dhe cfare mund te kete ndikuar ne to:** Mediana e LCP para ndryshimit ishte 2.2 sekonda, ndersa pas ndryshimit ishte 2.0 sekonda. Kjo tregon nje permiresim te vogel ne kohen e shfaqjes se permbajtjes kryesore. Rezultatet mund te ndikohen nga rrjeti, cache dhe te dhenat e ruajtura ne IndexedDB. Lighthouse shfaqi paralajmerime per IndexedDB dhe per ngarkim te ngadalshem, prandaj rezultatet mund te kene nje shkalle variacioni.
- **Lidhja e proves ose e pamjes pa te dhena personale:** Pamjet e rezultateve Lighthouse per faqen `/udhetimi/1` jane perdorur si prove. Duhet te bashkengjiten pamjet pa te dhena personale.

## Rasti 1 · Lista mberrin me shpejt

- **Filtri qe provova dhe detajet qe u hapen:** Nuk kam te regjistruar nje prove te konfirmuar te filtrit dhe hapjes se detajeve gjate ketij ushtrimi.

## Rasti 2 · Pamja mbetet e qendrueshme

- **Pamja ne telefon dhe cfare ndodhi me butonin gjate ngarkimit:** Faqja u testua me emulimin Moto G Power ne Lighthouse. U shtua hapesire minimale per seksionin e kerkesave me `min-height: 180px`. Levizja e butonit gjate ngarkimit nuk eshte regjistruar si prove e vecante.

## Rasti 3 · Optimizimi ruan saktesine

- **Kerkesa fiktive dhe numri i vendeve para/pas pranimit:** U testua udhetimi Ferizaj – AAB. Para pranimit kishte 2 vende te lira. Pas pranimit te kerkeses nga shoferi, numri u be 1.
- **Cfare ndodhi kur riprovova veprimin dhe kur hapa nje llogari tjeter:** Pas rifreskimit te faqes, numri i vendeve mbeti 1. Pasagjeri pa statusin "U pranua" dhe mori njoftimin "Kerkesa jote eshte pranuar". Pranimi i perseritur i se njejtes kerkese dhe dukshmeria e kerkeses nga nje llogari e trete nuk jane testuar.
- **Cfare deshtoi ose mbeti pa provuar:** Nuk u testua pranimi i perseritur dhe nuk u verifikua privatësia e kerkeses me nje llogari te trete.

## Dorezimi

- **Lidhja e Issue-t, pasi ta hapesh:** Te vendoset lidhja e Issue-t te dorezimit te Java 13 pasi te hapet.
- **Cfare korrigjova, nese kerkoi korrigjim kontrolli:** Nuk eshte regjistruar ende ndonje korrigjim i kerkuar nga kontrolli.
