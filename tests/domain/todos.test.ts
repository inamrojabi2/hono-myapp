import { describe, it, expect, beforeEach, vi } from 'vitest'
import * as Todo from '../../src/domain/todos.js'
import { db } from '../../src/db/client.js'

vi.mock('../../src/db/client', () => ({
  db: {
    select: vi.fn(),
    insert: vi.fn(),
    update: vi.fn(),
    delete: vi.fn()
  }
}))

describe('Todo Domain', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('all', () => {
    it('should fetch all todos', async () => {
      const mockTodos = [
        { id: 1, title: 'Test 1', completed: false },
        { id: 2, title: 'Test 2', completed: true }
      ]

      vi.mocked(db.select).mockReturnValue({
        from: vi.fn().mockResolvedValue(mockTodos)
      } as any)

      const result = await Todo.all()

      expect(result).toEqual(mockTodos)
      expect(db.select).toHaveBeenCalled()
    })
  })

  describe('find', () => {
    it('should find a todo by id', async () => {
      const mockTodo = { id: 1, title: 'Test', completed: false }

      vi.mocked(db.select).mockReturnValue({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            limit: vi.fn().mockResolvedValue([mockTodo])
          })
        })
      } as any)

      const result = await Todo.find(1)

      expect(result).toEqual(mockTodo)
    })

    it('should return undefined if not found', async () => {
      vi.mocked(db.select).mockReturnValue({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            limit: vi.fn().mockResolvedValue([])
          })
        })
      } as any)

      const result = await Todo.find(999)

      expect(result).toBeUndefined()
    })
  })

  describe('create', () => {
    it('should create a new todo', async () => {
      const newTodo = { title: 'New Todo' }
      const createdTodo = { id: 1, ...newTodo, completed: false }

      vi.mocked(db.insert).mockReturnValue({
        values: vi.fn().mockReturnValue({
          returning: vi.fn().mockResolvedValue([createdTodo])
        })
      } as any)

      const result = await Todo.create(newTodo)

      expect(result).toEqual(createdTodo)
      expect(db.insert).toHaveBeenCalled()
    })
  })
})