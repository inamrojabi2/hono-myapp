export interface PaginationOptions {
  page?: number
  perPage?: number
  total: number
}

export interface PaginationMeta {
  currentPage: number
  perPage: number
  total: number
  totalPages: number
  from: number
  to: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

/**
 * Calculate pagination metadata
 */
export const paginate = (options: PaginationOptions): PaginationMeta => {
  const page = Math.max(1, options.page || 1)
  const perPage = Math.max(1, Math.min(100, options.perPage || 15))
  const total = options.total
  const totalPages = Math.ceil(total / perPage)

  const from = (page - 1) * perPage + 1
  const to = Math.min(page * perPage, total)

  return {
    currentPage: page,
    perPage,
    total,
    totalPages,
    from: total === 0 ? 0 : from,
    to,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1
  }
}

/**
 * Get offset for database query
 */
export const getOffset = (page: number, perPage: number): number => {
  return (Math.max(1, page) - 1) * perPage
}
