// src/components/layout/SearchModal.tsx

import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, Loader2 } from 'lucide-react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useUIStore } from '@/stores/uiStore'
import { useSearchProducts } from '@/features/products'
import { formatCurrency } from '@/lib/utils'
import { useDebounce } from '@/hooks/useDebounce'

export function SearchModal() {
  const navigate = useNavigate()
  const { isSearchOpen, closeSearch } = useUIStore()
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 300)
  
  const { data: searchResults, isLoading } = useSearchProducts(debouncedQuery)

  const handleProductClick = (slug: string) => {
    navigate(`/produto/${slug}`)
    closeSearch()
    setQuery('')
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/busca?q=${encodeURIComponent(query)}`)
      closeSearch()
      setQuery('')
    }
  }

  // Reset on close
  useEffect(() => {
    if (!isSearchOpen) {
      setQuery('')
    }
  }, [isSearchOpen])

  return (
    <Dialog open={isSearchOpen} onOpenChange={closeSearch}>
      <DialogContent className="top-[10%] translate-y-0 sm:max-w-2xl">
        <form onSubmit={handleSearch} className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="O que você está procurando?"
            className="pl-10 pr-10 h-12 text-lg"
            autoFocus
          />
          {query && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2"
              onClick={() => setQuery('')}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </form>

        {/* Results */}
        {debouncedQuery.length >= 2 && (
          <div className="mt-4 max-h-[60vh] overflow-y-auto">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : searchResults?.data && searchResults.data.length > 0 ? (
              <div className="space-y-2">
                {searchResults.data.slice(0, 6).map((product) => (
                  <button
                    key={product.id}
                    onClick={() => handleProductClick(product.slug)}
                    className="flex w-full items-center gap-4 rounded-lg p-3 text-left hover:bg-muted"
                  >
                    <img
                      src={product.images[0]?.thumbnail_url || '/placeholder.jpg'}
                      alt={product.name}
                      className="h-16 w-16 rounded-md object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium line-clamp-1">{product.name}</p>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {product.category.name}
                      </p>
                      <p className="font-semibold text-primary">
                        {formatCurrency(product.price)}
                      </p>
                    </div>
                  </button>
                ))}
                {searchResults.meta.total_count > 6 && (
                  <Button
                    variant="ghost"
                    className="w-full"
                    onClick={() => {
                      navigate(`/busca?q=${encodeURIComponent(query)}`)
                      closeSearch()
                      setQuery('')
                    }}
                  >
                    Ver todos os {searchResults.meta.total_count} resultados
                  </Button>
                )}
              </div>
            ) : (
              <div className="py-8 text-center text-muted-foreground">
                Nenhum produto encontrado para "{debouncedQuery}"
              </div>
            )}
          </div>
        )}

        {/* Quick links when empty */}
        {!query && (
          <div className="mt-4">
            <p className="mb-3 text-sm font-medium text-muted-foreground">
              Buscas populares
            </p>
            <div className="flex flex-wrap gap-2">
              {['Camisetas', 'Tênis', 'Calças', 'Acessórios'].map((term) => (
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
        )}
      </DialogContent>
    </Dialog>
  )
}
