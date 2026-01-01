import { Hono } from 'hono'

export interface ResourceHandler {
  index?: (c: any) => any
  create?: (c: any) => any
  store?: (c: any) => any
  show?: (c: any) => any
  edit?: (c: any) => any
  update?: (c: any) => any
  destroy?: (c: any) => any
}

export const resource = (handler: ResourceHandler) => {
  const r = new Hono()

  if (handler.index) r.get('/', handler.index)
  if (handler.create) r.get('/create', handler.create)
  if (handler.store) r.post('/', handler.store)
  if (handler.show) r.get('/:id', handler.show)
  if (handler.edit) r.get('/:id/edit', handler.edit)
  if (handler.update) r.put('/:id', handler.update)
  if (handler.destroy) r.delete('/:id', handler.destroy)

  // Support HTML forms that submit POST with a hidden `_method` field
  if (handler.update || handler.destroy) {
    r.post('/:id', async (c) => {
      const body = await c.req.parseBody()
      const method = String(body?._method ?? '').toUpperCase()

      if (method === 'PUT' && handler.update) return handler.update(c)
      if (method === 'DELETE' && handler.destroy) return handler.destroy(c)

      return c.html('<h1>Method Not Allowed</h1>', 405)
    })
  }

  return r
}