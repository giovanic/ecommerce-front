// src/stores/cartStore.ts

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { Cart, CartItem } from '@/types/cart'
import { Product, ProductVariant } from '@/types/product'

interface CartStore {
  cart: Cart
  isCartOpen: boolean
  
  // Actions
  addItem: (product: Product, quantity?: number, variant?: ProductVariant) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  
  // Computed
  getItemCount: () => number
  getItemById: (itemId: string) => CartItem | undefined
}

const calculateTotals = (items: CartItem[]) => {
  const subtotal = items.reduce((acc, item) => {
    const price = item.product.price + (item.variant?.price_adjustment || 0)
    return acc + price * item.quantity
  }, 0)
  
  return {
    subtotal,
    total: subtotal, // Pode adicionar frete e descontos depois
  }
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: {
        items: [],
        subtotal: 0,
        total: 0,
      },
      isCartOpen: false,

      addItem: (product, quantity = 1, variant) => {
        set((state) => {
          const existingItemIndex = state.cart.items.findIndex(
            (item) =>
              item.product.id === product.id &&
              item.variant?.id === variant?.id
          )

          let newItems: CartItem[]

          if (existingItemIndex > -1) {
            // Item já existe, atualizar quantidade
            newItems = state.cart.items.map((item, index) =>
              index === existingItemIndex
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          } else {
            // Novo item
            const newItem: CartItem = {
              id: `${product.id}-${variant?.id || 'default'}-${Date.now()}`,
              product,
              variant,
              quantity,
            }
            newItems = [...state.cart.items, newItem]
          }

          const totals = calculateTotals(newItems)

          return {
            cart: {
              items: newItems,
              ...totals,
            },
          }
        })
      },

      removeItem: (itemId) => {
        set((state) => {
          const newItems = state.cart.items.filter((item) => item.id !== itemId)
          const totals = calculateTotals(newItems)

          return {
            cart: {
              items: newItems,
              ...totals,
            },
          }
        })
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity < 1) {
          get().removeItem(itemId)
          return
        }

        set((state) => {
          const newItems = state.cart.items.map((item) =>
            item.id === itemId ? { ...item, quantity } : item
          )
          const totals = calculateTotals(newItems)

          return {
            cart: {
              items: newItems,
              ...totals,
            },
          }
        })
      },

      clearCart: () => {
        set({
          cart: {
            items: [],
            subtotal: 0,
            total: 0,
          },
        })
      },

      toggleCart: () => {
        set((state) => ({ isCartOpen: !state.isCartOpen }))
      },

      openCart: () => {
        set({ isCartOpen: true })
      },

      closeCart: () => {
        set({ isCartOpen: false })
      },

      getItemCount: () => {
        return get().cart.items.reduce((acc, item) => acc + item.quantity, 0)
      },

      getItemById: (itemId) => {
        return get().cart.items.find((item) => item.id === itemId)
      },
    }),
    {
      name: 'ecommerce-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ cart: state.cart }),
    }
  )
)
