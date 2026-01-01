# hono-dx-starter

Laravel-grade Developer Experience for Hono, without Laravel’s runtime system.

---

## Overview

**hono-dx-starter** is a production-ready starter project for **Hono** that focuses on **developer experience (DX)** while preserving **Hono’s native, standards-based runtime model**.

This project adopts familiar Laravel conventions—such as resource routing and artisan-like CLI commands—**only as a development workflow**, not as a framework abstraction.

The runtime remains:

- idiomatic Hono
- function-based
- lightweight
- serverless and edge compatible

---

## Design Philosophy

### Core Principles

1. **Hono is the runtime**
2. **Laravel concepts are limited to DX only**
3. **No inversion of control container**
4. **No facades or global magic**
5. **Business logic is pure and reusable**
6. **Web standards first**
7. **Serverless and edge safe by default**

This project intentionally avoids recreating Laravel internals.

It provides structure and tooling, not a framework layer.

---

## Technology Stack

| Area | Technology |
| --- | --- |
| Framework | Hono |
| Language | TypeScript |
| Database | PostgreSQL |
| ORM | Drizzle ORM |
| Validation | Zod |
| View Engine | Eta |
| Storage | S3-compatible |
| Deployment | Vercel |
| CLI | Node.js scripts (artisan-like) |

---

## Project Structure

```
src/
├── app.ts
├── index.ts                 # Serverless entry
├── server.ts                # Local development server
│
├── routes/
│   ├── web.ts               # Web (HTML) routes
│   ├── api.ts               # API routes
│   └── resource.ts          # Resource routing helper
│
├── handlers/
│   ├── api/
│   │   └── TodoHandler.ts
│   └── web/
│       └── TodoWebHandler.ts
│
├── domain/
│   └── todos.ts             # Shared business logic
│
├── db/
│   ├── client.ts
│   ├── schema/
│   │   └── todos.ts
│   └── migrations/
│
├── validators/
│   └── todo.ts
│
├── views/
│   ├── layouts/
│   │   └── app.eta
│   └── todos/
│       ├── index.eta
│       ├── create.eta
│       └── edit.eta
│
├── storage/
│   └── s3.ts
│
└── utils/
    └── response.ts

```

---

## Installation

```bash
git clone https://github.com/your-org/hono-dx-starter.git
cd hono-dx-starter

npm install
cp .env.example .env

```

---

## Running the Application

```bash
npm run serve

```

- Web application: `http://localhost:3000`
- API base URL: `http://localhost:3000/api`

---

## Artisan-like CLI Commands

This project provides a Laravel-inspired CLI strictly for development workflow.

### Generate a Full Resource

```bash
npm run make:model Todo -r -m

```

This command generates:

- Database schema (model)
- Migration file
- Resource handlers (CRUD)
- Domain logic
- Validation schema

### Database Commands

```bash
npm run migrate
npm run migrate:fresh -- --seed
npm run db:seed

```

---

## Resource Routing

### API Routes

```tsx
api.route('/todos', resource(TodoHandler))

```

### Web Routes

```tsx
web.route('/todos', resource(TodoWebHandler))

```

Each resource provides a full CRUD interface using explicit handler functions.

---

## API and Web Side by Side

| Path | Purpose |
| --- | --- |
| `/api/todos` | JSON API |
| `/todos` | Server-rendered HTML views |

Both layers reuse the same domain logic without duplication.

---

## Included Example: Todo Application

This starter includes a complete Todo example featuring:

- REST API CRUD
- Web CRUD with server-rendered views
- Validation
- Database migration
- Resource routing

The example reflects real-world usage patterns, not a minimal demo.

---

## Deployment

The project is compatible with serverless platforms.

### Vercel

```bash
vercel deploy

```

No structural changes are required.

---

## Intended Use Cases

- Small to medium SaaS backends
- Admin panels
- Internal tools
- API-first applications with simple SSR

### Not Intended For

- Blade-style templating systems
- Heavy frontend rendering logic
- Framework-level abstractions

---

## Roadmap (Optional Enhancements)

- Test generator (`make:test`)
- OpenAPI generation from resources
- Minimal authentication layer
- Public scaffold tool (`create-hono-dx`)

---

## Summary

**hono-dx-starter** provides:

- Hono’s performance and simplicity
- Laravel-like development ergonomics
- Clear architectural boundaries
- Production-ready defaults

It is designed for developers who value both **standards-based runtime behavior** and **high-quality developer experience**, without compromising either.