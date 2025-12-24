// src/features/auth/api/authApi.ts

import api from '@/lib/api'
import { User, LoginCredentials, RegisterData, Address, AuthTokens } from '@/types/user'

export const authApi = {
  // Login
  login: async (credentials: LoginCredentials): Promise<AuthTokens & { user: User }> => {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },

  // Registro
  register: async (data: RegisterData): Promise<AuthTokens & { user: User }> => {
    const response = await api.post('/auth/register', data)
    return response.data
  },

  // Logout
  logout: async (): Promise<void> => {
    await api.post('/auth/logout')
  },

  // Buscar usuário atual
  getMe: async (): Promise<User> => {
    const response = await api.get('/auth/me')
    return response.data
  },

  // Atualizar perfil
  updateProfile: async (data: Partial<User>): Promise<User> => {
    const response = await api.patch('/auth/profile', data)
    return response.data
  },

  // Alterar senha
  changePassword: async (data: {
    current_password: string
    new_password: string
    new_password_confirmation: string
  }): Promise<void> => {
    await api.post('/auth/change-password', data)
  },

  // Esqueci minha senha
  forgotPassword: async (email: string): Promise<void> => {
    await api.post('/auth/forgot-password', { email })
  },

  // Resetar senha
  resetPassword: async (data: {
    token: string
    password: string
    password_confirmation: string
  }): Promise<void> => {
    await api.post('/auth/reset-password', data)
  },

  // Endereços
  getAddresses: async (): Promise<Address[]> => {
    const response = await api.get('/addresses')
    return response.data
  },

  createAddress: async (address: Omit<Address, 'id' | 'user_id'>): Promise<Address> => {
    const response = await api.post('/addresses', address)
    return response.data
  },

  updateAddress: async (id: string, address: Partial<Address>): Promise<Address> => {
    const response = await api.patch(`/addresses/${id}`, address)
    return response.data
  },

  deleteAddress: async (id: string): Promise<void> => {
    await api.delete(`/addresses/${id}`)
  },

  setDefaultAddress: async (id: string): Promise<void> => {
    await api.post(`/addresses/${id}/default`)
  },
}
