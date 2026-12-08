# RideShare — Java 12 · Validimi dhe siguria mobile

## Çfare ndertova

Ne kete ushtrim u fokusova ne sigurine e procesit ekzistues te pranimit te kerkesave per udhetim.

Kontrollova dhe testova qe pranimi te kryhet vetem nga shoferi pronar i udhetimit. Serveri kontrollon sesionin e perdoruesit, rolin, pronarin e udhetimit, ID-ne e kerkeses dhe statusin e saj.

Pranimi dhe zbritja e vendeve realizohen ne nje operacion te mbrojtur ne databaze. Per kete perdoret `FOR UPDATE`, qe bllokon rreshtat perkates gjate procesit, si dhe kontrolli `vende_lira > 0`.

Gjithashtu, para pranimit kontrollohet nese kerkesa eshte tashme e pranuar. Kjo parandalon zbritjen e dyte te vendit kur i njejti veprim perseritet.

Fshehja e butonit nuk mjafton, sepse perdoruesi mund ta therrase API-ne edhe jashte nderfaqes. Prandaj kontrolli duhet te behet ne server.

## Pergatitja

Testet u realizuan ne ambientin lokal te projektit RideShare, duke perdorur dy sesione te ndara te shfletuesit:

- Sesioni i pare: perdoruesi me rolin udhetar.
- Sesioni i dyte: perdoruesi me rolin shofer.
- U perdoren udhetimet testuese me ID 1 dhe 5.
- Udhetimi 5 kishte fillimisht 1 vend te lire.
- Udhetimi 1 kishte 2 vende te lira dhe nje shofer tjeter si pronar.

Nuk u publikuan kredenciale, cookies apo token-e.

## Provat qe bera

### Rasti 1 · Pranimi i vlefshem

- ID e udhetimit: `5`.
- ID e kerkeses: `3`.
- Shoferi pronar: perdoruesi i kycur si shofer.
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

**Testet e tjera te validimit:**

Testet me sesion te munguar dhe me ID te pavlefshme nuk u realizuan ende.

### Rasti 3 · Vendi i fundit, vetem nje fitues

Ky test nuk u realizua ende me dy kerkesa te ndryshme dhe dy thirrje paralele.

Nuk u paraqit nje rezultat i sajuar. Testimi i pranimit te perseritur te se njejtes kerkese nuk eshte i njejte me testimin e dy udhetareve qe konkurrojne per vendin e fundit.

Per kete arsye, nuk mund te konfirmoj ende rezultatin e proves se konkurrences.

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

Prova me kolegun nuk eshte realizuar ende. Nuk kam rezultat per te raportuar ne kete seksion.

## Kufizimi dhe permiresimi

Gjate ketij ushtrimi u vertetuan pranimi i vlefshem, moszbritja e dyte e vendit gjate pranimit te perseritur dhe refuzimi i nje shoferi qe nuk eshte pronar.

Mbeten per t'u testuar:
- Kerkesa pa sesion te vlefshem.
- ID-te e pavlefshme.
- Pranimi kur nuk ka vende te lira.
- Dy kerkesa te ndryshme qe konkurrojne njekohesisht per nje vend te fundit.
- Prova me kolegun.

Permiresimi i ardhshem eshte testimi i konkurrences me dy kerkesa te ndryshme dhe verifikimi i gjendjes perfundimtare ne databaze.

## Ndihma nga AI (Artificial Intelligence – inteligjence artificiale)
E perdora Chatin per disa gjera qe nuk me funksiononin.

Rezultatet u verifikuan praktikisht duke perdorur aplikacionin lokal, API-ne nga Console e shfletuesit dhe Neon SQL Editor. Pergjigjet e serverit u krahasuan me gjendjen reale te ruajtur ne databaze.

## Pas dorezimit te pare

Ky seksion do te plotesohet pas dorezimit te pare me linkun e Issue-t, commit-in e kontrolluar dhe permiresimet e realizuara.