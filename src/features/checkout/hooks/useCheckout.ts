// src/features/checkout/hooks/useCheckout.ts

import { useMutation, useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { useCheckoutStore } from '@/stores/checkoutStore'
import { useCartStore } from '@/stores/cartStore'
import { checkoutApi } from '../api/checkoutApi'
import { CreateOrderData, PaymentMethod } from '@/types/order'
import toast from 'react-hot-toast'

export const checkoutKeys = {
  shipping: (zipCode: string) => ['checkout', 'shipping', zipCode] as const,
  summary: ['checkout', 'summary'] as const,
  orders: ['orders'] as const,
  order: (id: string) => ['orders', id] as const,
}

export function useCheckout() {
  const navigate = useNavigate()
  const checkoutStore = useCheckoutStore()
  const { cart, clearCart } = useCartStore()

  // Calcular frete
  const shippingMutation = useMutation({
    mutationFn: (zipCode: string) =>
      checkoutApi.calculateShipping(
        zipCode,
        cart.items.map((item) => ({
          product_id: item.product.id,
          quantity: item.quantity,
        }))
      ),
    onSuccess: (options) => {
      if (options.length === 0) {
        toast.error('Não há opções de envio para este CEP')
      }
    },
    onError: () => {
      toast.error('Erro ao calcular frete')
    },
  })

  // Validar cupom
  const couponMutation = useMutation({
    mutationFn: checkoutApi.validateCoupon,
    onSuccess: (data) => {
      if (data.valid) {
        checkoutStore.setCouponCode(data.code)
        toast.success('Cupom aplicado!')
      } else {
        toast.error(data.message || 'Cupom inválido')
      }
    },
    onError: () => {
      toast.error('Erro ao validar cupom')
    },
  })

  // Criar pedido
  const createOrderMutation = useMutation({
    mutationFn: checkoutApi.createOrder,
    onSuccess: (order) => {
      clearCart()
      checkoutStore.resetCheckout()
      navigate(`/pedido/${order.id}/confirmacao`)
      toast.success('Pedido criado com sucesso!')
    },
    onError: () => {
      toast.error('Erro ao criar pedido')
    },
  })

  // Processar pagamento com cartão
  const cardPaymentMutation = useMutation({
    mutationFn: ({
      orderId,
      paymentMethodId,
    }: {
      orderId: string
      paymentMethodId: string
    }) => checkoutApi.processCardPayment(orderId, paymentMethodId),
    onSuccess: (data, variables) => {
      if (data.success) {
        clearCart()
        checkoutStore.resetCheckout()
        navigate(`/pedido/${variables.orderId}/confirmacao`)
        toast.success('Pagamento aprovado!')
      } else if (data.requires_action) {
        // Handle 3D Secure - será tratado pelo Stripe Elements
      }
    },
    onError: () => {
      toast.error('Erro ao processar pagamento')
    },
  })

  // Gerar PIX
  const pixMutation = useMutation({
    mutationFn: checkoutApi.generatePix,
    onError: () => {
      toast.error('Erro ao gerar PIX')
    },
  })

  // Gerar Boleto
  const boletoMutation = useMutation({
    mutationFn: checkoutApi.generateBoleto,
    onError: () => {
      toast.error('Erro ao gerar boleto')
    },
  })

  // Finalizar checkout
  const finishCheckout = async () => {
    const { shippingAddress, billingAddress, shippingMethod, paymentMethod, couponCode } =
      checkoutStore

    if (!shippingAddress || !shippingMethod || !paymentMethod) {
      toast.error('Preencha todos os dados do checkout')
      return
    }

    const orderData: CreateOrderData = {
      items: cart.items.map((item) => ({
        product_id: item.product.id,
        variant_id: item.variant?.id,
        quantity: item.quantity,
      })),
      shipping_address_id: shippingAddress.id,
      billing_address_id: billingAddress?.id || shippingAddress.id,
      payment_method: paymentMethod,
      coupon_code: couponCode || undefined,
    }

    checkoutStore.setIsProcessing(true)

    try {
      await createOrderMutation.mutateAsync(orderData)
    } finally {
      checkoutStore.setIsProcessing(false)
    }
  }

  return {
    // Store state
    ...checkoutStore,
    cart,

    // Shipping
    calculateShipping: shippingMutation.mutate,
    shippingOptions: shippingMutation.data || [],
    isCalculatingShipping: shippingMutation.isPending,

    // Coupon
    validateCoupon: couponMutation.mutate,
    isValidatingCoupon: couponMutation.isPending,

    // Order
    createOrder: createOrderMutation.mutate,
    isCreatingOrder: createOrderMutation.isPending,
    finishCheckout,

    // Payment
    processCardPayment: cardPaymentMutation.mutate,
    generatePix: pixMutation.mutateAsync,
    generateBoleto: boletoMutation.mutateAsync,
    pixData: pixMutation.data,
    boletoData: boletoMutation.data,
  }
}

// Hook para buscar pedidos
export function useOrders() {
  return useQuery({
    queryKey: checkoutKeys.orders,
    queryFn: checkoutApi.getOrders,
  })
}

// Hook para buscar um pedido
export function useOrder(orderId: string) {
  return useQuery({
    queryKey: checkoutKeys.order(orderId),
    queryFn: () => checkoutApi.getOrder(orderId),
    enabled: !!orderId,
  })
}
