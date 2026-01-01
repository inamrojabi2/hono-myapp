import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import 'dotenv/config'

const {
  DB_CONNECTION,
  DB_HOST,
  DB_PORT,
  DB_DATABASE,
  DB_USERNAME,
  DB_PASSWORD,
  NODE_ENV = 'development',
} = process.env

if (!DB_DATABASE || !DB_USERNAME) {
  throw new Error('Database environment variables are not set')
}

// Build connection string langsung dari env
const connectionString = `${DB_CONNECTION}://${DB_USERNAME}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_DATABASE}`

// Buat client postgres
const client = postgres(connectionString, {
  max: NODE_ENV === 'production' ? 10 : 1,
  idle_timeout: 20,
  connect_timeout: 10,
})

// Buat instance Drizzle
export const db = drizzle(client)
