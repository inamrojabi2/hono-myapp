import { Hono } from 'hono'
import { resource } from './resource.js'
import { TodoHandler } from '../handlers/api/TodoHandler.js'

const api = new Hono()

// Health check
api.get('/health', (c) => {
  return c.json({
    status: 'ok',
    timestamp: new Date().toISOString()
  })
})

// Resource routes
api.route('/todos', resource(TodoHandler))

export default api