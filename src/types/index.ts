export interface User {
  id: string
  name: string
  email: string
  phone: string
  avatar?: {
    id: string
    path: string
  }
}

export interface Category {
  id: string
  title: string
  slug: string
}

export interface Product {
  id: string
  title: string
  description: string
  priceInCents: number
  status: 'AVAILABLE' | 'SOLD' | 'CANCELLED'
  category: Category
  owner: {
    id: string
    name: string
    phone: string
    avatar?: {
      id: string
      path: string
    }
  }
  attachments: Array<{
    id: string
    path: string
  }>
  createdAt: string
  viewsCount?: number
}

export interface ProductFilters {
  search?: string
  categoryId?: string
  minPrice?: number
  maxPrice?: number
  status?: string
}

export interface AuthResponse {
  user: User
  token: string
}

export interface ProductViewMetrics {
  date: string
  views: number
}