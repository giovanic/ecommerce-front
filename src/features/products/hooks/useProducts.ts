// src/features/products/hooks/useProducts.ts

import { useQuery, useInfiniteQuery } from '@tanstack/react-query'
import { productsApi } from '../api/productsApi'
import { SearchParams } from '@/types/api'

export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (params?: SearchParams) => [...productKeys.lists(), params] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
  featured: () => [...productKeys.all, 'featured'] as const,
  related: (id: string) => [...productKeys.all, 'related', id] as const,
  categories: () => ['categories'] as const,
  category: (slug: string) => [...productKeys.categories(), slug] as const,
  byCategory: (slug: string, params?: SearchParams) =>
    [...productKeys.categories(), slug, 'products', params] as const,
  search: (query: string, params?: SearchParams) =>
    [...productKeys.all, 'search', query, params] as const,
}

// Hook para listar produtos
export function useProducts(params?: SearchParams) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => productsApi.getProducts(params),
  })
}

// Hook para produtos com infinite scroll
export function useInfiniteProducts(params?: Omit<SearchParams, 'page'>) {
  return useInfiniteQuery({
    queryKey: productKeys.list(params),
    queryFn: ({ pageParam = 1 }) =>
      productsApi.getProducts({ ...params, page: pageParam }),
    getNextPageParam: (lastPage) =>
      lastPage.meta.current_page < lastPage.meta.total_pages
        ? lastPage.meta.current_page + 1
        : undefined,
    initialPageParam: 1,
  })
}

// Hook para buscar um produto
export function useProduct(idOrSlug: string) {
  return useQuery({
    queryKey: productKeys.detail(idOrSlug),
    queryFn: () => productsApi.getProduct(idOrSlug),
    enabled: !!idOrSlug,
  })
}

// Hook para produtos em destaque
export function useFeaturedProducts() {
  return useQuery({
    queryKey: productKeys.featured(),
    queryFn: productsApi.getFeaturedProducts,
  })
}

// Hook para produtos relacionados
export function useRelatedProducts(productId: string) {
  return useQuery({
    queryKey: productKeys.related(productId),
    queryFn: () => productsApi.getRelatedProducts(productId),
    enabled: !!productId,
  })
}

// Hook para categorias
export function useCategories() {
  return useQuery({
    queryKey: productKeys.categories(),
    queryFn: productsApi.getCategories,
  })
}

// Hook para produtos por categoria
export function useProductsByCategory(categorySlug: string, params?: SearchParams) {
  return useQuery({
    queryKey: productKeys.byCategory(categorySlug, params),
    queryFn: () => productsApi.getProductsByCategory(categorySlug, params),
    enabled: !!categorySlug,
  })
}

// Hook para pesquisa
export function useSearchProducts(query: string, params?: SearchParams) {
  return useQuery({
    queryKey: productKeys.search(query, params),
    queryFn: () => productsApi.searchProducts(query, params),
    enabled: query.length >= 2,
  })
}
