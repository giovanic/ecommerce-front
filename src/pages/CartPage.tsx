// src/pages/CartPage.tsx

import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowLeft, Trash2, Plus, Minus } from 'lucide-react'
import { Container } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useCartStore } from '@/stores/cartStore'
import { formatCurrency } from '@/lib/utils'

export function CartPage() {
  const { cart, removeItem, updateQuantity, clearCart } = useCartStore()

  if (cart.items.length === 0) {
    return (
      <Container className="py-16">
        <div className="mx-auto max-w-md text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-muted p-6">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
          </div>
          <h1 className="mb-4 text-2xl font-bold">Seu carrinho está vazio</h1>
          <p className="mb-8 text-muted-foreground">
            Parece que você ainda não adicionou nenhum produto ao carrinho.
          </p>
          <Button size="lg" asChild>
            <Link to="/produtos">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Continuar comprando
            </Link>
          </Button>
        </div>
      </Container>
    )
  }

  return (
    <Container className="py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Carrinho de Compras</h1>
        <Button variant="ghost" size="sm" onClick={clearCart} className="text-destructive">
          <Trash2 className="mr-2 h-4 w-4" />
          Limpar carrinho
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="rounded-lg border bg-card">
            {cart.items.map((item, index) => {
              const price = item.product.price + (item.variant?.price_adjustment || 0)
              const total = price * item.quantity

              return (
                <div key={item.id}>
                  {index > 0 && <Separator />}
                  <div className="flex gap-4 p-4 sm:p-6">
                    {/* Product Image */}
                    <Link
                      to={`/produto/${item.product.slug}`}
                      className="shrink-0"
                    >
                      <img
                        src={item.product.images[0]?.thumbnail_url || '/placeholder.jpg'}
                        alt={item.product.name}
                        className="h-24 w-24 rounded-lg object-cover sm:h-32 sm:w-32"
                      />
                    </Link>

                    {/* Product Details */}
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div>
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
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.id)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="mt-auto flex items-end justify-between pt-4">
                        {/* Quantity */}
                        <div className="flex items-center rounded-md border">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-10 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.product.stock_quantity}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">
                            {formatCurrency(price)} cada
                          </p>
                          <p className="font-semibold">
                            {formatCurrency(total)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Continue Shopping */}
          <div className="mt-6">
            <Button variant="outline" asChild>
              <Link to="/produtos">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Continuar comprando
              </Link>
            </Button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-lg border bg-card p-6">
            <h2 className="mb-4 text-lg font-semibold">Resumo do Pedido</h2>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Subtotal ({cart.items.reduce((acc, item) => acc + item.quantity, 0)} itens)
                </span>
                <span>{formatCurrency(cart.subtotal)}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Frete</span>
                <span className="text-muted-foreground">Calculado no checkout</span>
              </div>

              <Separator />

              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>{formatCurrency(cart.total)}</span>
              </div>
            </div>

            <Button size="lg" className="mt-6 w-full" asChild>
              <Link to="/checkout">Finalizar Compra</Link>
            </Button>

            {/* Security Info */}
            <p className="mt-4 text-center text-xs text-muted-foreground">
              🔒 Pagamento 100% seguro
            </p>
          </div>
        </div>
      </div>
    </Container>
  )
}
