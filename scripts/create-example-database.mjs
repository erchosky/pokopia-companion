/**
 * Writes a tiny, invented SQLite snapshot so the apps can be compiled without the private canonical
 * database (continuous integration, a fresh clone). It holds no game data: do not deploy it.
 *
 *   node scripts/create-example-database.mjs ./data/canonical/example.sqlite
 *   POKOPIA_DATABASE_PATH="$PWD/data/canonical/example.sqlite" npm run build
 */
import { DatabaseSync } from 'node:sqlite';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const target = resolve(process.argv[2] ?? 'data/canonical/example.sqlite');
if (existsSync(target)) {
  console.error(`${target} already exists; it will not be overwritten.`);
  process.exit(1);
}
mkdirSync(dirname(target), { recursive: true });

const database = new DatabaseSync(target);
database.exec(`
  CREATE TABLE pages(url TEXT, title TEXT, category TEXT);
  CREATE TABLE table_rows(source_url TEXT, title TEXT, category TEXT, table_index INTEGER, row_index INTEGER, cells_json TEXT);
  CREATE TABLE facts(source_url TEXT, title TEXT, category TEXT, key TEXT, value TEXT, table_index INTEGER, row_index INTEGER);
  CREATE TABLE chunks(id TEXT, source_url TEXT, title TEXT, category TEXT, section TEXT, chunk_index INTEGER, text TEXT);
  CREATE VIRTUAL TABLE chunks_fts USING fts5(id UNINDEXED, title, category, section, text);
  INSERT INTO pages VALUES ('https://example.test/pokedex/example.shtml', 'Example - Poké Dex - Pokémon Pokopia', 'pokedex');
  INSERT INTO table_rows VALUES ('https://example.test/pokedex/example.shtml', '', 'pokedex', 1, 1, '["#001 Example"]');
  INSERT INTO table_rows VALUES ('https://example.test/pokedex/example.shtml', '', 'pokedex', 2, 1, '["Specialty","Ideal Habitat","Favorites","Go Underwater?"]');
  INSERT INTO table_rows VALUES ('https://example.test/pokedex/example.shtml', '', 'pokedex', 2, 2, '["Watering","Flowers","Soft stuff","No"]');
`);
database.close();
console.log(`Example database written to ${target}`);
