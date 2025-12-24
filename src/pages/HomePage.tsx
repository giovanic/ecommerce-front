// src/pages/HomePage.tsx

import { Link } from 'react-router-dom'
import { ArrowRight, Truck, Shield, CreditCard, Headphones } from 'lucide-react'
import { Container } from '@/components/layout'
import { ProductGrid } from '@/components/product'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useFeaturedProducts, useCategories } from '@/features/products'

const features = [
  {
    icon: Truck,
    title: 'Frete Grátis',
    description: 'Em compras acima de R$ 199',
  },
  {
    icon: Shield,
    title: 'Compra Segura',
    description: 'Seus dados protegidos',
  },
  {
    icon: CreditCard,
    title: 'Parcelamento',
    description: 'Em até 12x sem juros',
  },
  {
    icon: Headphones,
    title: 'Suporte 24h',
    description: 'Estamos sempre aqui',
  },
]

export function HomePage() {
  const { data: products, isLoading: isLoadingProducts } = useFeaturedProducts()
  const { data: categories, isLoading: isLoadingCategories } = useCategories()

  // Ensure products is always an array
  const productList = Array.isArray(products) ? products : []
  const categoryList = Array.isArray(categories) ? categories : []

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 via-primary/5 to-background">
        <Container className="py-12 md:py-24">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                Descubra produtos{' '}
                <span className="text-primary">incríveis</span>
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                As melhores ofertas com os melhores preços. Encontre tudo que você precisa em um só lugar.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button size="lg" asChild>
                  <Link to="/produtos">
                    Ver produtos
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/ofertas">Ofertas do dia</Link>
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="/hero-image.png"
                alt="Hero"
                className="w-full max-w-lg mx-auto"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="border-y bg-muted/30">
        <Container className="py-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{feature.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Categories */}
      <section>
        <Container className="py-12">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Categorias</h2>
            <Button variant="ghost" asChild>
              <Link to="/categorias">
                Ver todas
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          
          {isLoadingCategories ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-lg" />
              ))}
            </div>
          ) : categoryList.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
              {categoryList.slice(0, 6).map((category) => (
                <Link
                  key={category.id}
                  to={`/categoria/${category.slug}`}
                  className="group flex flex-col items-center gap-3 rounded-lg border bg-card p-6 transition-colors hover:border-primary hover:bg-accent"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-2xl font-bold text-primary">
                      {category.name.charAt(0)}
                    </span>
                  </div>
                  <span className="text-center font-medium group-hover:text-primary">
                    {category.name}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              Nenhuma categoria disponível no momento.
            </p>
          )}
        </Container>
      </section>

      {/* Featured Products */}
      <section className="bg-muted/30">
        <Container className="py-12">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Produtos em Destaque</h2>
            <Button variant="ghost" asChild>
              <Link to="/produtos">
                Ver todos
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          
          <ProductGrid products={productList} isLoading={isLoadingProducts} />
        </Container>
      </section>

      {/* Newsletter */}
      <section>
        <Container className="py-12">
          <div className="rounded-2xl bg-primary p-8 text-center text-primary-foreground md:p-12">
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              Receba nossas ofertas
            </h2>
            <p className="mb-6 text-primary-foreground/80">
              Cadastre-se e receba promoções exclusivas diretamente no seu e-mail.
            </p>
            <form className="mx-auto flex max-w-md flex-col gap-4 sm:flex-row">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 rounded-lg border-0 bg-white/10 px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <Button variant="secondary" size="lg">
                Cadastrar
              </Button>
            </form>
          </div>
        </Container>
      </section>
    </div>
  )
}
