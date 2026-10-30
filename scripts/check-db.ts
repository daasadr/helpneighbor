import {pool} from '../app/lib/db';

async function main() {
    const result = await pool.query(
        "SELECT id, title, area, category, created_at FROM ads ORDER BY id",
    );
    console.log(`Spojení funguje. Počet řádků v tabulce ads: ${result.rowCount}`);
    console.log(result.rows);
}

main().catch((error) => {
    console.error("Dotaz selhal:", error.message);
    process.exit(1);
}).finally(() => {
    pool.end();
});