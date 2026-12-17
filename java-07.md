# Java 7 – Provo, korrigjo dhe shpjego RideShare-in

## Rasti im (P7-985, GitHub: bleonabytyci)

Rasti i zgjedhur: Rasti 2 – Udhetimi pa vende te lira.

Te dhenat personale te rastit:
- Nisja: Ferizaj
- Destinacioni: AAB
- Ora fillestare: 10:05
- Numri i vendeve: 2
- Ora e re per testim: 10:10

## Parashikimi

Mendoj se kur udhetimi ka 0 vende te lira, perdoruesi nuk duhet te mund te kerkoje nje vend. Aplikacioni duhet ta shfaqe mesazhin "Nuk ka vende te lira" dhe te mos lejoje kerkesen per udhetim.

## Ndryshimi i ri

Per kete rast zgjodha te sqaroj tekstin e faqes se kerkeses, qe perdoruesi ta kuptoje se veprimi eshte vetem demonstrim dhe nuk krijon rezervim real. Gjithashtu kontrollova sjelljen kur udhetimi nuk ka vende te lira dhe kur hapet nje ID qe nuk ekziston.

## Dy probleme (1. dhe 2.)

1. Ne `aplikacioni/src/app/udhetimi/[id]/kerkesa/page.tsx`, titulli "Simulim: Ne pritje" mund te kuptohej sikur kerkesa ishte derguar dhe priste pergjigje. Teksti poshte thoshte se nuk dergohej, por titulli krijonte paqartesi.

2. Ne listen e udhetimeve, nje udhetim pa vende shfaqet si "Vende te lira: 0". Vetem pas hapjes se detajeve perdoruesi sheh butonin e caktivizuar "Nuk ka vende te lira".

## Korrigjimi (arsyeja)

Skedari: aplikacioni/src/app/udhetimi/[id]/kerkesa/page.tsx

Korrigjimi: Ndryshova titullin ne "Kerkese vetem per demonstrim" dhe sqarova se kerkesa nuk u dergua dhe nuk u ruajt.

Arsyeja: Te dallohej qarte simulimi nga nje kerkese ose rezervim real dhe te shmangej pershtypja se veprimi kishte perfunduar.

Problemi i dyte u shenua, por nuk u ndryshua. Rruga e mesiperme eshte skedar burimor brenda projektit dhe ekziston ne repository.

## Prova 1 (Hapat, Pritshmeria, Vëzhgimi)

Hapat: Nga lista hapa Feriz – AAB (ID 4), pastaj zgjodha "Kerko vend".

Pritshmeria: Te shfaqen te dhenat e udhetimit dhe te sqarohet se veprimi eshte simulim, jo kerkese reale.

Vëzhgimi: U shfaqen ora 10:05 dhe 2 vende. Faqja shfaqi "Kerkese vetem per demonstrim" dhe "Kerkesa per Ferizaj nuk u dergua dhe nuk u ruajt".

## Prova 2 (Hapat, Pritshmeria, Vëzhgimi)

Hapat: Hapa udhetimin Lipjan – AAB (ID 3), pastaj provova edhe faqen e kerkeses.

Pritshmeria: Kur ka 0 vende, perdoruesi nuk duhet te mund te kerkoje vend.

Vëzhgimi: Detajet shfaqen me 0 vende dhe butoni "Nuk ka vende te lira" eshte i caktivizuar. Faqja e kerkeses shfaq "Nuk ka vende te lira".

## Prova 3 (Hapat, Pritshmeria, Vëzhgimi)

Hapat: Hapa `/udhetimi/999999`.

Pritshmeria: Te shfaqet mesazh i qarte dhe lidhje per t'u kthyer te lista.

Vëzhgimi: U shfaq "Udhëtimi nuk u gjet" dhe lidhja "Kthehu te lista".

## Ndihma nga AI

Perdora AI per te shqyrtuar paqartesine ne tekst, per te bere korrigjimin ne faqe dhe per te verifikuar rrjedhen ne shfletuesin lokal, lint-in dhe build-in. Provat dhe rezultatet jane shenuar me siper; do t'i perseris vete para dorezimit.

## Verifikimi teknik

`npm run build` perfundoi me sukses. ESLint kaloi per faqet e ndryshuara (`kerkesa/page.tsx` dhe `panel/page.tsx`). `npm run lint` per te gjithe aplikacionin ende raporton nje problem ekzistues ne `src/app/page.tsx:18`: perdoret nje element `<a>` per navigim brenda aplikacionit.

Rasti personal P7-985 perdor Ferizaj – AAB, oren 10:05, 2 vende dhe oren 10:10 per testim. Per proves se kufirit perdora udhetimin ekzistues ID 3 me 0 vende; per prove tjeter perdora ID 999999 qe nuk ekziston. Nuk ndryshova te dhena ne databaze.

## Commit-et

**Para korrigjimit:**

https://github.com/bleonabytyci/rideshare-mobile/commit/986b98a05aa004c21c96d4911dc461662eca12e7

**Pas korrigjimit te kodit:**

https://github.com/bleonabytyci/rideshare-mobile/commit/2270e454752e4163b653d39fda37a2e9d383651b
