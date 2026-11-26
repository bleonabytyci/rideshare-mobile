# RideShare — Java 11: Njoftimet dhe angazhimi

## Çfare shtova ndaj javes 10

Ne kete jave shtova njoftimet per udhetarin. Kur shoferi e pranon kerkesen, udhetarit i shfaqet nje njoftim. Gjithashtu, njoftimet ruhen ne databaze dhe mund te hapen me vone.

Perdora edhe pjeset qe i kisha krijuar ne javen 10, si databazen, kyçjen dhe kerkesat per udhetim.

## Pergatitja

Per testim perdora:
- ID e udhetimit: `104` (fiktive)
- ID e kerkeses: `202` (fiktive)

Perdora Chrome normal per shoferin dhe Chrome Incognito per udhetarin, ne menyre qe te dy te ishin te kyçur ne llogari te ndryshme.

### Prova 1: Rasti 1 · Pergjigjja behet njoftim

- **Hapat dhe pergjigjja e shoferit:** U kyça si shofer, hapa udhetimin dhe e pranova kerkesen e udhetarit.
- **Çfare prisja te udhetari:** Prisja qe udhetarit t'i shfaqej nje njoftim i ri.
- **ID-ja e njoftimit, numri i palexuar dhe çfare pashe realisht:** U krijua nje njoftim. Numri 1 u shfaq te butoni Njoftimet.
- **Cila kerkese u hap dhe çfare mbeti pas Refresh:** Njoftimi me dergoi te kerkesa e sakte. Pas rifreskimit, kerkesa vazhdoi te shfaqej si e pranuar.

### Prova 2: Rasti 2 · Hapja dhe shenimi si i lexuar

- **ID-ja e njoftimit dhe cila kerkese u hap realisht:** Hapa njoftimin e krijuar per kerkesen e udhetimit Ferizaj – AAB.
- **Numri i palexuar para/pas konfirmimit nga serveri:** Para hapjes ishte 1, ndersa pas hapjes u be 0.
- **Çfare mbeti ne histori pas kthimit te lista dhe Refresh:** Njoftimi mbeti ne histori dhe shfaqej si i lexuar edhe pas rifreskimit.
- **Nese provova deshtimin e shenimit:** Nuk e provova kete skenar shtese.

### Prova 3: Rasti 3 · Rilidhja pa njoftime te dyfishta

- **ID-ja e kerkeses tjeter, dritarja offline dhe hapat:** Nuk e provova kete test. Nuk e shkeputa internetin gjate pranimit te kerkeses.
- **Çfare prisja pas rilidhjes dhe pas dy leximeve te tjera:** Prisja qe njoftimi te shfaqej pas rilidhjes dhe te mos krijoheshin njoftime te dyfishta.
- **Numri i rekordeve, ID-ja e njoftimit dhe alarmet qe pashe realisht:** Nuk e provova kete skenar, prandaj nuk kam rezultate.

## Prova me nje hyrje tjeter

Nuk e kam bere ende kete prove me kolegun.

Prisja qe edhe nje perdorues tjeter te merrte njoftim kur shoferi t'ia pranonte kerkesen.

## Ku gjendet kodi dhe çfare mbetet

Skedaret kryesore qe i ndryshova ose i krijova jane:

- `src/lib/njoftimet.ts`
- `src/lib/kerkesat.ts`
- `src/app/api/njoftimet/route.ts`
- `src/app/api/njoftimet/[id]/route.ts`
- `src/components/Njoftimet.tsx`
- `src/app/layout.tsx`
- `src/app/globals.css`
- `schema-java11.sql`

Njoftimet lexohen nga API-ja dhe shfaqen te butoni Njoftimet. Kur udhetari e hap nje njoftim, ai shenohet si i lexuar ne databaze.

Gjate testimit pata problem me pozicionimin e panelit te njoftimeve. E rregullova ne CSS duke ndryshuar pozicionin e panelit.

Mbetet te testohet rasti kur udhetari eshte offline dhe pastaj lidhet perseri.

## Zgjerime opsionale

Nuk e implementova Web Push ose refuzimin e kerkeses, sepse nuk kerkohen per kete jave.

## Ndihma nga AI (Artificial Intelligence — inteligjence artificiale)

E perdora per disa udhezime.

## Pas dorezimit te pare — perditeso me vone

Ky seksion do te plotesohet pas dorezimit te pare, me linkun e Issue-t, commit-in dhe korrigjimet eventuale.