import { getAds, getById, createAd } from "../../lib/ad-queries";

export async function GET() {
    try {
        const ads = await getAds();
        return Response.json(ads);
     } catch (error) {
        console.error("Couldn'n get ads:", error);
        return Response.json({ error: "Could not load ads" }
    , {status: 500});
}    
}
export async function POST(request: Request) {
  // 1) Přečíst tělo. Když to není platný JSON, request.json() vyhodí chybu.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Body must be valid JSON." }, { status: 400 });
  }

  try {
    // 2) createAd si data sama zvaliduje (zod) a uloží přes parametry $1–$4
    const result = await createAd(body);

    if (!result.ok) {
      // 400 = chyba na straně toho, kdo posílá (špatná data z formuláře)
      return Response.json({ errors: result.errors }, { status: 400 });
    }

    // 201 = „Created“ – vrátíme id nového řádku, ať na něj formulář přesměruje
    return Response.json({ id: result.id }, { status: 201 });
  } catch (error) {
    // 500 = chyba na naší straně (např. databáze neodpovídá)
    console.error("POST /api/ads failed:", error);
    return Response.json({ error: "Could not save the ad." }, { status: 500 });
  }
}