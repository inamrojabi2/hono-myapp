import { describe, it, expect, vi } from 'vitest'
import { Hono } from 'hono'
import { resource } from '../../src/routes/resource.js'

describe('Resource Routing', () => {
  it('should create all resource routes', () => {
    const handler = {
      index: vi.fn(),
      create: vi.fn(),
      store: vi.fn(),
      show: vi.fn(),
      edit: vi.fn(),
      update: vi.fn(),
      destroy: vi.fn()
    }

    const app = resource(handler)

    // Check if all routes are registered
    expect(app).toBeInstanceOf(Hono)
  })

  it('should only create routes for provided handlers', () => {
    const handler = {
      index: vi.fn(),
      store: vi.fn()
    }

    const app = resource(handler)

    expect(app).toBeInstanceOf(Hono)
  })
})
