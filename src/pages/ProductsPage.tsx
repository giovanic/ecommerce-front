// src/pages/ProductsPage.tsx

import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Filter, SlidersHorizontal, Grid, List, X } from 'lucide-react'
import { Container } from '@/components/layout'
import { ProductGrid } from '@/components/product'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { useProducts, useCategories } from '@/features/products'
import { useDebounce } from '@/hooks'

type SortOption = 'newest' | 'price_asc' | 'price_desc' | 'name'

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Filter states
  const [search, setSearch] = useState(searchParams.get('q') || '')
  const [category, setCategory] = useState(searchParams.get('categoria') || 'all')
  const [priceMin, setPriceMin] = useState(searchParams.get('preco_min') || '')
  const [priceMax, setPriceMax] = useState(searchParams.get('preco_max') || '')
  const [sort, setSort] = useState<SortOption>(
    (searchParams.get('ordem') as SortOption) || 'newest'
  )

  const debouncedSearch = useDebounce(search, 500)

  // Build query params
  const queryParams = useMemo(() => {
    const params: Record<string, string | number> = {}
    if (debouncedSearch) params.search = debouncedSearch
    if (category && category !== 'all') params.category = category
    if (priceMin) params.price_min = Number(priceMin)
    if (priceMax) params.price_max = Number(priceMax)
    if (sort) params.sort = sort
    return params
  }, [debouncedSearch, category, priceMin, priceMax, sort])

  const { data, isLoading } = useProducts(queryParams)
  const { data: categoriesData } = useCategories()
  
  // Ensure categories is always an array
  const categories = Array.isArray(categoriesData) ? categoriesData : []

  // Active filters count
  const activeFiltersCount = [category !== 'all' ? category : '', priceMin, priceMax].filter(Boolean).length

  const clearFilters = () => {
    setCategory('all')
    setPriceMin('')
    setPriceMax('')
    setSearchParams({})
  }

  const applyFilters = () => {
    const params = new URLSearchParams()
    if (search) params.set('q', search)
    if (category && category !== 'all') params.set('categoria', category)
    if (priceMin) params.set('preco_min', priceMin)
    if (priceMax) params.set('preco_max', priceMax)
    if (sort !== 'newest') params.set('ordem', sort)
    setSearchParams(params)
    setIsFilterOpen(false)
  }

  const FiltersContent = () => (
    <div className="space-y-6">
      {/* Category */}
      <div className="space-y-2">
        <Label>Categoria</Label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger>
            <SelectValue placeholder="Todas as categorias" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as categorias</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.slug}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div className="space-y-2">
        <Label>Faixa de Preço</Label>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            placeholder="Mín"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
            className="w-full"
          />
          <span className="text-muted-foreground">-</span>
          <Input
            type="number"
            placeholder="Máx"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            className="w-full"
          />
        </div>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" onClick={clearFilters} className="flex-1">
          Limpar
        </Button>
        <Button onClick={applyFilters} className="flex-1">
          Aplicar
        </Button>
      </div>
    </div>
  )

  return (
    <Container className="py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Produtos</h1>
        <p className="mt-2 text-muted-foreground">
          {data?.meta?.total_count
            ? `${data.meta.total_count} produtos encontrados`
            : 'Explore nossa coleção de produtos'}
        </p>
      </div>

      {/* Toolbar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Input
              placeholder="Buscar produtos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pr-10"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Mobile Filter Button */}
          <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden">
                <Filter className="mr-2 h-4 w-4" />
                Filtros
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Filtros</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FiltersContent />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Sort & View Toggle */}
        <div className="flex items-center gap-4">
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

          <div className="hidden items-center gap-1 rounded-md border p-1 sm:flex">
            <Button
              variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'secondary' : 'ghost'}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Active Filters */}
      {activeFiltersCount > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Filtros ativos:</span>
          {category && (
            <Badge variant="secondary">
              {categories?.find((c) => c.slug === category)?.name || category}
              <button
                onClick={() => setCategory('')}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {(priceMin || priceMax) && (
            <Badge variant="secondary">
              Preço: R$ {priceMin || '0'} - R$ {priceMax || '∞'}
              <button
                onClick={() => {
                  setPriceMin('')
                  setPriceMax('')
                }}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Limpar todos
          </Button>
        </div>
      )}

      {/* Main Content */}
      <div className="flex gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 rounded-lg border bg-card p-6">
            <h3 className="mb-4 font-semibold flex items-center">
              <Filter className="mr-2 h-4 w-4" />
              Filtros
            </h3>
            <FiltersContent />
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-square rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : data?.data?.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 rounded-full bg-muted p-6">
                <Filter className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">Nenhum produto encontrado</h3>
              <p className="mb-4 text-muted-foreground">
                Tente ajustar os filtros ou buscar por outro termo.
              </p>
              <Button variant="outline" onClick={clearFilters}>
                Limpar filtros
              </Button>
            </div>
          ) : (
            <ProductGrid products={data?.data || []} />
          )}

          {/* Pagination */}
          {data?.meta && data.meta.total_pages > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: data.meta.total_pages }, (_, i) => i + 1).map(
                (page) => (
                  <Button
                    key={page}
                    variant={page === data.meta.current_page ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => {
                      const params = new URLSearchParams(searchParams)
                      params.set('pagina', String(page))
                      setSearchParams(params)
                    }}
                  >
                    {page}
                  </Button>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </Container>
  )
}
