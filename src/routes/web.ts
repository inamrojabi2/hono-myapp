import { Hono } from 'hono'
import { resource } from './resource.js'
import { TodoWebHandler } from '../handlers/web/TodoWebHandler.js'

const web = new Hono()

// Home page
web.get('/', (c) => {
  return c.view('home', {
    title: 'Hono DX Starter',
    message: 'Welcome to Laravel-grade DX with Hono performance!'
  })
})



// Resource routes
web.route('/todos', resource(TodoWebHandler))

export default web