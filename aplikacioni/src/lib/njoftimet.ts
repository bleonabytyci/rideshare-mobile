
import "server-only";
import { getSql } from "./db";

export type Njoftim = {
  id: string;
  kerkesaId: string;
  udhetimId: string;
  lloji: "kerkesa_pranuar";
  krijuarMe: string;
  lexuarMe: string | null;
};

type NjoftimRresht = {
  id: string | number;
  kerkesaId: string | number;
  udhetimId: string | number;
  lloji: "kerkesa_pranuar";
  krijuarMe: Date | string;
  lexuarMe: Date | string | null;
};

function ktheNjoftimin(rreshti: NjoftimRresht): Njoftim {
  return {
    id: String(rreshti.id),
    kerkesaId: String(rreshti.kerkesaId),
    udhetimId: String(rreshti.udhetimId),
    lloji: rreshti.lloji,
    krijuarMe: new Date(rreshti.krijuarMe).toISOString(),
    lexuarMe: rreshti.lexuarMe
      ? new Date(rreshti.lexuarMe).toISOString()
      : null,
  };
}

export async function lexoNjoftimet(perdoruesiId: string) {
  const sql = getSql();

  const rows = await sql`
    SELECT
      n.id,
      n.kerkesa_id AS "kerkesaId",
      k.udhetim_id AS "udhetimId",
      n.lloji,
      n.krijuar_me AS "krijuarMe",
      n.lexuar_me AS "lexuarMe"
    FROM njoftimet n
    JOIN kerkesat_udhetimit k ON k.id = n.kerkesa_id
    WHERE n.marresi_id = ${perdoruesiId}
    ORDER BY n.krijuar_me DESC, n.id DESC
  `;

  return {
    njoftimet: (rows as NjoftimRresht[]).map(ktheNjoftimin),
  };
}

export async function numeroNjoftimetPalexuara(perdoruesiId: string) {
  const sql = getSql();

  const rows = await sql`
    SELECT COUNT(*)::int AS numer
    FROM njoftimet
    WHERE marresi_id = ${perdoruesiId}
      AND lexuar_me IS NULL
  `;

  return Number(rows[0]?.numer ?? 0);
}

export async function shenoNjoftiminLexuar(
  njoftimId: string,
  perdoruesiId: string
) {
  const sql = getSql();

  await sql`
    UPDATE njoftimet
    SET lexuar_me = COALESCE(lexuar_me, NOW())
    WHERE id = ${njoftimId}
      AND marresi_id = ${perdoruesiId}
  `;

  const rows = await sql`
    SELECT
      n.id,
      n.kerkesa_id AS "kerkesaId",
      k.udhetim_id AS "udhetimId",
      n.lloji,
      n.krijuar_me AS "krijuarMe",
      n.lexuar_me AS "lexuarMe"
    FROM njoftimet n
    JOIN kerkesat_udhetimit k ON k.id = n.kerkesa_id
    WHERE n.id = ${njoftimId}
      AND n.marresi_id = ${perdoruesiId}
  `;

  const njoftimi = (rows as NjoftimRresht[])[0];

  if (!njoftimi) {
    return { kind: "mungon" as const };
  }

  return {
    kind: "lexuar" as const,
    njoftimi: ktheNjoftimin(njoftimi),
  };
}
