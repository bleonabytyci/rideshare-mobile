# RideShare — Java 12 · Validimi dhe siguria mobile

## Çfare ndertova

Ne kete ushtrim u fokusova ne sigurine e procesit ekzistues te pranimit te kerkesave per udhetim.

Kontrollova dhe testova qe pranimi te kryhet vetem nga shoferi pronar i udhetimit. Serveri kontrollon sesionin e perdoruesit, rolin, pronarin e udhetimit, ID-ne e kerkeses dhe statusin e saj.

Pranimi dhe zbritja e vendeve realizohen ne nje operacion te mbrojtur ne databaze. Per kete perdoret `FOR UPDATE`, qe bllokon rreshtat perkates gjate procesit, si dhe kontrolli `vende_lira > 0`.

Gjithashtu, para pranimit kontrollohet nese kerkesa eshte tashme e pranuar. Kjo parandalon zbritjen e dyte te vendit kur i njejti veprim perseritet.

Fshehja e butonit nuk mjafton, sepse perdoruesi mund ta therrase API-ne edhe jashte nderfaqes. Prandaj kontrolli behet ne server.

## Pergatitja

Testet u realizuan ne ambientin lokal te projektit RideShare, duke perdorur llogari ekzistuese dhe te dhena fiktive per testim.

- Per testet e para u perdoren udhetimet me ID 1 dhe 5.
- Udhetimi 5 kishte fillimisht 1 vend te lire.
- Udhetimi 1 kishte 2 vende te lira dhe nje shofer tjeter si pronar.
- Per testin e konkurrences u krijua udhetimi testues me ID 6.
- Udhetimi 6 kishte 1 vend te lire dhe dy kerkesa te ndryshme ne pritje.
- Kerkesat testuese kishin ID 5 dhe 6, me udhetare fiktive `JAVA12-TEST-A` dhe `JAVA12-TEST-B`.

Per testet u perdoren sesione te ndara te shfletuesit kur ishte e nevojshme. Per testin e konkurrences, dy thirrjet API u nisen njekohesisht nga sesioni i shoferit pronar.

Nuk u publikuan kredenciale, cookies apo token-e.

## Provat qe bera

### Rasti 1 · Pranimi i vlefshem

- ID e udhetimit: `5`.
- ID e kerkeses: `3`.
- Vendet para pranimit: `1`.
- Vendet pas pranimit: `0`.

Udhëtari dergoi kerkesen nga nderfaqja dhe kerkesa u shfaq me statusin `Ne pritje`.

Shoferi pronar e pranoi kerkesen. Aplikacioni shfaqi mesazhin `Pranimi u ruajt.` dhe numri i vendeve u be `0`.

Verifikimi ne databaze tregoi:
- `udhetim_id = 5`
- `kerkesa_id = 3`
- `vende_lira = 0`
- `status = e pranuar`

Pas rileximit, udhetari e pa kerkesen me statusin `U pranua`.

**Testimi i pranimit te perseritur:**

E dergova perseri te njejten kerkese permes API-se, me te njejten ID `3`. Serveri u pergjigj me statusin HTTP `200`.

Pas kontrollit ne databaze, vendet mbeten `0` dhe kerkesa vazhdoi te kishte statusin `e pranuar`. Pra, pranimi i perseritur nuk zbriti nje vend tjeter.

### Rasti 2 · Serveri refuzon veprimin e palejuar

Per kete test perdora udhetimin me ID `1`, pronari i te cilit ishte nje shofer tjeter.

Udhëtari dergoi nje kerkese dhe ajo u ruajt me statusin `ne pritje`. Udhetimi kishte 2 vende te lira.

Nga sesioni i nje shoferi qe nuk ishte pronar, e thirra drejtpersedrejti API-ne me metoden `PATCH` dhe ID-ne e kerkeses.

Rezultati real ishte:

- Statusi HTTP: `403 Forbidden`.
- Serveri refuzoi veprimin.
- Kerkesa mbeti `ne pritje`.
- Vendet mbeten `2`.
- Pronari i udhetimit mbeti i njejti.

Verifikimi ne databaze tregoi:
- `udhetim_id = 1`
- `kerkesa_id = 4`
- `vende_lira = 2`
- `status = ne pritje`

Ky test vertetoi se nje shofer qe nuk eshte pronar nuk mund ta pranoje kerkesen, edhe nese e thirr API-ne drejtpersedrejti.

### Rasti 3 · Vendi i fundit, vetem nje fitues

Per kete test krijova nje udhetim fiktiv me ID `6`, me vetem nje vend te lire dhe dy kerkesa te ndryshme ne pritje.

Gjendja fillestare ne databaze ishte:

- Udhetimi: `6`.
- Vende te lira: `1`.
- Kerkesa e pare: `5`, statusi `ne pritje`.
- Kerkesa e dyte: `6`, statusi `ne pritje`.

