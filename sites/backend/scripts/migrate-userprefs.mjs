/*
 * Migrates the FreeSewing backend SQLite database.
 * Adds missing columns to the User table for new preferences.
 *
 * Usage: node scripts/migrate.mjs
 */
import { DatabaseSync } from 'node:sqlite'
import dotenv from 'dotenv'

dotenv.config()

const dbPath = process.env.BACKEND_DB_PATH || './db.sqlite'
console.log(`Migrating database at: ${dbPath}`)

const db = new DatabaseSync(dbPath)

// Helper to check if a column exists
function columnExists(table, column) {
  const info = db.prepare(`PRAGMA table_info("${table}")`).all()
  return info.some((col) => col.name === column)
}

const migrations = [
  { column: 'sa', type: 'REAL', default: '0' },
  { column: 'sidebar', type: 'BOOLEAN', default: '1' },
  { column: 'expand', type: 'BOOLEAN', default: '1' },
  { column: 'paperless', type: 'BOOLEAN', default: '0' },
]

let changes = 0
for (const { column, type, default: def } of migrations) {
  if (!columnExists('User', column)) {
    console.log(`Adding column "${column}" to table "User"...`)
    db.exec(`ALTER TABLE "User" ADD COLUMN "${column}" ${type} NOT NULL DEFAULT ${def}`)
    changes++
  } else {
    console.log(`Column "${column}" already exists in table "User".`)
  }
}

if (changes > 0) {
  console.log(`Migration completed successfully. ${changes} columns added.`)
} else {
  console.log('No migration needed. All columns already exist.')
}
