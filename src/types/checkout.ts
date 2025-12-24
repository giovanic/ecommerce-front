// src/types/checkout.ts

import { PaymentMethod } from './order'
import { Address } from './user'

export interface CheckoutState {
  step: CheckoutStep
  shippingAddress: Address | null
  billingAddress: Address | null
  useSameAddress: boolean
  shippingMethod: ShippingOption | null
  paymentMethod: PaymentMethod | null
  couponCode: string | null
  isProcessing: boolean
}

export type CheckoutStep = 
  | 'address'
  | 'shipping'
  | 'payment'
  | 'review'
  | 'confirmation'

export interface ShippingOption {
  id: string
  name: string
  carrier: string
  price: number
  estimated_days: number
  description?: string
}

export interface CouponValidation {
  valid: boolean
  code: string
  discount_type: 'percentage' | 'fixed'
  discount_value: number
  message?: string
}

export interface PaymentData {
  method: PaymentMethod
  card_number?: string
  card_holder?: string
  card_expiry?: string
  card_cvv?: string
  installments?: number
  save_card?: boolean
}

export interface StripePaymentIntent {
  client_secret: string
  payment_intent_id: string
}

export interface PixPaymentData {
  qr_code: string
  qr_code_base64: string
  expiration_date: string
  transaction_id: string
}

export interface BoletoPaymentData {
  barcode: string
  pdf_url: string
  expiration_date: string
  transaction_id: string
}
