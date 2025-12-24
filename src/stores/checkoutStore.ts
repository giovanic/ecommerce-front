// src/stores/checkoutStore.ts

import { create } from 'zustand'
import { CheckoutState, CheckoutStep, ShippingOption, CouponValidation } from '@/types/checkout'
import { PaymentMethod } from '@/types/order'
import { Address } from '@/types/user'

interface ExtendedCheckoutState extends CheckoutState {
  discount: number
}

interface CheckoutStore extends ExtendedCheckoutState {
  // Step navigation
  setStep: (step: CheckoutStep) => void
  nextStep: () => void
  previousStep: () => void
  
  // Address
  setShippingAddress: (address: Address | null) => void
  setBillingAddress: (address: Address | null) => void
  setUseSameAddress: (useSame: boolean) => void
  
  // Shipping
  setShippingMethod: (option: ShippingOption | null) => void
  setShippingOption: (option: ShippingOption | null) => void // alias
  
  // Payment
  setPaymentMethod: (method: PaymentMethod | null) => void
  
  // Coupon
  setCouponCode: (code: string | null) => void
  setDiscount: (discount: number) => void
  
  // Processing state
  setIsProcessing: (isProcessing: boolean) => void
  
  // Reset
  resetCheckout: () => void
  
  // Computed aliases
  shippingOption: ShippingOption | null // alias for shippingMethod
}

const STEP_ORDER: CheckoutStep[] = ['address', 'shipping', 'payment', 'review', 'confirmation']

const initialState: ExtendedCheckoutState = {
  step: 'address',
  shippingAddress: null,
  billingAddress: null,
  useSameAddress: true,
  shippingMethod: null,
  paymentMethod: null,
  couponCode: null,
  isProcessing: false,
  discount: 0,
}

export const useCheckoutStore = create<CheckoutStore>((set, get) => ({
  ...initialState,
  
  // Alias for shippingMethod
  get shippingOption() {
    return get().shippingMethod
  },

  setStep: (step) => set({ step }),

  nextStep: () => {
    const currentIndex = STEP_ORDER.indexOf(get().step)
    if (currentIndex < STEP_ORDER.length - 1) {
      set({ step: STEP_ORDER[currentIndex + 1] })
    }
  },

  previousStep: () => {
    const currentIndex = STEP_ORDER.indexOf(get().step)
    if (currentIndex > 0) {
      set({ step: STEP_ORDER[currentIndex - 1] })
    }
  },

  setShippingAddress: (address) => {
    set({ shippingAddress: address })
    // Se usar mesmo endereço, atualiza billing também
    if (get().useSameAddress) {
      set({ billingAddress: address })
    }
  },

  setBillingAddress: (address) => set({ billingAddress: address }),

  setUseSameAddress: (useSame) => {
    set({ useSameAddress: useSame })
    if (useSame) {
      set({ billingAddress: get().shippingAddress })
    }
  },

  setShippingMethod: (option) => set({ shippingMethod: option }),
  
  // Alias
  setShippingOption: (option) => set({ shippingMethod: option }),

  setPaymentMethod: (method) => set({ paymentMethod: method }),

  setCouponCode: (code) => set({ couponCode: code }),
  
  setDiscount: (discount) => set({ discount }),

  setIsProcessing: (isProcessing) => set({ isProcessing }),

  resetCheckout: () => set(initialState),
}))
