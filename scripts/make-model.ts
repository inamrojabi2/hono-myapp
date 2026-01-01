import { writeFileSync, mkdirSync } from 'fs'
import { join } from 'path'

const args = process.argv.slice(2)
const modelName = args[0]

if (!modelName) {
  console.error('❌ Please provide a model name')
  console.log('Usage: npm run make:model <ModelName> [-r] [-m]')
  process.exit(1)
}

const createResource = args.includes('-r')
const createMigration = args.includes('-m')

const kebabCase = (str: string) => 
  str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()

const pluralize = (str: string) => 
  str.endsWith('s') ? str : `${str}s`

const tableName = kebabCase(pluralize(modelName))
const fileName = kebabCase(modelName)

console.log(`📦 Creating model: ${modelName}`)

// Create schema
const schemaPath = join(process.cwd(), 'src/db/schema', `${fileName}.ts`)
const schemaContent = `import { pgTable, serial, varchar, timestamp } from 'drizzle-orm/pg-core'

export const ${tableName} = pgTable('${tableName}', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull()
})

export type ${modelName} = typeof ${tableName}.$inferSelect
export type New${modelName} = typeof ${tableName}.$inferInsert
`

writeFileSync(schemaPath, schemaContent)
console.log(`✅ Created schema: ${schemaPath}`)

// Create domain logic
const domainPath = join(process.cwd(), 'src/domain', `${fileName}.ts`)
const domainContent = `import { db } from '../db/client.js'
import { ${tableName} } from '../db/schema/${fileName}.js'
import { eq } from 'drizzle-orm'

export const all = async () => {
  return db.select().from(${tableName})
}

export const find = async (id: number) => {
  const results = await db
    .select()
    .from(${tableName})
    .where(eq(${tableName}.id, id))
    .limit(1)
  return results[0]
}

export const create = async (data: any) => {
  const results = await db
    .insert(${tableName})
    .values({
      title: data.title,
      completed: data.completed ?? false,
      createdAt: new Date(),
      updatedAt: new Date()
    })
    .returning()
  return results[0]
}

export const update = async (id: number, data: any) => {
  const results = await db
    .update(${tableName})
    .set({
      ...data,
      updatedAt: new Date()
    })
    .where(eq(${tableName}.id, id))
    .returning()
  return results[0]
}

export const remove = async (id: number) => {
  await db.delete(${tableName}).where(eq(${tableName}.id, id))
}
`

writeFileSync(domainPath, domainContent)
console.log(`✅ Created domain logic: ${domainPath}`)

if (createResource) {
  console.log('🔨 Creating resource handlers...')
  
  // API Handler
  mkdirSync(join(process.cwd(), 'src/handlers/api'), { recursive: true })
  const apiHandlerPath = join(process.cwd(), 'src/handlers/api', `${modelName}Handler.ts`)
  const apiHandlerContent = `import * as ${modelName} from '../../domain/${fileName}.js'
import { Context } from 'hono'

export const ${modelName}Handler = {
  index: async (c: Context) => {
    const items = await ${modelName}.all()
    return c.json({ data: items })
  },

  show: async (c: Context) => {
    const id = Number(c.req.param('id'))
    const item = await ${modelName}.find(id)
    if (!item) return c.json({ error: 'Not found' }, 404)
    return c.json({ data: item })
  },

  store: async (c: Context) => {
    const body = await c.req.json()
    const item = await ${modelName}.create(body)
    return c.json({ data: item }, 201)
  },

  update: async (c: Context) => {
    const id = Number(c.req.param('id'))
    const body = await c.req.json()
    const item = await ${modelName}.update(id, body)
    if (!item) return c.json({ error: 'Not found' }, 404)
    return c.json({ data: item })
  },

  destroy: async (c: Context) => {
    const id = Number(c.req.param('id'))
    await ${modelName}.remove(id)
    return c.json({ message: 'Deleted successfully' })
  }
}
`
  writeFileSync(apiHandlerPath, apiHandlerContent)
  console.log(`✅ Created API handler: ${apiHandlerPath}`)
  
  // Web Handler
  mkdirSync(join(process.cwd(), 'src/handlers/web'), { recursive: true })
  const webHandlerPath = join(process.cwd(), 'src/handlers/web', `${modelName}WebHandler.ts`)
  const webHandlerContent = `import * as ${modelName} from '../../domain/${fileName}.js'
import { Context } from 'hono'

export const ${modelName}WebHandler = {
  index: async (c: Context) => {
    const items = await ${modelName}.all()
    return c.view('${tableName}/index', { items })
  },

  create: async (c: Context) => {
    return c.view('${tableName}/create')
  },

  store: async (c: Context) => {
    const body = await c.req.parseBody()
    await ${modelName}.create(body)
    return c.redirect('/${tableName}')
  },

  edit: async (c: Context) => {
    const id = Number(c.req.param('id'))
    const item = await ${modelName}.find(id)
    if (!item) return c.html('<h1>Not found</h1>', 404)
    return c.view('${tableName}/edit', { item })
  },

  update: async (c: Context) => {
    const id = Number(c.req.param('id'))
    const body = await c.req.parseBody()
    await ${modelName}.update(id, body)
    return c.redirect('/${tableName}')
  },

  destroy: async (c: Context) => {
    const id = Number(c.req.param('id'))
    await ${modelName}.remove(id)
    return c.redirect('/${tableName}')
  }
}
`
  writeFileSync(webHandlerPath, webHandlerContent)
  console.log(`✅ Created Web handler: ${webHandlerPath}`)
}

if (createMigration) {
  console.log('📝 To create migration, run:')
  console.log(`   npx drizzle-kit generate:pg --schema=./src/db/schema/${fileName}.ts`)
}

console.log('🎉 Done!')