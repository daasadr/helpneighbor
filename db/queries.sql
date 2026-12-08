-- =========================================================
-- Užitečné dotazy pro Neon SQL Editor – ke kontrole a úklidu.
-- Spouštěj vždycky jen ten jeden, který zrovna potřebuješ
-- (označ ho myší, nebo ho vlož do editoru samotný).
-- =========================================================

-- Všechny inzeráty, nejnovější nahoře
SELECT id, title, area, category, created_at
FROM ads
ORDER BY created_at DESC, id DESC;

-- Kolik jich je
SELECT count(*) FROM ads;

-- Jeden inzerát podle id
SELECT * FROM ads WHERE id = 1;

-- Poslední uložený řádek – kontrola po odeslání formuláře
SELECT * FROM ads
ORDER BY created_at DESC, id DESC
LIMIT 1;

-- Jaké sloupce a typy tabulka opravdu má (porovnej s náčrtem na papíře)
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'ads'
ORDER BY ordinal_position;

-- Smazat jeden testovací řádek (nejdřív si SELECTem ověř id!)
DELETE FROM ads WHERE id = 1;

-- ⚠ Úplný reset: smaže tabulku i se všemi daty. Pak znovu schema.sql.
-- DROP TABLE ads;


-- =========================================================
-- Přihlašování a autoři (po migracích 002 a 003, Better Auth)
-- Sloupce Better Auth mají velká písmena ("userId", "expiresAt"),
-- proto se v SQL píšou v uvozovkách.
-- =========================================================

-- Kdo se už přihlásil (id potřebuješ pro backfill – je to text)
SELECT id, name, email FROM users ORDER BY "createdAt";

-- Backfill: přiřaď starému testovacímu inzerátu autora
-- (id uživatele zkopíruj z dotazu výš, je v jednoduchých uvozovkách)
UPDATE ads SET user_id = 'SEM-VLOZ-ID-UZIVATELE' WHERE id = 1 RETURNING id, title, user_id;

-- Komu patří který inzerát (LEFT JOIN = i inzeráty bez autora)
SELECT a.id, a.title, u.name AS owner
FROM ads a
LEFT JOIN users u ON u.id = a.user_id
ORDER BY a.id DESC;

-- Aktivní přihlášení (každý řádek = jedno přihlášené zařízení)
SELECT s."userId", u.name, s."expiresAt"
FROM sessions s
JOIN users u ON u.id = s."userId";


-- =========================================================
-- Týden validace a úprav
-- =========================================================

-- Úkol „Re-verify the whole chain“: inzerát vložený přímo v databázi.
-- Pak jen obnov živý web – bez změny kódu a bez deploye.
INSERT INTO ads (title, description, area, category)
VALUES (
  'Added by hand in Neon',
  'This ad went straight into the database. No code change, no deploy.',
  'Neon',
  'other'
)
RETURNING id, title, created_at;

-- Test prázdného formuláře: spusť PŘED a PO odeslání – číslo se nesmí změnit
SELECT count(*) FROM ads;

-- Úprava inzerátu: co je teď uložené a komu inzerát patří
-- (id změň na svůj inzerát)
SELECT a.id, a.title, a.area, a.category, a.user_id, u.name AS owner
FROM ads a
LEFT JOIN users u ON u.id = a.user_id
WHERE a.id = 1;

-- Inzeráty bez autora (user_id je NULL) – na těch otestuješ,
-- že cizí inzerát upravit nejde
SELECT id, title FROM ads WHERE user_id IS NULL;

-- Úklid po testech (nejdřív si SELECTem ověř id!)
DELETE FROM ads WHERE id = 1;
