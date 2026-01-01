import { db } from '../src/db/client.js'
import { todos } from '../src/db/schema/todos.js'

async function main() {
  console.log('🌱 Seeding database...')
  
  try {
    await db.insert(todos).values([
      {
        title: 'Learn Hono framework',
        completed: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Build amazing apps',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Deploy to production',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ])
    
    console.log('✅ Seeding completed!')
  } catch (error) {
    console.error('❌ Seeding failed:', error)
    process.exit(1)
  }
  
  process.exit(0)
}

main()