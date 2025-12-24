// src/components/checkout/ShippingOptions.tsx

import { Truck, Check } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ShippingOption } from '@/types/checkout'
import { formatCurrency, cn } from '@/lib/utils'

interface ShippingOptionsProps {
  options: ShippingOption[]
  selectedOption: ShippingOption | null
  onSelectOption: (option: ShippingOption) => void
  isLoading?: boolean
}

export function ShippingOptions({
  options,
  selectedOption,
  onSelectOption,
  isLoading,
}: ShippingOptionsProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Método de Envio</h3>
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-3 w-32" />
                </div>
                <Skeleton className="h-5 w-16" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (options.length === 0) {
    return (
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Método de Envio</h3>
        <Card>
          <CardContent className="flex flex-col items-center justify-center p-8">
            <Truck className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground text-center">
              Informe o endereço de entrega para ver as opções de frete
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold">Método de Envio</h3>
      
      <div className="space-y-3">
        {options.map((option) => (
          <Card
            key={option.id}
            className={cn(
              'cursor-pointer transition-colors hover:border-primary',
              selectedOption?.id === option.id && 'border-primary bg-primary/5'
            )}
            onClick={() => onSelectOption(option)}
          >
            <CardContent className="flex items-center gap-4 p-4">
              <div
                className={cn(
                  'flex h-5 w-5 items-center justify-center rounded-full border-2',
                  selectedOption?.id === option.id
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-muted-foreground'
                )}
              >
                {selectedOption?.id === option.id && <Check className="h-3 w-3" />}
              </div>
              
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                <Truck className="h-5 w-5 text-muted-foreground" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{option.name}</span>
                  <span className="text-xs text-muted-foreground">
                    ({option.carrier})
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {option.estimated_days === 1
                    ? 'Entrega em 1 dia útil'
                    : `Entrega em até ${option.estimated_days} dias úteis`}
                </p>
              </div>
              
              <div className="text-right">
                {option.price === 0 ? (
                  <span className="font-semibold text-green-600">Grátis</span>
                ) : (
                  <span className="font-semibold">{formatCurrency(option.price)}</span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
