import { z } from 'zod'

/**
 * Schema for creating a new todo
 */
export const StoreTodoSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(255, 'Title must not exceed 255 characters')
    .trim(),
  
  completed: z
    .boolean()
    .default(false)
})

/**
 * Schema for updating a todo
 */
export const UpdateTodoSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(255, 'Title must not exceed 255 characters')
    .trim()
    .optional(),
  
  completed: z
    .boolean()
    .optional()
})

// Type exports
export type StoreTodoInput = z.infer<typeof StoreTodoSchema>
export type UpdateTodoInput = z.infer<typeof UpdateTodoSchema>