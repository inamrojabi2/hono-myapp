import { describe, it, expect, vi, beforeEach } from 'vitest'
import { TodoHandler } from '../../../src/handlers/api/TodoHandler.js'
import * as Todo from '../../../src/domain/todos.js'

vi.mock('../../../src/domain/todos')

describe('TodoHandler API', () => {
  let mockContext: any

  beforeEach(() => {
    vi.clearAllMocks()
    mockContext = {
      json: vi.fn((data, status) => ({ data, status })),
      req: {
        param: vi.fn(),
        json: vi.fn()
      }
    }
  })

  describe('index', () => {
    it('should return all todos', async () => {
      const mockTodos = [
        { id: 1, title: 'Test 1', completed: false },
        { id: 2, title: 'Test 2', completed: true }
      ]

      vi.mocked(Todo.all).mockResolvedValue(mockTodos as any)

      await TodoHandler.index(mockContext)

      expect(mockContext.json).toHaveBeenCalledWith({
        data: mockTodos,
        meta: { total: 2 }
      })
    })
  })

  describe('show', () => {
    it('should return a single todo', async () => {
      const mockTodo = { id: 1, title: 'Test', completed: false }

      mockContext.req.param.mockReturnValue('1')
      vi.mocked(Todo.find).mockResolvedValue(mockTodo as any)

      await TodoHandler.show(mockContext)

      expect(mockContext.json).toHaveBeenCalledWith({
        data: mockTodo
      })
    })

    it('should return 404 if todo not found', async () => {
      mockContext.req.param.mockReturnValue('999')
      vi.mocked(Todo.find).mockResolvedValue(undefined)

      await TodoHandler.show(mockContext)

      expect(mockContext.json).toHaveBeenCalledWith(
        { error: 'Todo not found' },
        404
      )
    })
  })

  describe('store', () => {
    it('should create a new todo', async () => {
      const newTodo = { title: 'New Todo', completed: false }
      const createdTodo = { id: 1, ...newTodo }

      mockContext.req.json.mockResolvedValue(newTodo)
      vi.mocked(Todo.create).mockResolvedValue(createdTodo as any)

      await TodoHandler.store(mockContext)

      expect(mockContext.json).toHaveBeenCalledWith(
        {
          data: createdTodo,
          message: 'Todo created successfully'
        },
        201
      )
    })
  })
})