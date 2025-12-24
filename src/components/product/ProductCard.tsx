// src/components/product/ProductCard.tsx

import { Link } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Product } from '@/types/product'
import { formatCurrency, cn } from '@/lib/utils'
import { useCart } from '@/features/cart'

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addItem } = useCart()
  
  const hasDiscount = product.compare_at_price && product.compare_at_price > product.price
  const discountPercentage = hasDiscount
    ? Math.round(((product.compare_at_price! - product.price) / product.compare_at_price!) * 100)
    : 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product, 1)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={cn('group overflow-hidden', className)}>
        <Link to={`/produto/${product.slug}`}>
          <div className="relative aspect-square overflow-hidden">
            <img
              src={product.images[0]?.url || '/placeholder.jpg'}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            
            {/* Badges */}
            <div className="absolute left-2 top-2 flex flex-col gap-1">
              {hasDiscount && (
                <Badge variant="destructive">-{discountPercentage}%</Badge>
              )}
              {product.stock_quantity <= 5 && product.stock_quantity > 0 && (
                <Badge variant="warning">Últimas unidades</Badge>
              )}
              {product.stock_quantity === 0 && (
                <Badge variant="secondary">Esgotado</Badge>
              )}
            </div>

            {/* Quick actions */}
            <div className="absolute right-2 top-2 flex flex-col gap-2 opacity-0 transition-opacity group-hover:opacity-100">
              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  // TODO: Add to wishlist
                }}
              >
                <Heart className="h-4 w-4" />
              </Button>
            </div>

            {/* Add to cart button */}
            <div className="absolute bottom-2 left-2 right-2 opacity-0 transition-opacity group-hover:opacity-100">
              <Button
                className="w-full"
                size="sm"
                onClick={handleAddToCart}
                disabled={product.stock_quantity === 0}
              >
                <ShoppingBag className="mr-2 h-4 w-4" />
                Adicionar
              </Button>
            </div>
          </div>

          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-1">
              {product.category.name}
            </p>
            <h3 className="font-medium line-clamp-2 mb-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold">
                {formatCurrency(product.price)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatCurrency(product.compare_at_price!)}
                </span>
              )}
            </div>
            {/* Installments */}
            <p className="text-xs text-muted-foreground mt-1">
              ou 10x de {formatCurrency(product.price / 10)} sem juros
            </p>
          </CardContent>
        </Link>
      </Card>
    </motion.div>
  )
}
