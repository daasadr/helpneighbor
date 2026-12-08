import "server-only";

import { pool } from "./db";
import { adIdSchema, adInputSchema } from "./validation";
import type {Ad} from "../types/ad";
import { z } from "zod";

export type AdRecord = Ad & { createdAt: Date };
export type AdDetail = AdRecord & { 
  authorName: string | null;
  userId: string;
};


export async function getAds(): Promise<AdRecord[]> {
    const result = await pool.query<AdRecord>(
        "SELECT id, title, description, area, category, created_at AS \"createdAt\" FROM ads ORDER BY created_at DESC, id DESC LIMIT 100"
    );
    return result.rows;
}

export async function getAdById(id: string): Promise<AdDetail | null> {
  if (!adIdSchema.safeParse(id).success) {
    return null;
  }

   //a, u = short nicknames for tables ads and users
    const result = await pool.query<AdDetail>(
        `SELECT a.id, a.title, a.description, a.area, a.category, a.created_at AS "createdAt",
        a.user_id AS "userId",
        u.name AS "authorName"
        FROM ads a
        LEFT JOIN users u ON u.id = a.user_id
        WHERE a.id = $1`,
        [id]
    );
    return result.rows[0] ?? null;
}
 

export type CreateAdResult =
  | { ok: true; id: string }
  | { ok: false; errors: Record<string, string[] | undefined> };

export async function createAd(input: unknown, userId: string): Promise<CreateAdResult> {
  
  const parsed = adInputSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, errors: z.flattenError(parsed.error).fieldErrors };
  }

  
  const { title, description, area, category } = parsed.data;


  const result = await pool.query<{ id: string }>(
    `INSERT INTO ads (title, description, area, category, user_id)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id`,
    [title, description, area, category, userId],
  );
  return { ok: true, id: result.rows[0].id };
}

export type UpdateAdResult = 
 | { ok: true; id: string }
 | { ok: false; reason: "invalid"; errors: Record<string, string[] | undefined> }
 | { ok: false; reason: "not-found" };

 export async function updateAd(
  id: string,
  input: unknown,
  userId: string
): Promise<UpdateAdResult> {
  if (!adIdSchema.safeParse(id).success) {
    return { ok: false, reason: "not-found" };
  }

  const parsed = adInputSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, reason: "invalid", errors: z.flattenError(parsed.error).fieldErrors };
  }
  const { title, description, area, category } = parsed.data;

  const result = await pool.query<{ id: string }>(
    `UPDATE ads
     SET title = $1, description = $2, area = $3, category = $4
     WHERE id = $5 AND user_id = $6
     RETURNING id`,
    [title, description, area, category, id, userId]
  );

  if (result.rows.length === 0) {
    return { ok: false, reason: "not-found" };
  }

  return { ok: true, id: result.rows[0].id };
}
  
  