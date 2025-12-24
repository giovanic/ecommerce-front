// src/pages/ProductDetailPage.tsx

import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ChevronRight, Minus, Plus, ShoppingBag, Heart, Share2, Truck, Shield, RotateCcw } from 'lucide-react'
import { Container } from '@/components/layout'
import { ProductGallery, RelatedProducts } from '@/components/product'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { useProduct } from '@/features/products'
import { useCart } from '@/features/cart'
import { formatCurrency, cn } from '@/lib/utils'
import toast from 'react-hot-toast'

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { data: product, isLoading, error } = useProduct(slug || '')
  const { addItem } = useCart()
  
  const [quantity, setQuantity] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null)

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, Math.min(prev + delta, product?.stock_quantity || 1)))
  }

  const handleAddToCart = () => {
    if (!product) return
    
    const variant = product.variants?.find((v) => v.id === selectedVariant)
    addItem(product, quantity, variant)
    toast.success(`${product.name} adicionado ao carrinho!`)
  }

  if (isLoading) {
    return (
      <Container className="py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <Skeleton className="aspect-square rounded-lg" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </Container>
    )
  }

  if (error || !product) {
    return (
      <Container className="py-16 text-center">
        <h1 className="mb-4 text-2xl font-bold">Produto não encontrado</h1>
        <p className="mb-6 text-muted-foreground">
          O produto que você está procurando não existe ou foi removido.
        </p>
        <Button asChild>
          <Link to="/produtos">Ver todos os produtos</Link>
        </Button>
      </Container>
    )
  }

  const hasDiscount = product.compare_at_price && product.compare_at_price > product.price
  const discountPercentage = hasDiscount
    ? Math.round(((product.compare_at_price! - product.price) / product.compare_at_price!) * 100)
    : 0
  const currentVariant = product.variants?.find((v) => v.id === selectedVariant)
  const finalPrice = product.price + (currentVariant?.price_adjustment || 0)

  return (
    <div>
      <Container className="py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Início
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/produtos" className="hover:text-foreground">
            Produtos
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link to={`/categoria/${product.category.slug}`} className="hover:text-foreground">
            {product.category.name}
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Product Gallery */}
          <ProductGallery images={product.images} productName={product.name} />

          {/* Product Info */}
          <div className="space-y-6">
            {/* Category & Stock */}
            <div className="flex items-center gap-2">
              <Badge variant="outline">{product.category.name}</Badge>
              {product.stock_quantity <= 5 && product.stock_quantity > 0 && (
                <Badge variant="warning">Últimas {product.stock_quantity} unidades</Badge>
              )}
              {product.stock_quantity === 0 && (
                <Badge variant="destructive">Esgotado</Badge>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold">{product.name}</h1>

            {/* Price */}
            <div className="space-y-1">
              {hasDiscount && (
                <p className="text-lg text-muted-foreground line-through">
                  {formatCurrency(product.compare_at_price!)}
                </p>
              )}
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-primary">
                  {formatCurrency(finalPrice)}
                </span>
                {hasDiscount && (
                  <Badge variant="destructive">-{discountPercentage}%</Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                ou 12x de {formatCurrency(finalPrice / 12)} sem juros
              </p>
            </div>

            <Separator />

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-3">
                <Label className="text-base font-medium">Variação</Label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant.id)}
                      className={cn(
                        'rounded-md border px-4 py-2 text-sm transition-colors',
                        selectedVariant === variant.id
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'hover:border-primary'
                      )}
                      disabled={variant.stock_quantity === 0}
                    >
                      {variant.name}
                      {variant.stock_quantity === 0 && ' (Esgotado)'}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Quantidade</Label>
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-md border">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stock_quantity}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.stock_quantity} disponíveis
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={product.stock_quantity === 0}
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                Adicionar ao carrinho
              </Button>
              <Button variant="outline" size="lg">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            <Separator />

            {/* Features */}
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center gap-2 rounded-lg border p-4 text-center">
                <Truck className="h-6 w-6 text-primary" />
                <span className="text-xs">Frete Grátis</span>
              </div>
              <div className="flex flex-col items-center gap-2 rounded-lg border p-4 text-center">
                <Shield className="h-6 w-6 text-primary" />
                <span className="text-xs">Compra Segura</span>
              </div>
              <div className="flex flex-col items-center gap-2 rounded-lg border p-4 text-center">
                <RotateCcw className="h-6 w-6 text-primary" />
                <span className="text-xs">Troca Grátis</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Descrição</h3>
              <p className="text-muted-foreground whitespace-pre-line">
                {product.description}
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <RelatedProducts productId={product.id} />
        </div>
      </Container>
    </div>
  )
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <label className={cn('block', className)}>{children}</label>
}
