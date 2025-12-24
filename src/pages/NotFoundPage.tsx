// src/pages/NotFoundPage.tsx

import { Link } from 'react-router-dom'
import { Home, ArrowLeft, Search } from 'lucide-react'
import { Container } from '@/components/layout'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-md text-center">
        <div className="mb-8">
          <span className="text-9xl font-bold text-primary">404</span>
        </div>
        
        <h1 className="mb-4 text-2xl font-bold">Página não encontrada</h1>
        <p className="mb-8 text-muted-foreground">
          Ops! A página que você está procurando não existe ou foi movida.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link to="/">
              <Home className="mr-2 h-4 w-4" />
              Ir para o início
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/produtos">
              <Search className="mr-2 h-4 w-4" />
              Buscar produtos
            </Link>
          </Button>
        </div>

        <div className="mt-12">
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para a página anterior
          </button>
        </div>
      </div>
    </Container>
  )
}
