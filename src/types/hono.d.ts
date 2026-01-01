import 'hono'

declare module 'hono' {
  interface Context {
    view(template: string, data?: Record<string, any>): Response
  }
}
