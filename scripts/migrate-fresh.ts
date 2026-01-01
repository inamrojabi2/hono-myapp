import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { sql as sqlTag } from 'drizzle-orm'
import 'dotenv/config'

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

const sql = postgres(connectionString, { max: 1 })
const db = drizzle(sql)

async function main() {
  console.log('🗑️  Dropping all tables...')
  
  try {
    await db.execute(sqlTag`DROP SCHEMA public CASCADE`)
    await db.execute(sqlTag`CREATE SCHEMA public`)
    console.log('✅ Database reset!')
    
    console.log('🚀 Running migrations...')
    const { migrate } = await import('drizzle-orm/postgres-js/migrator')
    await migrate(db, { migrationsFolder: './src/db/migrations' })
    console.log('✅ Migrations completed!')
    
    // Run seeds if --seed flag is present
    if (process.argv.includes('--seed')) {
      console.log('🌱 Running seeds...')
      await import('./seed.js')
    }
  } catch (error) {
    console.error('❌ Failed:', error)
    process.exit(1)
  }
  
  await sql.end()
}

main()