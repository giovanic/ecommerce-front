// src/components/cart/CartDrawer.tsx

import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { CartItem } from './CartItem'
import { CartSummary } from './CartSummary'
import { useCart } from '@/features/cart'

export function CartDrawer() {
  const navigate = useNavigate()
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    itemCount,
  } = useCart()

  const handleCheckout = () => {
    closeCart()
    navigate('/checkout')
  }

  return (
    <Sheet open={isCartOpen} onOpenChange={closeCart}>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Carrinho ({itemCount})
          </SheetTitle>
        </SheetHeader>

        {cart.items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4">
            <div className="rounded-full bg-muted p-6">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <div className="text-center">
              <h3 className="font-semibold">Seu carrinho está vazio</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Adicione produtos para continuar comprando
              </p>
            </div>
            <Button asChild onClick={closeCart}>
              <Link to="/produtos">Ver Produtos</Link>
            </Button>
          </div>
        ) : (
          <>
            {/* Cart items */}
            <div className="flex-1 overflow-y-auto -mx-6 px-6">
              <div className="divide-y">
                {cart.items.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </div>
            </div>

            <Separator className="my-4" />

            {/* Summary */}
            <CartSummary
              subtotal={cart.subtotal}
              total={cart.total}
              onCheckout={handleCheckout}
            />

            {/* Continue shopping */}
            <Button variant="ghost" className="mt-2" onClick={closeCart}>
              Continuar Comprando
            </Button>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
