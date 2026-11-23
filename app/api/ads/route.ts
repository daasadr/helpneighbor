import { getAds, getById, createAd } from "../../lib/ad-queries";
import { auth } from "../../../auth";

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
   const session = await auth.api.getSession({ headers: request.headers});
   const userId = session?.user.id;
   if (!userId) {
    return Response.json({ error: "Please sign in to post an ad" }, { status: 401 });
   }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Body must be valid JSON." }, { status: 400 });
  }

  try {
    // 2) createAd si data sama zvaliduje (zod) a uloží přes parametry $1–$4
    const result = await createAd(body, userId);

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