// src/features/auth/hooks/useAuth.ts

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { authApi } from '../api/authApi'
import { LoginCredentials, RegisterData, Address } from '@/types/user'
import toast from 'react-hot-toast'

export const authKeys = {
  user: ['auth', 'user'] as const,
  addresses: ['auth', 'addresses'] as const,
}

export function useAuth() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { user, isAuthenticated, isLoading, logout: logoutStore, fetchUser } = useAuthStore()

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
    onSuccess: async (data) => {
      localStorage.setItem('access_token', data.access_token)
      localStorage.setItem('refresh_token', data.refresh_token)
      await fetchUser()
      toast.success('Login realizado com sucesso!')
      navigate('/')
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Erro ao fazer login'
      toast.error(message)
    },
  })

  // Register mutation
  const registerMutation = useMutation({
    mutationFn: (data: RegisterData) => authApi.register(data),
    onSuccess: async (data) => {
      localStorage.setItem('access_token', data.access_token)
      localStorage.setItem('refresh_token', data.refresh_token)
      await fetchUser()
      toast.success('Conta criada com sucesso!')
      navigate('/')
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Erro ao criar conta'
      toast.error(message)
    },
  })

  // Logout
  const logout = async () => {
    try {
      await authApi.logout()
    } catch (error) {
      // Continue with logout even if API fails
    }
    logoutStore()
    queryClient.clear()
    toast.success('Você saiu da sua conta')
    navigate('/')
  }

  // Forgot password
  const forgotPasswordMutation = useMutation({
    mutationFn: authApi.forgotPassword,
    onSuccess: () => {
      toast.success('Email de recuperação enviado!')
    },
    onError: () => {
      toast.error('Erro ao enviar email de recuperação')
    },
  })

  // Change password
  const changePasswordMutation = useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: () => {
      toast.success('Senha alterada com sucesso!')
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Erro ao alterar senha'
      toast.error(message)
    },
  })

  return {
    user,
    isAuthenticated,
    isLoading,
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    register: registerMutation.mutate,
    isRegistering: registerMutation.isPending,
    logout,
    forgotPassword: forgotPasswordMutation.mutate,
    changePassword: changePasswordMutation.mutate,
  }
}

// Hook para gerenciar endereços
export function useAddresses() {
  const queryClient = useQueryClient()

  const { data: addresses = [], isLoading } = useQuery({
    queryKey: authKeys.addresses,
    queryFn: authApi.getAddresses,
  })

  const createMutation = useMutation({
    mutationFn: authApi.createAddress,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.addresses })
      toast.success('Endereço adicionado!')
    },
    onError: () => {
      toast.error('Erro ao adicionar endereço')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, ...data }: Partial<Address> & { id: string }) =>
      authApi.updateAddress(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.addresses })
      toast.success('Endereço atualizado!')
    },
    onError: () => {
      toast.error('Erro ao atualizar endereço')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: authApi.deleteAddress,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.addresses })
      toast.success('Endereço removido!')
    },
    onError: () => {
      toast.error('Erro ao remover endereço')
    },
  })

  const setDefaultMutation = useMutation({
    mutationFn: authApi.setDefaultAddress,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.addresses })
      toast.success('Endereço padrão atualizado!')
    },
  })

  return {
    addresses,
    isLoading,
    createAddress: createMutation.mutate,
    updateAddress: updateMutation.mutate,
    deleteAddress: deleteMutation.mutate,
    setDefaultAddress: setDefaultMutation.mutate,
  }
}
