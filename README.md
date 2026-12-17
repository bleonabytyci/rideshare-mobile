# RideShare Mobile

Aplikacion web per ndarjen dhe organizimin e udhetimeve.

## Teknologjite

- Next.js
- React
- TypeScript
- Neon PostgreSQL
- NextAuth.js

## Kerkesat

- Node.js 22 ose version kompatibil
- npm
- Llogari dhe databaze Neon PostgreSQL

## Instalimi

Hap terminalin ne folderin `aplikacioni` dhe ekzekuto:

```bash
npm install
```

## Konfigurimi

Krijo skedarin `.env.local` brenda folderit `aplikacioni` dhe vendos variablat e nevojshme te mjedisit:

- `DATABASE_URL`
- Variablat e autentikimit NextAuth

Mos publiko vlerat private ne GitHub.

## Nisja e aplikacionit

```bash
npm run dev
```

Hape aplikacionin ne:

`http://localhost:3000`

## Testimi

Ekzekuto testet:

```bash
npm test
```

Nderto versionin production:

```bash
npm run build
```

## Struktura kryesore

- `aplikacioni/src/app` – faqet dhe API routes
- `aplikacioni/src/lib` – logjika dhe sherbimet
- `aplikacioni/tests` – testet automatike

## Databaza

Aplikacioni perdor Neon PostgreSQL. Konfigurimi behet permes variablave te mjedisit dhe nuk duhet te perfshihen kredencialet ne repository.
