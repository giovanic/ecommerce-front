// src/pages/OrderDetailPage.tsx

import { useParams, Link, Navigate } from 'react-router-dom'
import {
  ArrowLeft,
  Package,
  MapPin,
  CreditCard,
  Truck,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Copy,
} from 'lucide-react'
import { Container } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuth } from '@/features/auth'
import { useOrder } from '@/features/checkout'
import { formatCurrency } from '@/lib/utils'
import { OrderStatus, PaymentMethod } from '@/types/order'
import toast from 'react-hot-toast'

const statusConfig: Record<OrderStatus, { label: string; icon: React.ElementType; color: string }> = {
  pending: { label: 'Pendente', icon: Clock, color: 'text-yellow-500' },
  awaiting_payment: { label: 'Aguardando Pagamento', icon: AlertCircle, color: 'text-orange-500' },
  payment_confirmed: { label: 'Pagamento Confirmado', icon: CheckCircle, color: 'text-green-500' },
  processing: { label: 'Processando', icon: Clock, color: 'text-blue-500' },
  shipped: { label: 'Enviado', icon: Truck, color: 'text-blue-500' },
  delivered: { label: 'Entregue', icon: CheckCircle, color: 'text-green-500' },
  cancelled: { label: 'Cancelado', icon: XCircle, color: 'text-red-500' },
  refunded: { label: 'Reembolsado', icon: XCircle, color: 'text-gray-500' },
}

const paymentMethodLabels: Record<PaymentMethod, string> = {
  credit_card: 'Cartão de Crédito',
  debit_card: 'Cartão de Débito',
  pix: 'PIX',
  boleto: 'Boleto Bancário',
}

export function OrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { isAuthenticated } = useAuth()
  const { data: order, isLoading } = useOrder(id || '')

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (isLoading) {
    return (
      <Container className="py-8">
        <Skeleton className="mb-4 h-8 w-48" />
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <Skeleton className="h-64 rounded-lg" />
            <Skeleton className="h-48 rounded-lg" />
          </div>
          <Skeleton className="h-80 rounded-lg" />
        </div>
      </Container>
    )
  }

  if (!order) {
    return (
      <Container className="py-16 text-center">
        <h1 className="mb-4 text-2xl font-bold">Pedido não encontrado</h1>
        <p className="mb-6 text-muted-foreground">
          O pedido que você está procurando não existe ou foi removido.
        </p>
        <Button asChild>
          <Link to="/pedidos">Ver meus pedidos</Link>
        </Button>
      </Container>
    )
  }

  const status = statusConfig[order.status]
  const StatusIcon = status.icon

  const handleCopyTrackingCode = () => {
    if (order.tracking_code) {
      navigator.clipboard.writeText(order.tracking_code)
      toast.success('Código de rastreio copiado!')
    }
  }

  return (
    <Container className="py-8">
      {/* Back link */}
      <Link
        to="/pedidos"
        className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Voltar para pedidos
      </Link>

      {/* Header */}
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Pedido #{order.order_number}</h1>
          <p className="mt-1 text-muted-foreground">
            Realizado em{' '}
            {new Date(order.created_at).toLocaleDateString('pt-BR', {
              day: '2-digit',
              month: 'long',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
        <Badge variant="outline" className={`${status.color} border-current`}>
          <StatusIcon className="mr-1 h-4 w-4" />
          {status.label}
        </Badge>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tracking */}
          {order.tracking_code && (
            <div className="rounded-lg border bg-card p-6">
              <h2 className="mb-4 flex items-center gap-2 font-semibold">
                <Truck className="h-5 w-5" />
                Rastreamento
              </h2>
              <div className="flex items-center gap-3">
                <code className="flex-1 rounded-md bg-muted px-4 py-2 text-sm">
                  {order.tracking_code}
                </code>
                <Button variant="outline" size="sm" onClick={handleCopyTrackingCode}>
                  <Copy className="mr-2 h-4 w-4" />
                  Copiar
                </Button>
              </div>
            </div>
          )}

          {/* Items */}
          <div className="rounded-lg border bg-card p-6">
            <h2 className="mb-4 flex items-center gap-2 font-semibold">
              <Package className="h-5 w-5" />
              Itens do Pedido
            </h2>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <Link to={`/produto/${item.product.slug}`}>
                    <img
                      src={item.product.images[0]?.thumbnail_url || '/placeholder.jpg'}
                      alt={item.product.name}
                      className="h-20 w-20 rounded-lg object-cover"
                    />
                  </Link>
                  <div className="flex-1">
                    <Link
                      to={`/produto/${item.product.slug}`}
                      className="font-medium hover:text-primary"
                    >
                      {item.product.name}
                    </Link>
                    {item.variant && (
                      <p className="text-sm text-muted-foreground">
                        {item.variant.name}
                      </p>
                    )}
                    <div className="mt-1 flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">
                        Qtd: {item.quantity} × {formatCurrency(item.unit_price)}
                      </p>
                      <p className="font-medium">{formatCurrency(item.total_price)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Address */}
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
        </div>

        {/* Sidebar - Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-lg border bg-card p-6">
            <h2 className="mb-4 font-semibold">Resumo do Pedido</h2>

            {/* Payment Method */}
            <div className="mb-4 flex items-center gap-2 text-sm">
              <CreditCard className="h-4 w-4 text-muted-foreground" />
              <span>{paymentMethodLabels[order.payment.method]}</span>
              {order.payment.installments && order.payment.installments > 1 && (
                <span className="text-muted-foreground">
                  ({order.payment.installments}x)
                </span>
              )}
            </div>

            <Separator className="my-4" />

            {/* Totals */}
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

            {/* Actions */}
            {order.status === 'delivered' && (
              <Button className="mt-6 w-full" variant="outline">
                Comprar novamente
              </Button>
            )}

            {order.status === 'awaiting_payment' && (
              <Button className="mt-6 w-full">Continuar pagamento</Button>
            )}

            <Button variant="ghost" className="mt-2 w-full" asChild>
              <Link to="/ajuda">Precisa de ajuda?</Link>
            </Button>
          </div>
        </div>
      </div>
    </Container>
  )
}
