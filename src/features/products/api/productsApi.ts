// src/features/products/api/productsApi.ts

import api from '@/lib/api'
import { Product, Category } from '@/types/product'
import { PaginatedResponse, SearchParams } from '@/types/api'

export const productsApi = {
  // Listar produtos com paginação e filtros
  getProducts: async (params?: SearchParams): Promise<PaginatedResponse<Product>> => {
    const response = await api.get('/products', { params })
    return response.data
  },

  // Buscar produto por ID ou slug
  getProduct: async (idOrSlug: string): Promise<Product> => {
    const response = await api.get(`/products/${idOrSlug}`)
    return response.data
  },

  // Produtos em destaque
  getFeaturedProducts: async (): Promise<Product[]> => {
    const response = await api.get('/products/featured')
    return response.data
  },

  // Produtos relacionados
  getRelatedProducts: async (productId: string): Promise<Product[]> => {
    const response = await api.get(`/products/${productId}/related`)
    return response.data
  },

  // Buscar categorias
  getCategories: async (): Promise<Category[]> => {
    const response = await api.get('/categories')
    return response.data
  },

  // Buscar categoria por slug
  getCategory: async (slug: string): Promise<Category> => {
    const response = await api.get(`/categories/${slug}`)
    return response.data
  },

  // Produtos por categoria
  getProductsByCategory: async (
    categorySlug: string,
    params?: SearchParams
  ): Promise<PaginatedResponse<Product>> => {
    const response = await api.get(`/categories/${categorySlug}/products`, { params })
    return response.data
  },

  // Pesquisar produtos
  searchProducts: async (query: string, params?: SearchParams): Promise<PaginatedResponse<Product>> => {
    const response = await api.get('/products/search', {
      params: { query, ...params },
    })
    return response.data
  },
}
