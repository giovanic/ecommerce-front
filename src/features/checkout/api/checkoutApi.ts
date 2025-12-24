// src/features/checkout/api/checkoutApi.ts

import api from '@/lib/api'
import { ShippingOption, CouponValidation, PixPaymentData, BoletoPaymentData } from '@/types/checkout'
import { Order, CreateOrderData, PaymentMethod } from '@/types/order'

export const checkoutApi = {
  // Calcular frete
  calculateShipping: async (
    zipCode: string,
    items: Array<{ product_id: string; quantity: number }>
  ): Promise<ShippingOption[]> => {
    const response = await api.post('/checkout/shipping', {
      zip_code: zipCode,
      items,
    })
    return response.data
  },

  // Validar cupom
  validateCoupon: async (code: string): Promise<CouponValidation> => {
    const response = await api.post('/checkout/coupon/validate', { code })
    return response.data
  },

  // Criar pedido
  createOrder: async (data: CreateOrderData): Promise<Order> => {
    const response = await api.post('/orders', data)
    return response.data
  },

  // Processar pagamento com cartão (Stripe)
  processCardPayment: async (
    orderId: string,
    paymentMethodId: string
  ): Promise<{
    success: boolean
    payment_intent_id?: string
    requires_action?: boolean
    client_secret?: string
  }> => {
    const response = await api.post(`/orders/${orderId}/pay/card`, {
      payment_method_id: paymentMethodId,
    })
    return response.data
  },

  // Gerar PIX
  generatePix: async (orderId: string): Promise<PixPaymentData> => {
    const response = await api.post(`/orders/${orderId}/pay/pix`)
    return response.data
  },

  // Gerar Boleto
  generateBoleto: async (orderId: string): Promise<BoletoPaymentData> => {
    const response = await api.post(`/orders/${orderId}/pay/boleto`)
    return response.data
  },

  // Buscar pedido
  getOrder: async (orderId: string): Promise<Order> => {
    const response = await api.get(`/orders/${orderId}`)
    return response.data
  },

  // Listar pedidos do usuário
  getOrders: async (): Promise<Order[]> => {
    const response = await api.get('/orders')
    return response.data
  },

  // Buscar resumo do checkout
  getCheckoutSummary: async (data: {
    items: Array<{ product_id: string; variant_id?: string; quantity: number }>
    shipping_option_id?: string
    coupon_code?: string
  }): Promise<{
    subtotal: number
    shipping_cost: number
    discount: number
    total: number
  }> => {
    const response = await api.post('/checkout/summary', data)
    return response.data
  },
}
