// src/routes/index.tsx

import { createBrowserRouter, Navigate } from 'react-router-dom'
import { Layout } from '@/components/layout'
import {
  HomePage,
  ProductsPage,
  ProductDetailPage,
  CartPage,
  CheckoutPage,
  LoginPage,
  RegisterPage,
  ForgotPasswordPage,
  ProfilePage,
  OrdersPage,
  OrderDetailPage,
  AddressesPage,
  NotFoundPage,
  OrderConfirmationPage,
  CategoryPage,
  SearchPage,
} from '@/pages'
import { useAuthStore } from '@/stores/authStore'

// Protected Route wrapper component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  return <>{children}</>
}

// Guest Route wrapper (redirects authenticated users)
function GuestRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  
  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }
  
  return <>{children}</>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFoundPage />,
    children: [
      // Public routes
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'produtos',
        element: <ProductsPage />,
      },
      {
        path: 'produto/:slug',
        element: <ProductDetailPage />,
      },
      {
        path: 'categoria/:slug',
        element: <CategoryPage />,
      },
      {
        path: 'busca',
        element: <SearchPage />,
      },
      {
        path: 'carrinho',
        element: <CartPage />,
      },

      // Auth routes (guest only)
      {
        path: 'login',
        element: (
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        ),
      },
      {
        path: 'cadastro',
        element: (
          <GuestRoute>
            <RegisterPage />
          </GuestRoute>
        ),
      },
      {
        path: 'esqueci-senha',
        element: (
          <GuestRoute>
            <ForgotPasswordPage />
          </GuestRoute>
        ),
      },

      // Protected routes (authenticated only)
      {
        path: 'checkout',
        element: (
          <ProtectedRoute>
            <CheckoutPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'perfil',
        element: (
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'pedidos',
        element: (
          <ProtectedRoute>
            <OrdersPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'pedidos/:id',
        element: (
          <ProtectedRoute>
            <OrderDetailPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'pedido/:id/confirmacao',
        element: (
          <ProtectedRoute>
            <OrderConfirmationPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'enderecos',
        element: (
          <ProtectedRoute>
            <AddressesPage />
          </ProtectedRoute>
        ),
      },

      // Fallback
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])

export default router
