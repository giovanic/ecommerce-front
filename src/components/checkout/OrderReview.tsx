// src/components/checkout/OrderReview.tsx

import { Link } from 'react-router-dom'
import { MapPin, Truck, CreditCard, Edit } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { CartItem } from '@/types/cart'
import { Address } from '@/types/user'
import { ShippingOption } from '@/types/checkout'
import { PaymentMethod } from '@/types/order'
import { formatCurrency } from '@/lib/utils'

interface OrderReviewProps {
  items: CartItem[]
  shippingAddress: Address
  shippingMethod: ShippingOption
  paymentMethod: PaymentMethod
  subtotal: number
  shippingCost: number
  discount: number
  total: number
  onEditStep: (step: 'address' | 'shipping' | 'payment') => void
}

const paymentMethodNames: Record<PaymentMethod, string> = {
  credit_card: 'Cartão de Crédito',
  debit_card: 'Cartão de Débito',
  pix: 'PIX',
  boleto: 'Boleto Bancário',
}

export function OrderReview({
  items,
  shippingAddress,
  shippingMethod,
  paymentMethod,
  subtotal,
  shippingCost,
  discount,
  total,
  onEditStep,
}: OrderReviewProps) {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Revise seu Pedido</h3>

      {/* Items */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Itens do Pedido</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex gap-3">
              <img
                src={item.product.images[0]?.thumbnail_url || '/placeholder.jpg'}
                alt={item.product.name}
                className="h-16 w-16 rounded-md object-cover"
              />
              <div className="flex-1">
                <p className="font-medium line-clamp-1">{item.product.name}</p>
                {item.variant && (
                  <p className="text-sm text-muted-foreground">{item.variant.name}</p>
                )}
                <p className="text-sm text-muted-foreground">
                  Qtd: {item.quantity}
                </p>
              </div>
              <p className="font-medium">
                {formatCurrency(
                  (item.product.price + (item.variant?.price_adjustment || 0)) * item.quantity
                )}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Shipping Address */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Endereço de Entrega
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => onEditStep('address')}>
              <Edit className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <p className="font-medium">{shippingAddress.label || 'Endereço'}</p>
          <p className="text-sm text-muted-foreground">
            {shippingAddress.street}, {shippingAddress.number}
            {shippingAddress.complement && `, ${shippingAddress.complement}`}
          </p>
          <p className="text-sm text-muted-foreground">
            {shippingAddress.neighborhood} - {shippingAddress.city}/{shippingAddress.state}
          </p>
          <p className="text-sm text-muted-foreground">CEP: {shippingAddress.zip_code}</p>
        </CardContent>
      </Card>

      {/* Shipping Method */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Truck className="h-4 w-4" />
              Método de Envio
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => onEditStep('shipping')}>
              <Edit className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <p className="font-medium">{shippingMethod.name}</p>
          <p className="text-sm text-muted-foreground">
            {shippingMethod.carrier} - Entrega em até {shippingMethod.estimated_days} dias úteis
          </p>
          <p className="text-sm font-medium mt-1">
            {shippingMethod.price === 0 ? (
              <span className="text-green-600">Frete Grátis</span>
            ) : (
              formatCurrency(shippingMethod.price)
            )}
          </p>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Forma de Pagamento
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => onEditStep('payment')}>
              <Edit className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <p className="font-medium">{paymentMethodNames[paymentMethod]}</p>
          {paymentMethod === 'pix' && (
            <p className="text-sm text-green-600">5% de desconto aplicado</p>
          )}
        </CardContent>
      </Card>

      {/* Summary */}
      <Card>
        <CardContent className="pt-6 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Frete</span>
            <span>
              {shippingCost === 0 ? (
                <span className="text-green-600">Grátis</span>
              ) : (
                formatCurrency(shippingCost)
              )}
            </span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-sm text-green-600">
              <span>Desconto</span>
              <span>-{formatCurrency(discount)}</span>
            </div>
          )}
          <Separator className="my-2" />
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
