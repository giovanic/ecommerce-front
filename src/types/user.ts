// src/types/user.ts

export interface User {
  id: string
  email: string
  name: string
  phone?: string
  avatar_url?: string
  role: 'customer' | 'admin'
  addresses: Address[]
  created_at: string
  updated_at: string
}

export interface Address {
  id: string
  user_id: string
  label?: string
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
  zip_code: string
  country: string
  is_default: boolean
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
  password_confirmation: string
}

export interface AuthTokens {
  access_token: string
  refresh_token: string
}
