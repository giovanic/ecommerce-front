// src/pages/CheckoutPage.tsx

import { useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { ChevronRight, MapPin, Truck, CreditCard, CheckCircle } from 'lucide-react'
import { Container } from '@/components/layout'
import { AddressSelector, AddressForm, ShippingOptions, PaymentMethods, OrderReview } from '@/components/checkout'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useCartStore } from '@/stores/cartStore'
import { useCheckoutStore } from '@/stores/checkoutStore'
import { useAuth } from '@/features/auth'
import { useCheckout } from '@/features/checkout'
import { formatCurrency, cn } from '@/lib/utils'

type CheckoutStep = 'address' | 'shipping' | 'payment' | 'review'

const steps: { id: CheckoutStep; label: string; icon: React.ElementType }[] = [
  { id: 'address', label: 'Endereço', icon: MapPin },
  { id: 'shipping', label: 'Entrega', icon: Truck },
  { id: 'payment', label: 'Pagamento', icon: CreditCard },
  { id: 'review', label: 'Revisão', icon: CheckCircle },
]

export function CheckoutPage() {
  const { cart } = useCartStore()
  const { user, isAuthenticated } = useAuth()
  const checkoutStore = useCheckoutStore()
  const { createOrder, isCreatingOrder } = useCheckout()
  
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('address')
  const [showAddressForm, setShowAddressForm] = useState(false)

  // Redirect if cart is empty
  if (cart.items.length === 0) {
    return <Navigate to="/carrinho" replace />
  }

  // Redirect if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login?redirect=/checkout" replace />
  }

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep)

  const canProceed = () => {
    switch (currentStep) {
      case 'address':
        return !!checkoutStore.shippingAddress
      case 'shipping':
        return !!checkoutStore.shippingOption
      case 'payment':
        return !!checkoutStore.paymentMethod
      case 'review':
        return true
      default:
        return false
    }
  }

  const goToNextStep = () => {
    const nextIndex = currentStepIndex + 1
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].id)
    }
  }

  const goToPreviousStep = () => {
    const prevIndex = currentStepIndex - 1
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].id)
    }
  }

  const handlePlaceOrder = () => {
    if (!checkoutStore.shippingAddress || !checkoutStore.paymentMethod) return

    createOrder({
      items: cart.items.map((item) => ({
        product_id: item.product.id,
        variant_id: item.variant?.id,
        quantity: item.quantity,
      })),
      shipping_address_id: checkoutStore.shippingAddress.id,
      billing_address_id: checkoutStore.billingAddress?.id || checkoutStore.shippingAddress.id,
      shipping_option_id: checkoutStore.shippingOption?.id || '',
      payment_method: checkoutStore.paymentMethod,
      coupon_code: checkoutStore.couponCode || undefined,
    })
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 'address':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Endereço de Entrega</h2>
            
            {showAddressForm ? (
              <AddressForm
                onSubmit={(_data) => {
                  // TODO: Save address via API
                  setShowAddressForm(false)
                }}
                onCancel={() => setShowAddressForm(false)}
              />
            ) : (
              <>
                <AddressSelector
                  selectedAddress={checkoutStore.shippingAddress}
                  onSelectAddress={(address) => checkoutStore.setShippingAddress(address)}
                />
                <Button variant="outline" onClick={() => setShowAddressForm(true)}>
                  Adicionar novo endereço
                </Button>
              </>
            )}
          </div>
        )

      case 'shipping':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Opções de Entrega</h2>
            <ShippingOptions
              options={[]} // TODO: Get from shipping calculation
              selectedOption={checkoutStore.shippingOption}
              onSelectOption={(option) => checkoutStore.setShippingOption(option)}
            />
          </div>
        )

      case 'payment':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Forma de Pagamento</h2>
            <PaymentMethods
              selectedMethod={checkoutStore.paymentMethod}
              onSelectMethod={(method) => checkoutStore.setPaymentMethod(method)}
            />
          </div>
        )

      case 'review':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Revisão do Pedido</h2>
            <OrderReview
              items={cart.items}
              shippingAddress={checkoutStore.shippingAddress!}
              shippingMethod={checkoutStore.shippingOption!}
              paymentMethod={checkoutStore.paymentMethod!}
              subtotal={cart.subtotal}
              shippingCost={checkoutStore.shippingOption?.price || 0}
              discount={checkoutStore.discount}
              total={cart.total + (checkoutStore.shippingOption?.price || 0) - checkoutStore.discount}
              onEditStep={(step) => setCurrentStep(step)}
            />
          </div>
        )
    }
  }

  return (
    <Container className="py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/carrinho" className="hover:text-foreground">
          Carrinho
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">Checkout</span>
      </nav>

      <h1 className="mb-8 text-3xl font-bold">Finalizar Compra</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Steps Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => {
                const isCompleted = index < currentStepIndex
                const isCurrent = index === currentStepIndex

                return (
                  <div key={step.id} className="flex items-center">
                    <button
                      onClick={() => isCompleted && setCurrentStep(step.id)}
                      disabled={!isCompleted}
                      className={cn(
                        'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                        isCompleted && 'cursor-pointer hover:bg-accent',
                        isCurrent && 'bg-primary text-primary-foreground',
                        !isCurrent && !isCompleted && 'text-muted-foreground'
                      )}
                    >
                      <step.icon className={cn('h-5 w-5', isCompleted && 'text-primary')} />
                      <span className="hidden sm:inline">{step.label}</span>
                    </button>

                    {index < steps.length - 1 && (
                      <div
                        className={cn(
                          'mx-2 h-0.5 w-8 sm:w-16',
                          isCompleted ? 'bg-primary' : 'bg-muted'
                        )}
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Step Content */}
          <div className="rounded-lg border bg-card p-6">
            {renderStepContent()}

            {/* Navigation */}
            <div className="mt-8 flex justify-between">
              <Button
                variant="outline"
                onClick={goToPreviousStep}
                disabled={currentStepIndex === 0}
              >
                Voltar
              </Button>

              {currentStep === 'review' ? (
                <Button
                  onClick={handlePlaceOrder}
                  disabled={isCreatingOrder}
                >
                  {isCreatingOrder ? 'Processando...' : 'Confirmar Pedido'}
                </Button>
              ) : (
                <Button onClick={goToNextStep} disabled={!canProceed()}>
                  Continuar
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-lg border bg-card p-6">
            <h2 className="mb-4 text-lg font-semibold">Resumo do Pedido</h2>

            {/* Items */}
            <div className="space-y-3">
              {cart.items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <img
                    src={item.product.images[0]?.thumbnail_url || '/placeholder.jpg'}
                    alt={item.product.name}
                    className="h-16 w-16 rounded-md object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium line-clamp-1">
                      {item.product.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Qtd: {item.quantity}
                    </p>
                    <p className="text-sm font-medium">
                      {formatCurrency(
                        (item.product.price + (item.variant?.price_adjustment || 0)) *
                          item.quantity
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-4" />

            {/* Totals */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatCurrency(cart.subtotal)}</span>
              </div>

              {checkoutStore.shippingOption && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Frete</span>
                  <span>
                    {checkoutStore.shippingOption.price === 0
                      ? 'Grátis'
                      : formatCurrency(checkoutStore.shippingOption.price)}
                  </span>
                </div>
              )}

              {checkoutStore.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Desconto</span>
                  <span>-{formatCurrency(checkoutStore.discount)}</span>
                </div>
              )}

              <Separator />

              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>
                  {formatCurrency(
                    cart.total +
                      (checkoutStore.shippingOption?.price || 0) -
                      checkoutStore.discount
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}
