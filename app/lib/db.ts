import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL ;

if (!connectionString) {
    throw new Error(
        "Chybí DATABASE_URL."
    );
}

const globalForDb = globalThis as unknown as {  pgPool?: Pool };

export const pool = 
globalForDb.pgPool ??= new Pool({ connectionString,
    max: 5,
    enableChannelBinding: true,
});

if (process.env.NODE_ENV !== "production") {
    globalForDb.pgPool = pool
    };
