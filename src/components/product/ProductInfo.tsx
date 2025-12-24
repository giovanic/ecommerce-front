// src/components/product/ProductInfo.tsx

import { useState } from 'react'
import { ShoppingBag, Heart, Share2, Truck, Shield, RefreshCw, Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Product, ProductVariant } from '@/types/product'
import { formatCurrency } from '@/lib/utils'
import { useCart } from '@/features/cart'

interface ProductInfoProps {
  product: Product
}

export function ProductInfo({ product }: ProductInfoProps) {
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants?.[0]
  )

  const hasDiscount = product.compare_at_price && product.compare_at_price > product.price
  const discountPercentage = hasDiscount
    ? Math.round(((product.compare_at_price! - product.price) / product.compare_at_price!) * 100)
    : 0

  const currentPrice = product.price + (selectedVariant?.price_adjustment || 0)
  const currentStock = selectedVariant?.stock_quantity ?? product.stock_quantity
  const isOutOfStock = currentStock === 0

  const handleAddToCart = () => {
    addItem(product, quantity, selectedVariant)
    setQuantity(1)
  }

  const incrementQuantity = () => {
    if (quantity < currentStock) {
      setQuantity((q) => q + 1)
    }
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity((q) => q - 1)
    }
  }

  return (
    <div className="space-y-6">
      {/* Category & badges */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">{product.category.name}</span>
        {hasDiscount && (
          <Badge variant="destructive">-{discountPercentage}%</Badge>
        )}
      </div>

      {/* Product name */}
      <h1 className="text-2xl font-bold md:text-3xl">{product.name}</h1>

      {/* Price */}
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-primary">
            {formatCurrency(currentPrice)}
          </span>
          {hasDiscount && (
            <span className="text-lg text-muted-foreground line-through">
              {formatCurrency(product.compare_at_price!)}
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          ou 10x de {formatCurrency(currentPrice / 10)} sem juros no cartão
        </p>
        <p className="text-sm text-green-600 font-medium">
          {formatCurrency(currentPrice * 0.95)} à vista no PIX (5% de desconto)
        </p>
      </div>

      <Separator />

      {/* Variants */}
      {product.variants && product.variants.length > 0 && (
        <div className="space-y-3">
          <label className="text-sm font-medium">Variação</label>
          <Select
            value={selectedVariant?.id}
            onValueChange={(value) => {
              const variant = product.variants?.find((v) => v.id === value)
              setSelectedVariant(variant)
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione uma variação" />
            </SelectTrigger>
            <SelectContent>
              {product.variants.map((variant) => (
                <SelectItem key={variant.id} value={variant.id}>
                  {variant.name}
                  {variant.price_adjustment !== 0 && (
                    <span className="ml-2 text-muted-foreground">
                      ({variant.price_adjustment > 0 ? '+' : ''}
                      {formatCurrency(variant.price_adjustment)})
                    </span>
                  )}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Quantity */}
      <div className="space-y-3">
        <label className="text-sm font-medium">Quantidade</label>
        <div className="flex items-center gap-3">
          <div className="flex items-center border rounded-md">
            <Button
              variant="ghost"
              size="icon"
              onClick={decrementQuantity}
              disabled={quantity <= 1}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-12 text-center font-medium">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={incrementQuantity}
              disabled={quantity >= currentStock}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <span className="text-sm text-muted-foreground">
            {currentStock} disponíveis
          </span>
        </div>
      </div>

      {/* Add to cart */}
      <div className="flex gap-3">
        <Button
          size="lg"
          className="flex-1"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
        >
          <ShoppingBag className="mr-2 h-5 w-5" />
          {isOutOfStock ? 'Produto Esgotado' : 'Adicionar ao Carrinho'}
        </Button>
        <Button size="lg" variant="outline">
          <Heart className="h-5 w-5" />
        </Button>
        <Button size="lg" variant="outline">
          <Share2 className="h-5 w-5" />
        </Button>
      </div>

      <Separator />

      {/* Benefits */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-primary/10 p-2">
            <Truck className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium">Frete Grátis</p>
            <p className="text-xs text-muted-foreground">Acima de R$ 199</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-primary/10 p-2">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium">Compra Segura</p>
            <p className="text-xs text-muted-foreground">Site protegido</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-primary/10 p-2">
            <RefreshCw className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium">Troca Grátis</p>
            <p className="text-xs text-muted-foreground">Em até 30 dias</p>
          </div>
        </div>
      </div>

      <Separator />

      {/* Description */}
      <div className="space-y-3">
        <h2 className="font-semibold">Descrição</h2>
        <div 
          className="prose prose-sm max-w-none text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: product.description }}
        />
      </div>
    </div>
  )
}
