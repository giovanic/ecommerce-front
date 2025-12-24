// src/types/order.ts

import { Product, ProductVariant } from './product'
import { Address } from './user'

export type OrderStatus = 
  | 'pending'
  | 'awaiting_payment'
  | 'payment_confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded'

export type PaymentMethod = 'credit_card' | 'debit_card' | 'pix' | 'boleto'

export type PaymentStatus = 'pending' | 'processing' | 'paid' | 'failed' | 'refunded'

export interface Order {
  id: string
  order_number: string
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  shipping_cost: number
  discount: number
  total: number
  payment: Payment
  shipping_address: Address
  billing_address: Address
  tracking_code?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  product: Product
  variant?: ProductVariant
  quantity: number
  unit_price: number
  total_price: number
}

export interface Payment {
  id: string
  method: PaymentMethod
  status: PaymentStatus
  amount: number
  paid_at?: string
  transaction_id?: string
  installments?: number
}

export interface CreateOrderData {
  items: Array<{
    product_id: string
    variant_id?: string
    quantity: number
  }>
  shipping_address_id: string
  billing_address_id: string
  payment_method: PaymentMethod
  coupon_code?: string
}

export interface OrderSummary {
  subtotal: number
  shipping_cost: number
  discount: number
  total: number
}
