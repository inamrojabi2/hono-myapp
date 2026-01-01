import * as Todo from '../../domain/todos.js'
import { StoreTodoSchema, UpdateTodoSchema } from '../../validators/todo.js'
import { Context } from 'hono'

export const TodoWebHandler = {
  /**
   * GET /todos
   * Display all todos
   */
  index: async (c: Context) => {
    try {
      const todos = await Todo.all()
      return c.view('todos/index', { 
        todos,
        title: 'All Todos'
      })
    } catch (error) {
      return c.html('<h1>Error loading todos</h1>', { status: 500 })
    }
  },

  /**
   * GET /todos/create
   * Show create form
   */
  create: async (c: Context) => {
    return c.view('todos/create', {
      title: 'Create Todo'
    })
  },

  /**
   * POST /todos
   * Store new todo
   */
  store: async (c: Context) => {
    let body: any
    try {
      body = await c.req.parseBody()

      // Convert 'on' checkbox value to boolean
      const data = {
        title: String(body.title),
        completed: body.completed === 'on'
      }

      const validated = StoreTodoSchema.parse(data)
      await Todo.create(validated)

      return c.redirect('/todos')
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return c.view('todos/create', {
          title: 'Create Todo',
          errors: error.errors,
          old: { title: String(body?.title ?? '') }
        })
      }
      return c.html('<h1>Error creating todo</h1>', 500)
    }
  },

  /**
   * GET /todos/:id
   * Show single todo
   */
  show: async (c: Context) => {
    try {
      const id = Number(c.req.param('id'))
      const todo = await Todo.find(id)
      
      if (!todo) {
        return c.html('<h1>Todo not found</h1>', 404)
      }
      
      return c.view('todos/show', { 
        todo,
        title: todo.title
      })
    } catch (error) {
      return c.html('<h1>Error loading todo</h1>', 500)
    }
  },

  /**
   * GET /todos/:id/edit
   * Show edit form
   */
  edit: async (c: Context) => {
    try {
      const id = Number(c.req.param('id'))
      const todo = await Todo.find(id)
      
      if (!todo) {
        return c.html('<h1>Todo not found</h1>', 404)
      }
      
      return c.view('todos/edit', { 
        todo,
        title: `Edit: ${todo.title}`
      })
    } catch (error) {
      return c.html('<h1>Error loading todo</h1>', 500)
    }
  },

  /**
   * PUT /todos/:id
   * Update todo
   */
  update: async (c: Context) => {
    let id = Number(c.req.param('id'))
    let body: any
    try {
      body = await c.req.parseBody()
      
      const data = {
        title: String(body.title),
        completed: body.completed === 'on'
      }
      
      const validated = UpdateTodoSchema.parse(data)
      const todo = await Todo.update(id, validated)
      
      if (!todo) {
        return c.html('<h1>Todo not found</h1>', 404)
      }
      
      return c.redirect('/todos')
    } catch (error: any) {
      if (error.name === 'ZodError') {
        const todo = await Todo.find(id)
        return c.view('todos/edit', {
          todo,
          title: 'Edit Todo',
          errors: error.errors
        })
      }
      return c.html('<h1>Error updating todo</h1>', 500)
    }
  },

  /**
   * DELETE /todos/:id
   * Delete todo
   */
  destroy: async (c: Context) => {
    try {
      const id = Number(c.req.param('id'))
      
      const todo = await Todo.find(id)
      if (!todo) {
        return c.html('<h1>Todo not found</h1>', 404)
      }
      
      await Todo.remove(id)
      return c.redirect('/todos')
    } catch (error) {
      return c.html('<h1>Error deleting todo</h1>', 500)
    }
  }
}