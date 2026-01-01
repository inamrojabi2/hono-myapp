import { drizzle } from 'drizzle-orm/postgres-js'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import postgres from 'postgres'
import 'dotenv/config'
import path from 'path'

// Ambil env vars
const {
  DB_CONNECTION,
  DB_HOST,
  DB_PORT,
  DB_DATABASE,
  DB_USERNAME,
  DB_PASSWORD,
} = process.env

if (!DB_DATABASE || !DB_USERNAME) {
  throw new Error('Database environment variables are not set')
}

// Build connection string dari env
const connectionString = `${DB_CONNECTION}://${DB_USERNAME}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_DATABASE}`

// Buat postgres client & Drizzle instance
const sql = postgres(connectionString, { max: 1 })
const db = drizzle(sql)

// Path migrations
const migrationsFolder = path.join(process.cwd(), 'src', 'db', 'migrations')

async function main() {
  console.log('🚀 Running migrations...')

  try {
    await migrate(db, { migrationsFolder })
    console.log('✅ Migrations completed!')
  } catch (error) {
    console.error('❌ Migration failed:', error)
    process.exit(1)
  } finally {
    await sql.end()
  }
}

main()
