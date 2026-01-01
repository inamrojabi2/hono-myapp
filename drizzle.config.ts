import type { Config } from 'drizzle-kit'
import 'dotenv/config'

export default {
  schema: ['./src/db/schema/*.ts'],
  out: './src/db/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: `postgresql://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_DATABASE}`,
  },
} satisfies Config
