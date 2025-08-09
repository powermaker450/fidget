import { SQLiteDatabase } from "expo-sqlite";

export default async function setupDb(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = 'wal';
    CREATE TABLE IF NOT EXISTS data (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT
    );

    INSERT OR IGNORE INTO data VALUES ('stars', '0');
  `);
}
