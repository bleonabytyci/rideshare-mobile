import { profiliIm } from "@/lib/lejet";
import { shenoNjoftiminLexuar } from "@/lib/njoftimet";

export const dynamic = "force-dynamic";

type Ctx = {
  params: Promise<{ id: string }>;
};

const paCache = { "Cache-Control": "no-store" };

function gabim(status: number, error: string) {
  return Response.json(
    { error },
    { status, headers: paCache }
  );
}

export async function PATCH(_req: Request, { params }: Ctx) {
  const { id } = await params;

  if (!/^[1-9]\d*$/.test(id)) {
    return gabim(400, "ID-ja e njoftimit nuk është e vlefshme.");
  }

  const perdoruesi = await profiliIm();

  if (!perdoruesi) {
    return gabim(401, "Hyr në llogari.");
  }

  const rezultati = await shenoNjoftiminLexuar(
    id,
    perdoruesi.id
  );

  if (rezultati.kind === "mungon") {
    return gabim(404, "Njoftimi nuk ekziston.");
  }

  return Response.json(
    {
      njoftimi: rezultati.njoftimi,
      lexuar: true,
    },
    { headers: paCache }
  );
}