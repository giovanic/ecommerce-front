// src/pages/CategoryPage.tsx

import { useParams, Link } from 'react-router-dom'
import { ChevronRight, Filter, SlidersHorizontal } from 'lucide-react'
import { Container } from '@/components/layout'
import { ProductGrid } from '@/components/product'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useProductsByCategory, useCategories } from '@/features/products'
import { useState } from 'react'

type SortOption = 'newest' | 'price_asc' | 'price_desc' | 'name'

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>()
  const [sort, setSort] = useState<SortOption>('newest')

  // Map sort option to API params
  const getSortParams = () => {
    switch (sort) {
      case 'price_asc':
        return { sort_by: 'price' as const, sort_order: 'asc' as const }
      case 'price_desc':
        return { sort_by: 'price' as const, sort_order: 'desc' as const }
      case 'name':
        return { sort_by: 'name' as const, sort_order: 'asc' as const }
      default:
        return { sort_by: 'created_at' as const, sort_order: 'desc' as const }
    }
  }

  const { data: productsData, isLoading: isLoadingProducts } = useProductsByCategory(
    slug || '',
    getSortParams()
  )
  const { data: categories, isLoading: isLoadingCategories } = useCategories()

  const category = categories?.find((c) => c.slug === slug)
  const products = productsData?.data || []

  if (isLoadingCategories) {
    return (
      <Container className="py-8">
        <Skeleton className="mb-4 h-8 w-48" />
        <Skeleton className="mb-8 h-4 w-96" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-square rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      </Container>
    )
  }

  if (!category) {
    return (
      <Container className="py-16 text-center">
        <h1 className="mb-4 text-2xl font-bold">Categoria não encontrada</h1>
        <p className="mb-6 text-muted-foreground">
          A categoria que você está procurando não existe.
        </p>
        <Button asChild>
          <Link to="/produtos">Ver todos os produtos</Link>
        </Button>
      </Container>
    )
  }

  return (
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
        <span className="text-foreground">{category.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{category.name}</h1>
        {category.description && (
          <p className="mt-2 text-muted-foreground">{category.description}</p>
        )}
        <p className="mt-2 text-sm text-muted-foreground">
          {productsData?.meta?.total_count || 0} produtos encontrados
        </p>
      </div>

      {/* Toolbar */}
      <div className="mb-6 flex items-center justify-between">
        <Button variant="outline" className="lg:hidden">
          <Filter className="mr-2 h-4 w-4" />
          Filtros
        </Button>

        <div className="ml-auto">
          <Select value={sort} onValueChange={(value: SortOption) => setSort(value)}>
            <SelectTrigger className="w-[180px]">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Ordenar" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Mais recentes</SelectItem>
              <SelectItem value="price_asc">Menor preço</SelectItem>
              <SelectItem value="price_desc">Maior preço</SelectItem>
              <SelectItem value="name">Nome A-Z</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Subcategories */}
      {/* TODO: Add subcategories if available */}

      {/* Products */}
      {isLoadingProducts ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-square rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="py-16 text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-muted p-6">
              <Filter className="h-12 w-12 text-muted-foreground" />
            </div>
          </div>
          <h3 className="mb-2 text-lg font-semibold">Nenhum produto encontrado</h3>
          <p className="mb-4 text-muted-foreground">
            Não há produtos nesta categoria no momento.
          </p>
          <Button asChild>
            <Link to="/produtos">Ver todos os produtos</Link>
          </Button>
        </div>
      ) : (
        <ProductGrid products={products} />
      )}

      {/* Pagination */}
      {productsData?.meta && productsData.meta.total_pages > 1 && (
        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: productsData.meta.total_pages }, (_, i) => i + 1).map(
            (page) => (
              <Button
                key={page}
                variant={page === productsData.meta.current_page ? 'default' : 'outline'}
                size="sm"
              >
                {page}
              </Button>
            )
          )}
        </div>
      )}
    </Container>
  )
}
