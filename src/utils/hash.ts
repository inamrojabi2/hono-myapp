import { createHash, randomBytes } from 'crypto'

/**
 * Hash a string using SHA256
 */
export const hash = (str: string): string => {
  return createHash('sha256').update(str).digest('hex')
}

/**
 * Generate random string
 */
export const randomString = (length: number = 32): string => {
  return randomBytes(length).toString('hex')
}

/**
 * Generate UUID v4
 */
export const uuid = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}