Nga sesioni i shoferit pronar, nisa dy kerkesa per pranim njekohesisht, duke perdorur `Promise.all` ne Console te shfletuesit.

Rezultatet reale nga API-ja ishin:

- Kerkesa `5`: HTTP `200` – u pranua.
- Kerkesa `6`: HTTP `409` – u refuzua.

Pas perfundimit te dy thirrjeve, kontrollova databazen ne Neon.

Rezultati perfundimtar ishte:

- Udhetimi `6` kishte `0` vende te lira.
- Kerkesa `5` kishte statusin `e pranuar`.
- Kerkesa `6` mbeti me statusin `ne pritje`.

Ky test vertetoi se dy kerkesa te ndryshme mund te konkurrojne per vendin e fundit, por vetem njera pranohet. Vendet nuk behen negative dhe nuk ndodhin dy pranime per nje vend.

### Testet shtese te validimit

**ID e pavlefshme**

Dergoja API-se nje kerkese me ID `abc`.

Rezultati:
- HTTP `400 Bad Request`.
- Mesazhi: `ID-ja e kërkesës nuk është e vlefshme.`

Serveri e refuzoi kerkesen per shkak te formatit te gabuar te ID-se.

**Pa sesion te vlefshem**

Dergoja kerkesen pa cookies te sesionit, duke perdorur `credentials: "omit"`.

Rezultati:
- HTTP `401 Unauthorized`.
- Mesazhi: `Hyr në llogari.`

Kjo vertetoi se serveri nuk lejon pranimin pa nje perdorues te identifikuar.

**Pranimi kur nuk ka vende te lira**

Provova te pranoja kerkesen e dyte te udhetimit `6`, pasi vendi i vetem ishte zene.

Rezultati:
- HTTP `409 Conflict`.
- Mesazhi: `Nuk ka vende të lira për ta pranuar kërkesën.`
- Kerkesa mbeti `ne pritje`.
- Vendet mbeten `0`.

## Ku gjendet puna

Pjeset kryesore te projektit gjenden ne keto skedare:

- `aplikacioni/src/lib/kerkesat.ts` – logjika e dergimit, leximit dhe pranimit te kerkesave.
- `aplikacioni/src/lib/lejet.ts` – leximi dhe kontrolli i perdoruesit nga sesioni.
- `aplikacioni/src/app/api/udhetimet/[id]/kerkesat/route.ts` – endpoint-et GET, POST dhe PATCH.
- `aplikacioni/schema.sql` dhe skedaret e tjere te skemes – struktura e databazes.
- `aplikacioni/schema-java11.sql` – struktura e njoftimeve te shtuara ne ushtrimin paraprak.

Gjate pranimit, serveri kontrollon pronarin dhe statusin e kerkeses. Ne databaze perdoret `FOR UPDATE` per bllokimin e rreshtave, ndersa `vende_lira > 0` parandalon zbritjen kur nuk ka vende. Statusi i kerkeses ndryshohet vetem kur zbritja e vendit realizohet me sukses.

Aplikacioni u testua lokalisht. Nuk po vendos link publik, sepse nuk kam konfirmuar publikimin e tij.

## Prova me kolegun

Testi i konkurrences u realizua me dy kerkesa te ndryshme testuese, te nisura njekohesisht nga sesioni i shoferit pronar.

Prova me kolegun ne dy sesione te ndara nuk u realizua. Per kete arsye, nuk paraqes rezultat te pakonfirmuar per kete pjese.

## Kufizimi dhe permiresimi

Gjate ketij ushtrimi u vertetuan:

- Pranimi i vlefshem nga shoferi pronar.
- Refuzimi i nje shoferi qe nuk eshte pronar.
- Moszbritja e dyte e vendit gjate pranimit te perseritur.
- Refuzimi i ID-se se pavlefshme.
- Refuzimi i kerkeses pa sesion.
- Refuzimi i pranimit kur nuk ka vende.
- Mbrojtja ndaj dy kerkesave qe konkurrojne per vendin e fundit.

Permiresim i ardhshem mbetet prova me kolegun ne dy sesione te ndara dhe testimi shtese me renditje te ndryshme te thirrjeve.

## Ndihma nga AI (Artificial Intelligence – inteligjence artificiale)

E perdora ChatGPT per ndihme ne kuptimin e disa pjeseve te kodit, zgjidhjen e problemeve dhe pergatitjen e testeve.

Rezultatet u verifikuan praktikisht duke perdorur aplikacionin lokal, API-ne nga Console e shfletuesit dhe Neon SQL Editor. Pergjigjet e serverit u krahasuan me gjendjen reale te ruajtur ne databaze.

Gjithashtu, u ekzekutuan komandat `npm run lint` dhe `npm run build`, te cilat perfunduan me sukses.

## Pas dorezimit te pare

Ky seksion do te plotesohet pas dorezimit te pare me linkun e Issue-t, commit-in e kontrolluar dhe permiresimet e realizuara.