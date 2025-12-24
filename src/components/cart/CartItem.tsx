// src/components/cart/CartItem.tsx

import { Link } from 'react-router-dom'
import { Minus, Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CartItem as CartItemType } from '@/types/cart'
import { formatCurrency } from '@/lib/utils'

interface CartItemProps {
  item: CartItemType
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onRemove: (itemId: string, productName: string) => void
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const { product, variant, quantity } = item
  const price = product.price + (variant?.price_adjustment || 0)
  const total = price * quantity

  return (
    <div className="flex gap-4 py-4">
      {/* Image */}
      <Link
        to={`/produto/${product.slug}`}
        className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-muted"
      >
        <img
          src={product.images[0]?.thumbnail_url || '/placeholder.jpg'}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col">
        <div className="flex justify-between">
          <div className="flex-1">
            <Link
              to={`/produto/${product.slug}`}
              className="font-medium line-clamp-2 hover:text-primary transition-colors"
            >
              {product.name}
            </Link>
            {variant && (
              <p className="text-sm text-muted-foreground mt-0.5">
                {variant.name}
              </p>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 -mr-2 text-muted-foreground hover:text-destructive"
            onClick={() => onRemove(item.id, product.name)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-auto flex items-center justify-between">
          {/* Quantity */}
          <div className="flex items-center border rounded-md">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onUpdateQuantity(item.id, quantity - 1)}
              disabled={quantity <= 1}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-8 text-center text-sm">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onUpdateQuantity(item.id, quantity + 1)}
              disabled={quantity >= product.stock_quantity}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="font-semibold">{formatCurrency(total)}</p>
            {quantity > 1 && (
              <p className="text-xs text-muted-foreground">
                {formatCurrency(price)} cada
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
