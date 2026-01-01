import { Hono } from 'hono'
import { Eta } from 'eta'
import { join } from 'path'
import web from './routes/web.js'
import api from './routes/api.js'

const app = new Hono()

const eta = new Eta({
  views: join(process.cwd(), 'src/views'),
  cache: process.env.NODE_ENV === 'production',
})

app.use('*', async (c, next) => {
  c.view = (template: string, data?: Record<string, any>) => {
    const html = eta.render(template, data ?? {}) ?? ''
    return c.html(html)
  }
  await next()
})

// Routes
app.route('/', web)
app.route('/api', api)

// 404
app.notFound((c) => {
  if (c.req.path.startsWith('/api')) {
    return c.json({ error: 'Not Found' }, 404)
  }
  return c.html('<h1>404 - Page Not Found</h1>', 404)
})

// Error
app.onError((err, c) => {
  console.error(err)

  if (c.req.path.startsWith('/api')) {
    return c.json(
      {
        error:
          process.env.NODE_ENV === 'production'
            ? 'Internal Server Error'
            : err.message,
      },
      500
    )
  }

  return c.html(
    `<h1>500 - Server Error</h1>
     <p>${
       process.env.NODE_ENV === 'production'
         ? 'Something went wrong'
         : err.message
     }</p>`,
    500
  )
})

export default app
