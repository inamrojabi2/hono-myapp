import { Context } from 'hono'
import type { ContentfulStatusCode } from 'hono/utils/http-status'

export interface ApiResponse<T = any> {
  data?: T
  message?: string
  error?: string
  meta?: Record<string, any>
}

/**
 * Success response helper
 */
export const success = <T = any>(
  c: Context,
  data: T,
  message?: string,
  meta?: Record<string, any>,
  status: ContentfulStatusCode = 200
) => {
  const response: ApiResponse<T> = { data }
  if (message) response.message = message
  if (meta) response.meta = meta
  
  return c.json(response, { status })
}

/**
 * Error response helper
 */
export const error = (
  c: Context,
  message: string,
  status: ContentfulStatusCode = 400,
  details?: any
) => {
  const response: ApiResponse = { error: message }
  if (details) response.meta = { details }
  
  return c.json(response, { status })
}

/**
 * Validation error response helper
 */
export const validationError = (
  c: Context,
  errors: any[]
) => {
  return c.json({
    error: 'Validation failed',
    meta: { errors }
  }, { status: 422 })
}

/**
 * Not found response helper
 */
export const notFound = (
  c: Context,
  message: string = 'Resource not found'
) => {
  return c.json({ error: message }, { status: 404 })
}

/**
 * Unauthorized response helper
 */
export const unauthorized = (
  c: Context,
  message: string = 'Unauthorized'
) => {
  return c.json({ error: message }, { status: 401 })
}

/**
 * Forbidden response helper
 */
export const forbidden = (
  c: Context,
  message: string = 'Forbidden'
) => {
  return c.json({ error: message }, { status: 403 })
}
