// src/components/product/RelatedProducts.tsx

import { Container } from '@/components/layout/Container'
import { ProductGrid } from './ProductGrid'
import { useRelatedProducts } from '@/features/products'

interface RelatedProductsProps {
  productId: string
}

export function RelatedProducts({ productId }: RelatedProductsProps) {
  const { data: products = [], isLoading } = useRelatedProducts(productId)

  if (!isLoading && products.length === 0) {
    return null
  }

  return (
    <section className="py-12">
      <Container>
        <h2 className="text-2xl font-bold mb-6">Produtos Relacionados</h2>
        <ProductGrid
          products={products}
          isLoading={isLoading}
          skeletonCount={4}
          columns={4}
        />
      </Container>
    </section>
  )
}
