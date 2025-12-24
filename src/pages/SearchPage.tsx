// src/pages/SearchPage.tsx

import { useSearchParams, Link } from 'react-router-dom'
import { Search, Filter, X } from 'lucide-react'
import { Container } from '@/components/layout'
import { ProductGrid } from '@/components/product'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { useSearchProducts } from '@/features/products'
import { useDebounce } from '@/hooks'
import { useState, useEffect } from 'react'

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const [query, setQuery] = useState(initialQuery)
  const debouncedQuery = useDebounce(query, 500)

  const { data, isLoading, isFetching } = useSearchProducts(debouncedQuery)

  useEffect(() => {
    if (debouncedQuery) {
      setSearchParams({ q: debouncedQuery })
    } else {
      setSearchParams({})
    }
  }, [debouncedQuery, setSearchParams])

  const products = data?.data || []
  const hasResults = products.length > 0

  return (
    <Container className="py-8">
      {/* Search Header */}
      <div className="mb-8">
        <h1 className="mb-6 text-3xl font-bold">Buscar Produtos</h1>

        <div className="relative max-w-xl">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="O que você está procurando?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-12 pl-12 pr-12 text-lg"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {!debouncedQuery ? (
        <div className="py-16 text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-muted p-6">
              <Search className="h-12 w-12 text-muted-foreground" />
            </div>
          </div>
          <h2 className="mb-2 text-xl font-semibold">Comece a buscar</h2>
          <p className="text-muted-foreground">
            Digite o que você está procurando no campo acima.
          </p>

          {/* Popular Searches */}
          <div className="mt-8">
            <p className="mb-4 text-sm text-muted-foreground">Buscas populares:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {['Camiseta', 'Tênis', 'Calça', 'Vestido', 'Acessórios'].map((term) => (
                <Button
                  key={term}
                  variant="outline"
                  size="sm"
                  onClick={() => setQuery(term)}
                >
                  {term}
                </Button>
              ))}
            </div>
          </div>
        </div>
      ) : isLoading || isFetching ? (
        <div>
          <p className="mb-6 text-muted-foreground">
            Buscando por "{debouncedQuery}"...
          </p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        </div>
      ) : hasResults ? (
        <div>
          <p className="mb-6 text-muted-foreground">
            {data?.meta?.total_count || products.length} resultados para "{debouncedQuery}"
          </p>
          <ProductGrid products={products} />

          {/* Pagination */}
          {data?.meta && data.meta.total_pages > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: data.meta.total_pages }, (_, i) => i + 1).map(
                (page) => (
                  <Button
                    key={page}
                    variant={page === data.meta.current_page ? 'default' : 'outline'}
                    size="sm"
                  >
                    {page}
                  </Button>
                )
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="py-16 text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-muted p-6">
              <Filter className="h-12 w-12 text-muted-foreground" />
            </div>
          </div>
          <h2 className="mb-2 text-xl font-semibold">Nenhum resultado encontrado</h2>
          <p className="mb-4 text-muted-foreground">
            Não encontramos produtos para "{debouncedQuery}".
          </p>
          <p className="text-sm text-muted-foreground">Sugestões:</p>
          <ul className="mt-2 text-sm text-muted-foreground">
            <li>Verifique se há erros de digitação</li>
            <li>Tente usar termos mais genéricos</li>
            <li>Use palavras-chave diferentes</li>
          </ul>
          <Button className="mt-6" asChild>
            <Link to="/produtos">Ver todos os produtos</Link>
          </Button>
        </div>
      )}
    </Container>
  )
}
