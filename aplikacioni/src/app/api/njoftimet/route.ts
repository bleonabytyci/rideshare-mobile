import { profiliIm } from "@/lib/lejet";
import {
  lexoNjoftimet,
  numeroNjoftimetPalexuara,
} from "@/lib/njoftimet";

export const dynamic = "force-dynamic";

const paCache = { "Cache-Control": "no-store" };

function gabim(status: number, error: string) {
  return Response.json(
    { error },
    { status, headers: paCache }
  );
}

export async function GET() {
  const perdoruesi = await profiliIm();

  if (!perdoruesi) {
    return gabim(401, "Hyr në llogari.");
  }

  const [rezultati, palexuara] = await Promise.all([
    lexoNjoftimet(perdoruesi.id),
    numeroNjoftimetPalexuara(perdoruesi.id),
  ]);

  return Response.json(
    {
      njoftimet: rezultati.njoftimet,
      palexuara,
    },
    { headers: paCache }
  );
}