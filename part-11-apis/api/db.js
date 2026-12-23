// Opens the Course Register database from Part 10.
// The first time it runs, it builds register.db from schema.sql and seed.sql.
import Database from "better-sqlite3";
import { existsSync, readFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const DB_FILE = fileURLToPath(new URL("./register.db", import.meta.url));
const sqlFile = (name) => readFileSync(new URL(`../../part-10-databases/${name}`, import.meta.url), "utf8");

export function openDatabase({ fresh = false } = {}) {
  if (fresh) rmSync(DB_FILE, { force: true });
  const isNew = !existsSync(DB_FILE);

  const db = new Database(DB_FILE);
  db.pragma("foreign_keys = ON"); // SQLite only checks foreign keys when this is on

  if (isNew) {
    db.exec(sqlFile("schema.sql"));
    db.exec(sqlFile("seed.sql"));
    console.log("Built register.db from Part 10's schema.sql and seed.sql");
  }
  return db;
}
