// src/components/layout/Layout.tsx

import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { MobileMenu } from './MobileMenu'
import { SearchModal } from './SearchModal'
import { CartDrawer } from '@/components/cart/CartDrawer'

interface LayoutProps {
  children?: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {children || <Outlet />}
      </main>
      <Footer />
      
      {/* Global modals/drawers */}
      <MobileMenu />
      <SearchModal />
      <CartDrawer />
    </div>
  )
}
