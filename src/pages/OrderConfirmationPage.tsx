// src/pages/OrderConfirmationPage.tsx

import { useParams, Link } from 'react-router-dom'
import { CheckCircle, Package, MapPin, CreditCard, ArrowRight, Copy } from 'lucide-react'
import { Container } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { useOrder } from '@/features/checkout'
import { formatCurrency } from '@/lib/utils'
import { PaymentMethod } from '@/types/order'
import toast from 'react-hot-toast'

const paymentMethodLabels: Record<PaymentMethod, string> = {
  credit_card: 'Cartão de Crédito',
  debit_card: 'Cartão de Débito',
  pix: 'PIX',
  boleto: 'Boleto Bancário',
}

export function OrderConfirmationPage() {
  const { id } = useParams<{ id: string }>()
  const { data: order, isLoading } = useOrder(id || '')

  const handleCopyOrderNumber = () => {
    if (order?.order_number) {
      navigator.clipboard.writeText(order.order_number)
      toast.success('Número do pedido copiado!')
    }
  }

  if (isLoading) {
    return (
      <Container className="py-16">
        <div className="mx-auto max-w-2xl text-center">
          <Skeleton className="mx-auto mb-8 h-24 w-24 rounded-full" />
          <Skeleton className="mx-auto mb-4 h-8 w-64" />
          <Skeleton className="mx-auto mb-8 h-4 w-48" />
          <Skeleton className="h-64 rounded-lg" />
        </div>
      </Container>
    )
  }

  if (!order) {
    return (
      <Container className="py-16 text-center">
        <h1 className="mb-4 text-2xl font-bold">Pedido não encontrado</h1>
        <Button asChild>
          <Link to="/">Voltar ao início</Link>
        </Button>
      </Container>
    )
  }

  return (
    <Container className="py-16">
      <div className="mx-auto max-w-2xl">
        {/* Success Icon */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="mb-2 text-3xl font-bold">Pedido confirmado!</h1>
          <p className="text-muted-foreground">
            Obrigado por comprar conosco. Seu pedido foi recebido com sucesso.
          </p>
        </div>

        {/* Order Number */}
        <div className="mb-8 rounded-lg border bg-card p-6 text-center">
          <p className="text-sm text-muted-foreground">Número do pedido</p>
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="text-2xl font-bold">#{order.order_number}</span>
            <Button variant="ghost" size="icon" onClick={handleCopyOrderNumber}>
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Enviamos os detalhes do pedido para seu email
          </p>
        </div>

        {/* Order Details */}
        <div className="space-y-6">
          {/* Items */}
          <div className="rounded-lg border bg-card p-6">
            <h2 className="mb-4 flex items-center gap-2 font-semibold">
              <Package className="h-5 w-5" />
              Itens do Pedido
            </h2>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <img
                    src={item.product.images[0]?.thumbnail_url || '/placeholder.jpg'}
                    alt={item.product.name}
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Qtd: {item.quantity}
                    </p>
                  </div>
                  <p className="font-medium">{formatCurrency(item.total_price)}</p>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Frete</span>
                <span>
                  {order.shipping_cost === 0 ? 'Grátis' : formatCurrency(order.shipping_cost)}
                </span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Desconto</span>
                  <span>-{formatCurrency(order.discount)}</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Shipping */}
          <div className="rounded-lg border bg-card p-6">
            <h2 className="mb-4 flex items-center gap-2 font-semibold">
              <MapPin className="h-5 w-5" />
              Endereço de Entrega
            </h2>
            <address className="not-italic text-muted-foreground">
              {order.shipping_address.label && (
                <p className="font-medium text-foreground">{order.shipping_address.label}</p>
              )}
              <p>
                {order.shipping_address.street}, {order.shipping_address.number}
                {order.shipping_address.complement && ` - ${order.shipping_address.complement}`}
              </p>
              <p>
                {order.shipping_address.neighborhood} - {order.shipping_address.city}/{order.shipping_address.state}
              </p>
              <p>CEP: {order.shipping_address.zip_code}</p>
            </address>
          </div>

          {/* Payment */}
          <div className="rounded-lg border bg-card p-6">
            <h2 className="mb-4 flex items-center gap-2 font-semibold">
              <CreditCard className="h-5 w-5" />
              Forma de Pagamento
            </h2>
            <p className="text-muted-foreground">
              {paymentMethodLabels[order.payment.method]}
              {order.payment.installments && order.payment.installments > 1 && (
                <span> em {order.payment.installments}x</span>
              )}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link to={`/pedidos/${order.id}`}>
              Acompanhar pedido
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/">Continuar comprando</Link>
          </Button>
        </div>
      </div>
    </Container>
  )
}
