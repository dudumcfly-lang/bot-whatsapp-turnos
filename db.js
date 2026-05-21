import fs from 'fs';
import path from 'path';
import Database from 'better-sqlite3';

const dbFile = process.env.DB_FILE || './data/bot.sqlite';
const fullPath = path.resolve(process.cwd(), dbFile);
fs.mkdirSync(path.dirname(fullPath), { recursive: true });
const db = new Database(fullPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS people (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT UNIQUE NOT NULL
  );

  CREATE TABLE IF NOT EXISTS tasks (
    id TEXT PRIMARY KEY,
    person_id TEXT NOT NULL,
    type TEXT NOT NULL,
    date TEXT NOT NULL,
    status TEXT NOT NULL,
    note TEXT,
    FOREIGN KEY(person_id) REFERENCES people(id)
  );
`);

export default db;
