import { describe, it, expect } from 'vitest'
import { StoreTodoSchema, UpdateTodoSchema } from '../../src/validators/todo.js'

describe('Todo Validators', () => {
  describe('StoreTodoSchema', () => {
    it('should validate correct todo data', () => {
      const validData = {
        title: 'Valid Todo',
        completed: false
      }

      const result = StoreTodoSchema.parse(validData)

      expect(result).toEqual(validData)
    })

    it('should reject title shorter than 3 characters', () => {
      const invalidData = {
        title: 'ab',
        completed: false
      }

      expect(() => StoreTodoSchema.parse(invalidData)).toThrow()
    })

    it('should reject title longer than 255 characters', () => {
      const invalidData = {
        title: 'a'.repeat(256),
        completed: false
      }

      expect(() => StoreTodoSchema.parse(invalidData)).toThrow()
    })

    it('should default completed to false', () => {
      const data = {
        title: 'Valid Todo'
      }

      const result = StoreTodoSchema.parse(data)

      expect(result.completed).toBe(false)
    })

    it('should trim whitespace from title', () => {
      const data = {
        title: '  Valid Todo  ',
        completed: false
      }

      const result = StoreTodoSchema.parse(data)

      expect(result.title).toBe('Valid Todo')
    })
  })

  describe('UpdateTodoSchema', () => {
    it('should allow partial updates', () => {
      const data = {
        title: 'Updated Title'
      }

      const result = UpdateTodoSchema.parse(data)

      expect(result.title).toBe('Updated Title')
      expect(result.completed).toBeUndefined()
    })

    it('should allow updating only completed status', () => {
      const data = {
        completed: true
      }

      const result = UpdateTodoSchema.parse(data)

      expect(result.completed).toBe(true)
      expect(result.title).toBeUndefined()
    })
  })
})