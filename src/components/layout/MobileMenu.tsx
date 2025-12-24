// src/components/layout/MobileMenu.tsx

import { Link } from 'react-router-dom'
import { X, ChevronRight, User, Heart, Package, LogOut, LogIn } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useUIStore } from '@/stores/uiStore'
import { useAuthStore } from '@/stores/authStore'
import { useCategories } from '@/features/products'

export function MobileMenu() {
  const { isMobileMenuOpen, closeMobileMenu } = useUIStore()
  const { isAuthenticated, user, logout } = useAuthStore()
  const { data: categoriesData } = useCategories()
  
  // Ensure categories is always an array
  const categories = Array.isArray(categoriesData) ? categoriesData : []

  const handleLogout = () => {
    logout()
    closeMobileMenu()
  }

  return (
    <Sheet open={isMobileMenuOpen} onOpenChange={closeMobileMenu}>
      <SheetContent side="left" className="w-[300px] sm:w-[400px]">
        <SheetHeader>
          <SheetTitle className="text-left">Menu</SheetTitle>
        </SheetHeader>

        <div className="mt-6 flex flex-col gap-4">
          {/* User section */}
          {isAuthenticated ? (
            <div className="flex items-center gap-3 rounded-lg bg-muted p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-medium">{user?.name}</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <Button asChild className="flex-1" onClick={closeMobileMenu}>
                <Link to="/login">
                  <LogIn className="mr-2 h-4 w-4" />
                  Entrar
                </Link>
              </Button>
              <Button asChild variant="outline" className="flex-1" onClick={closeMobileMenu}>
                <Link to="/cadastro">Criar conta</Link>
              </Button>
            </div>
          )}

          <Separator />

          {/* Navigation */}
          <nav className="flex flex-col gap-1">
            <Link
              to="/produtos"
              className="flex items-center justify-between rounded-lg p-3 hover:bg-muted"
              onClick={closeMobileMenu}
            >
              <span>Todos os Produtos</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              to="/ofertas"
              className="flex items-center justify-between rounded-lg p-3 hover:bg-muted"
              onClick={closeMobileMenu}
            >
              <span className="text-red-500 font-medium">Ofertas</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              to="/novidades"
              className="flex items-center justify-between rounded-lg p-3 hover:bg-muted"
              onClick={closeMobileMenu}
            >
              <span>Novidades</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </nav>

          <Separator />

          {/* Categories */}
          <div>
            <h3 className="mb-2 px-3 text-sm font-semibold text-muted-foreground">
              Categorias
            </h3>
            <nav className="flex flex-col gap-1">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/categoria/${category.slug}`}
                  className="flex items-center justify-between rounded-lg p-3 hover:bg-muted"
                  onClick={closeMobileMenu}
                >
                  <span>{category.name}</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              ))}
            </nav>
          </div>

          {isAuthenticated && (
            <>
              <Separator />

              {/* User menu */}
              <nav className="flex flex-col gap-1">
                <Link
                  to="/minha-conta"
                  className="flex items-center gap-3 rounded-lg p-3 hover:bg-muted"
                  onClick={closeMobileMenu}
                >
                  <User className="h-4 w-4" />
                  <span>Minha Conta</span>
                </Link>
                <Link
                  to="/meus-pedidos"
                  className="flex items-center gap-3 rounded-lg p-3 hover:bg-muted"
                  onClick={closeMobileMenu}
                >
                  <Package className="h-4 w-4" />
                  <span>Meus Pedidos</span>
                </Link>
                <Link
                  to="/favoritos"
                  className="flex items-center gap-3 rounded-lg p-3 hover:bg-muted"
                  onClick={closeMobileMenu}
                >
                  <Heart className="h-4 w-4" />
                  <span>Favoritos</span>
                </Link>
                <button
                  className="flex items-center gap-3 rounded-lg p-3 text-red-500 hover:bg-muted"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sair</span>
                </button>
              </nav>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
