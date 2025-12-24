// src/components/product/ProductGrid.tsx

import { Product } from '@/types/product'
import { ProductCard } from './ProductCard'
import { ProductCardSkeleton } from './ProductCardSkeleton'
import { cn } from '@/lib/utils'

interface ProductGridProps {
  products: Product[]
  isLoading?: boolean
  skeletonCount?: number
  className?: string
  columns?: 2 | 3 | 4 | 5
}

const columnClasses = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5',
}

export function ProductGrid({
  products = [],
  isLoading = false,
  skeletonCount = 8,
  className,
  columns = 4,
}: ProductGridProps) {
  // Ensure products is always an array
  const productList = Array.isArray(products) ? products : []

  if (isLoading) {
    return (
      <div className={cn('grid gap-4 md:gap-6', columnClasses[columns], className)}>
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    )
  }

  if (productList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-lg text-muted-foreground">Nenhum produto encontrado</p>
      </div>
    )
  }

  return (
    <div className={cn('grid gap-4 md:gap-6', columnClasses[columns], className)}>
      {productList.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
