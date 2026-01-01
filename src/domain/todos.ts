import { db } from '../db/client.js'
import { todos } from '../db/schema/todos.js'
import { eq } from 'drizzle-orm'

export interface Todo {
  id: number
  title: string
  completed: boolean
  createdAt: Date
  updatedAt: Date
}

export interface CreateTodoData {
  title: string
  completed?: boolean
}

export interface UpdateTodoData {
  title?: string
  completed?: boolean
}

/**
 * Get all todos
 */
export const all = async (): Promise<Todo[]> => {
  return db.select().from(todos)
}

/**
 * Find a todo by ID
 */
export const find = async (id: number): Promise<Todo | undefined> => {
  const results = await db
    .select()
    .from(todos)
    .where(eq(todos.id, id))
    .limit(1)
  
  return results[0]
}

/**
 * Create a new todo
 */
export const create = async (data: CreateTodoData): Promise<Todo> => {
  const results = await db
    .insert(todos)
    .values({
      title: data.title,
      completed: data.completed ?? false,
      createdAt: new Date(),
      updatedAt: new Date()
    })
    .returning()
  
  return results[0]
}

/**
 * Update an existing todo
 */
export const update = async (
  id: number, 
  data: UpdateTodoData
): Promise<Todo | undefined> => {
  const results = await db
    .update(todos)
    .set({
      ...data,
      updatedAt: new Date()
    })
    .where(eq(todos.id, id))
    .returning()
  
  return results[0]
}

/**
 * Delete a todo
 */
export const remove = async (id: number): Promise<void> => {
  await db.delete(todos).where(eq(todos.id, id))
}

/**
 * Toggle todo completion status
 */
export const toggle = async (id: number): Promise<Todo | undefined> => {
  const todo = await find(id)
  if (!todo) return undefined
  
  return update(id, { completed: !todo.completed })
}