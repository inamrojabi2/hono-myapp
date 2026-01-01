import * as Todo from '../../domain/todos.js'
import { StoreTodoSchema, UpdateTodoSchema } from '../../validators/todo.js'
import { Context } from 'hono'

export const TodoHandler = {
  /**
   * GET /api/todos
   * List all todos
   */
  index: async (c: Context) => {
    try {
      const todos = await Todo.all()
      return c.json({
        data: todos,
        meta: {
          total: todos.length
        }
      })
    } catch (error) {
      return c.json({ error: 'Failed to fetch todos' }, 500)
    }
  },

  /**
   * GET /api/todos/:id
   * Get a single todo
   */
  show: async (c: Context) => {
    try {
      const id = Number(c.req.param('id'))
      const todo = await Todo.find(id)
      
      if (!todo) {
        return c.json({ error: 'Todo not found' }, 404)
      }
      
      return c.json({ data: todo })
    } catch (error) {
      return c.json({ error: 'Failed to fetch todo' }, 500)
    }
  },

  /**
   * POST /api/todos
   * Create a new todo
   */
  store: async (c: Context) => {
    try {
      const body = await c.req.json()
      const validated = StoreTodoSchema.parse(body)
      
      const todo = await Todo.create(validated)
      
      return c.json({ 
        data: todo,
        message: 'Todo created successfully' 
      }, 201)
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return c.json({ 
          error: 'Validation failed',
          details: error.errors 
        }, 422)
      }
      return c.json({ error: 'Failed to create todo' }, 500)
    }
  },

  /**
   * PUT /api/todos/:id
   * Update an existing todo
   */
  update: async (c: Context) => {
    try {
      const id = Number(c.req.param('id'))
      const body = await c.req.json()
      const validated = UpdateTodoSchema.parse(body)
      
      const todo = await Todo.update(id, validated)
      
      if (!todo) {
        return c.json({ error: 'Todo not found' }, 404)
      }
      
      return c.json({ 
        data: todo,
        message: 'Todo updated successfully' 
      })
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return c.json({ 
          error: 'Validation failed',
          details: error.errors 
        }, 422)
      }
      return c.json({ error: 'Failed to update todo' }, 500)
    }
  },

  /**
   * DELETE /api/todos/:id
   * Delete a todo
   */
  destroy: async (c: Context) => {
    try {
      const id = Number(c.req.param('id'))
      
      // Check if exists
      const todo = await Todo.find(id)
      if (!todo) {
        return c.json({ error: 'Todo not found' }, 404)
      }
      
      await Todo.remove(id)
      
      return c.json({ 
        message: 'Todo deleted successfully' 
      })
    } catch (error) {
      return c.json({ error: 'Failed to delete todo' }, 500)
    }
  }
}