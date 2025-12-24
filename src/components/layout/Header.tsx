// src/components/layout/Header.tsx

import { Link } from 'react-router-dom'
import { Search, ShoppingBag, User, Menu, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from './Container'
import { useCartStore } from '@/stores/cartStore'
import { useAuthStore } from '@/stores/authStore'
import { useUIStore } from '@/stores/uiStore'
import { cn } from '@/lib/utils'

export function Header() {
  const { cart, openCart } = useCartStore()
  const { isAuthenticated, user } = useAuthStore()
  const { openMobileMenu, openSearch } = useUIStore()
  
  const itemCount = cart.items.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container>
        <div className="flex h-16 items-center justify-between">
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={openMobileMenu}
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Menu</span>
          </Button>

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold">Eiche</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex lg:gap-6">
            <Link
              to="/produtos"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Produtos
            </Link>
            <Link
              to="/categorias"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Categorias
            </Link>
            <Link
              to="/ofertas"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Ofertas
            </Link>
            <Link
              to="/novidades"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Novidades
            </Link>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <Button variant="ghost" size="icon" onClick={openSearch}>
              <Search className="h-5 w-5" />
              <span className="sr-only">Pesquisar</span>
            </Button>

            {/* Wishlist */}
            <Button variant="ghost" size="icon" className="hidden sm:flex" asChild>
              <Link to="/favoritos">
                <Heart className="h-5 w-5" />
                <span className="sr-only">Favoritos</span>
              </Link>
            </Button>

            {/* User menu */}
            {isAuthenticated ? (
              <Button variant="ghost" size="icon" asChild>
                <Link to="/minha-conta">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Minha conta</span>
                </Link>
              </Button>
            ) : (
              <Button variant="ghost" size="sm" className="hidden sm:flex" asChild>
                <Link to="/login">Entrar</Link>
              </Button>
            )}

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={openCart}
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
              <span className="sr-only">Carrinho</span>
            </Button>
          </div>
        </div>
      </Container>
    </header>
  )
}
