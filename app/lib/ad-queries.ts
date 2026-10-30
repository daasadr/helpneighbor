import "server-only";

import { pool } from "./db";
import { adIdSchema, adInputSchema } from "./validation";
import type {Ad} from "../types/ad";
import { z } from "zod";

export type AdRecord = Ad & { createdAt: Date };


export async function getAds(): Promise<AdRecord[]> {
    const result = await pool.query<AdRecord>(
        "SELECT id, title, description, area, category, created_at AS \"createdAt\" FROM ads ORDER BY created_at DESC, id DESC LIMIT 100"
    );
    return result.rows;
}


export async function getById(id: string): Promise<AdRecord | null> {
    if(!adIdSchema.safeParse(id).success) {
        return null;
    }

    const result = await pool.query<AdRecord>(
        "SELECT id, title, description, area, category, created_at AS \"createdAt\" FROM ads WHERE id = $1",
        [id]
    );
    return result.rows[0] ?? null;
}   

export type CreateAdResult =
  | { ok: true; id: string }
  | { ok: false; errors: Record<string, string[] | undefined> };

export async function createAd(input: unknown): Promise<CreateAdResult> {
  
  const parsed = adInputSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, errors: z.flattenError(parsed.error).fieldErrors };
  }

  
  const { title, description, area, category } = parsed.data;


  const result = await pool.query<{ id: string }>(
    `INSERT INTO ads (title, description, area, category)
     VALUES ($1, $2, $3, $4)
     RETURNING id`,
    [title, description, area, category],
  );
  return { ok: true, id: result.rows[0].id };
}