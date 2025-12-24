// src/features/cart/hooks/useCart.ts

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useCartStore } from '@/stores/cartStore'
import { useAuthStore } from '@/stores/authStore'
import { cartApi } from '../api/cartApi'
import { Product, ProductVariant } from '@/types/product'
import toast from 'react-hot-toast'

export function useCart() {
  const queryClient = useQueryClient()
  const { isAuthenticated } = useAuthStore()
  const {
    cart,
    isCartOpen,
    addItem: addItemLocal,
    removeItem: removeItemLocal,
    updateQuantity: updateQuantityLocal,
    clearCart: clearCartLocal,
    toggleCart,
    openCart,
    closeCart,
    getItemCount,
  } = useCartStore()

  // Adicionar item
  const addItem = (product: Product, quantity = 1, variant?: ProductVariant) => {
    addItemLocal(product, quantity, variant)
    toast.success(`${product.name} adicionado ao carrinho!`)
    openCart()

    // Se usuário logado, sincroniza com servidor
    if (isAuthenticated) {
      syncCartMutation.mutate()
    }
  }

  // Remover item
  const removeItem = (itemId: string, productName?: string) => {
    removeItemLocal(itemId)
    toast.success(productName ? `${productName} removido do carrinho` : 'Item removido')

    if (isAuthenticated) {
      syncCartMutation.mutate()
    }
  }

  // Atualizar quantidade
  const updateQuantity = (itemId: string, quantity: number) => {
    updateQuantityLocal(itemId, quantity)

    if (isAuthenticated) {
      syncCartMutation.mutate()
    }
  }

  // Limpar carrinho
  const clearCart = () => {
    clearCartLocal()
    toast.success('Carrinho limpo')

    if (isAuthenticated) {
      clearCartMutation.mutate()
    }
  }

  // Mutation para sincronizar carrinho
  const syncCartMutation = useMutation({
    mutationFn: () => cartApi.syncCart(cart.items),
    onError: () => {
      // Silently fail - local cart is the source of truth
    },
  })

  // Mutation para limpar carrinho no servidor
  const clearCartMutation = useMutation({
    mutationFn: cartApi.clearCart,
  })

  // Aplicar cupom
  const applyCouponMutation = useMutation({
    mutationFn: cartApi.applyCoupon,
    onSuccess: (data) => {
      if (data.valid) {
        toast.success(`Cupom aplicado! Desconto de R$ ${data.discount.toFixed(2)}`)
      } else {
        toast.error(data.message || 'Cupom inválido')
      }
    },
    onError: () => {
      toast.error('Erro ao aplicar cupom')
    },
  })

  return {
    cart,
    isCartOpen,
    itemCount: getItemCount(),
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
    applyCoupon: applyCouponMutation.mutate,
    isApplyingCoupon: applyCouponMutation.isPending,
  }
}
