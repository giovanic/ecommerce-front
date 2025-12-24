// src/features/cart/api/cartApi.ts

import api from '@/lib/api'
import { Cart, CartItem } from '@/types/cart'

export const cartApi = {
  // Sincronizar carrinho com servidor (para usuários logados)
  syncCart: async (items: CartItem[]): Promise<Cart> => {
    const response = await api.post('/cart/sync', {
      items: items.map((item) => ({
        product_id: item.product.id,
        variant_id: item.variant?.id,
        quantity: item.quantity,
      })),
    })
    return response.data
  },

  // Buscar carrinho do servidor
  getCart: async (): Promise<Cart> => {
    const response = await api.get('/cart')
    return response.data
  },

  // Adicionar item ao carrinho
  addItem: async (
    productId: string,
    quantity: number,
    variantId?: string
  ): Promise<Cart> => {
    const response = await api.post('/cart/items', {
      product_id: productId,
      variant_id: variantId,
      quantity,
    })
    return response.data
  },

  // Atualizar quantidade de um item
  updateItemQuantity: async (itemId: string, quantity: number): Promise<Cart> => {
    const response = await api.patch(`/cart/items/${itemId}`, { quantity })
    return response.data
  },

  // Remover item do carrinho
  removeItem: async (itemId: string): Promise<Cart> => {
    const response = await api.delete(`/cart/items/${itemId}`)
    return response.data
  },

  // Limpar carrinho
  clearCart: async (): Promise<void> => {
    await api.delete('/cart')
  },

  // Aplicar cupom
  applyCoupon: async (code: string): Promise<{
    valid: boolean
    discount: number
    message?: string
  }> => {
    const response = await api.post('/cart/coupon', { code })
    return response.data
  },

  // Remover cupom
  removeCoupon: async (): Promise<void> => {
    await api.delete('/cart/coupon')
  },
}
