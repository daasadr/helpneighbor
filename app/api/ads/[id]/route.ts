// /api/ads/[id] = "door" to one concrete ad, e.g. /api/ads/123
//PUT = update ad

import { auth } from "../../../../auth";
import { updateAd } from "../../../lib/ad-queries";

export async function PUT(
    request: Request,
    ctx: RouteContext<"/api/ads/[id]">,
) {
    const session = await auth.api.getSession({ headers: request.headers });
    const userId = session?.user.id;
    if (!userId) {
        return Response.json({ error: "Please sign in to edit an ad" }, { status: 401 });
    }

    const { id } = await ctx.params;

    let body: unknown;
    try { body = await request.json();
    } catch {
        return Response.json({error: "Body must be valid JSON."}, { status: 400 });
    }

    try {
        const result = await updateAd(id, body, userId);
        if (!result.ok) {
            if (result.reason === "not-found") {
                return Response.json({ error: "Ad not found" }, { status: 404 });
            }
            return Response.json({ errors: result.errors }, { status: 400 });
        }
        return Response.json({ ok: true, id: result.id });
    } catch (error) {
        console.error("PUT /api/ads/[id] failed:", error);
        return Response.json({ error: "Could not save the changes." }, { status: 500 });
    }
    }
    
