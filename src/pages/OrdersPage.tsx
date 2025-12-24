// src/pages/OrdersPage.tsx

import { Link, Navigate } from 'react-router-dom'
import { Package, ChevronRight, Clock, Truck, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { Container } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuth } from '@/features/auth'
import { useOrders } from '@/features/checkout'
import { formatCurrency, cn } from '@/lib/utils'
import { OrderStatus } from '@/types/order'

const statusConfig: Record<OrderStatus, { label: string; icon: React.ElementType; variant: 'default' | 'secondary' | 'success' | 'warning' | 'destructive' }> = {
  pending: { label: 'Pendente', icon: Clock, variant: 'secondary' },
  awaiting_payment: { label: 'Aguardando Pagamento', icon: AlertCircle, variant: 'warning' },
  payment_confirmed: { label: 'Pagamento Confirmado', icon: CheckCircle, variant: 'success' },
  processing: { label: 'Processando', icon: Clock, variant: 'default' },
  shipped: { label: 'Enviado', icon: Truck, variant: 'default' },
  delivered: { label: 'Entregue', icon: CheckCircle, variant: 'success' },
  cancelled: { label: 'Cancelado', icon: XCircle, variant: 'destructive' },
  refunded: { label: 'Reembolsado', icon: XCircle, variant: 'secondary' },
}

export function OrdersPage() {
  const { isAuthenticated } = useAuth()
  const { data: orders, isLoading } = useOrders()

  if (!isAuthenticated) {
    return <Navigate to="/login?redirect=/pedidos" replace />
  }

  if (isLoading) {
    return (
      <Container className="py-8">
        <h1 className="mb-8 text-3xl font-bold">Meus Pedidos</h1>
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-lg" />
          ))}
        </div>
      </Container>
    )
  }

  if (!orders || orders.length === 0) {
    return (
      <Container className="py-16">
        <div className="mx-auto max-w-md text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-muted p-6">
              <Package className="h-12 w-12 text-muted-foreground" />
            </div>
          </div>
          <h1 className="mb-4 text-2xl font-bold">Nenhum pedido ainda</h1>
          <p className="mb-8 text-muted-foreground">
            Você ainda não fez nenhum pedido. Que tal explorar nossos produtos?
          </p>
          <Button size="lg" asChild>
            <Link to="/produtos">Ver produtos</Link>
          </Button>
        </div>
      </Container>
    )
  }

  return (
    <Container className="py-8">
      <h1 className="mb-8 text-3xl font-bold">Meus Pedidos</h1>

      <div className="space-y-4">
        {orders.map((order) => {
          const status = statusConfig[order.status]
          const StatusIcon = status.icon

          return (
            <Link
              key={order.id}
              to={`/pedidos/${order.id}`}
              className="block rounded-lg border bg-card p-6 transition-colors hover:border-primary"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="font-semibold">Pedido #{order.order_number}</h2>
                    <Badge variant={status.variant as any}>
                      <StatusIcon className="mr-1 h-3 w-3" />
                      {status.label}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Realizado em {new Date(order.created_at).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-lg font-semibold">{formatCurrency(order.total)}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.items.length} {order.items.length === 1 ? 'item' : 'itens'}
                  </p>
                </div>
              </div>

              {/* Order Items Preview */}
              <div className="mt-4 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {order.items.slice(0, 4).map((item, index) => (
                    <img
                      key={item.id}
                      src={item.product.images[0]?.thumbnail_url || '/placeholder.jpg'}
                      alt={item.product.name}
                      className={cn(
                        'h-12 w-12 rounded-lg border-2 border-background object-cover',
                        index > 0 && 'ml-[-12px]'
                      )}
                    />
                  ))}
                  {order.items.length > 4 && (
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-background bg-muted text-sm font-medium">
                      +{order.items.length - 4}
                    </div>
                  )}
                </div>

                <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
                  Ver detalhes
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </Container>
  )
}
