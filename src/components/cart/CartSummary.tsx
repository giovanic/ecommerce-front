// src/components/cart/CartSummary.tsx

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { formatCurrency } from '@/lib/utils'
import { useState } from 'react'

interface CartSummaryProps {
  subtotal: number
  shippingCost?: number
  discount?: number
  total: number
  onApplyCoupon?: (code: string) => void
  isApplyingCoupon?: boolean
  couponCode?: string | null
  showCheckoutButton?: boolean
  onCheckout?: () => void
  isCheckingOut?: boolean
}

export function CartSummary({
  subtotal,
  shippingCost = 0,
  discount = 0,
  total,
  onApplyCoupon,
  isApplyingCoupon = false,
  couponCode,
  showCheckoutButton = true,
  onCheckout,
  isCheckingOut = false,
}: CartSummaryProps) {
  const [couponInput, setCouponInput] = useState('')

  const handleApplyCoupon = () => {
    if (couponInput.trim() && onApplyCoupon) {
      onApplyCoupon(couponInput.trim().toUpperCase())
      setCouponInput('')
    }
  }

  return (
    <div className="space-y-4">
      {/* Coupon */}
      {onApplyCoupon && !couponCode && (
        <div className="flex gap-2">
          <Input
            placeholder="Código do cupom"
            value={couponInput}
            onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
            className="flex-1"
          />
          <Button
            variant="outline"
            onClick={handleApplyCoupon}
            disabled={!couponInput.trim() || isApplyingCoupon}
            loading={isApplyingCoupon}
          >
            Aplicar
          </Button>
        </div>
      )}

      {couponCode && (
        <div className="flex items-center justify-between rounded-md bg-green-50 px-3 py-2 text-sm text-green-700 dark:bg-green-900/20 dark:text-green-400">
          <span>Cupom {couponCode} aplicado!</span>
          <button
            className="text-xs hover:underline"
            onClick={() => onApplyCoupon?.('')}
          >
            Remover
          </button>
        </div>
      )}

      <Separator />

      {/* Summary */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>

        {shippingCost > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Frete</span>
            <span>{formatCurrency(shippingCost)}</span>
          </div>
        )}

        {shippingCost === 0 && subtotal > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Frete</span>
            <span className="text-green-600">Calcular no checkout</span>
          </div>
        )}

        {discount > 0 && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Desconto</span>
            <span>-{formatCurrency(discount)}</span>
          </div>
        )}
      </div>

      <Separator />

      <div className="flex justify-between text-lg font-semibold">
        <span>Total</span>
        <span>{formatCurrency(total)}</span>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        ou 10x de {formatCurrency(total / 10)} sem juros
      </p>

      {showCheckoutButton && onCheckout && (
        <Button
          className="w-full"
          size="lg"
          onClick={onCheckout}
          disabled={subtotal === 0 || isCheckingOut}
          loading={isCheckingOut}
        >
          Finalizar Compra
        </Button>
      )}
    </div>
  )
}
