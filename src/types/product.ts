// src/types/product.ts

export interface Product {
  id:  string
  name: string
  slug: string
  description: string
  price: number
  compare_at_price?: number
  images: ProductImage[]
  variants?:  ProductVariant[]
  category:  Category
  stock_quantity: number
  active: boolean
  created_at:  string
  updated_at: string
}

export interface ProductImage {
  id: string
  url:  string
  thumbnail_url: string
  alt_text?:  string
  position: number
}

export interface ProductVariant {
  id: string
  name: string
  attributes: Record<string, string>
  price_adjustment:  number
  stock_quantity: number
  sku: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
}