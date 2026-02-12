import type { Role } from '@/config/roles';

// User types - ready for future auth/backend
export interface User {
  id: string
  email: string
  name: string
  role: Role
  avatar?: string
  createdAt: string
}

// API response wrapper - for consistent backend responses
export interface ApiResponse<T> {
  data: T
  message?: string
  errors?: string[]
}

// Auth state types
export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

