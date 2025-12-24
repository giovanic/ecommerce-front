// src/components/checkout/PaymentMethods.tsx

import { CreditCard, QrCode, FileText, Check } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { PaymentMethod } from '@/types/order'
import { cn } from '@/lib/utils'

interface PaymentMethodsProps {
  selectedMethod: PaymentMethod | null
  onSelectMethod: (method: PaymentMethod) => void
}

const paymentMethods = [
  {
    id: 'credit_card' as PaymentMethod,
    name: 'Cartão de Crédito',
    description: 'Pague em até 10x sem juros',
    icon: CreditCard,
  },
  {
    id: 'debit_card' as PaymentMethod,
    name: 'Cartão de Débito',
    description: 'Débito à vista',
    icon: CreditCard,
  },
  {
    id: 'pix' as PaymentMethod,
    name: 'PIX',
    description: '5% de desconto - Aprovação imediata',
    icon: QrCode,
    discount: true,
  },
  {
    id: 'boleto' as PaymentMethod,
    name: 'Boleto Bancário',
    description: 'Vencimento em 3 dias úteis',
    icon: FileText,
  },
]

export function PaymentMethods({ selectedMethod, onSelectMethod }: PaymentMethodsProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold">Forma de Pagamento</h3>
      
      <div className="grid gap-3 sm:grid-cols-2">
        {paymentMethods.map((method) => {
          const Icon = method.icon
          
          return (
            <Card
              key={method.id}
              className={cn(
                'cursor-pointer transition-colors hover:border-primary',
                selectedMethod === method.id && 'border-primary bg-primary/5'
              )}
              onClick={() => onSelectMethod(method.id)}
            >
              <CardContent className="flex items-start gap-3 p-4">
                <div
                  className={cn(
                    'mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2',
                    selectedMethod === method.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-muted-foreground'
                  )}
                >
                  {selectedMethod === method.id && <Check className="h-3 w-3" />}
                </div>
                
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{method.name}</span>
                    {method.discount && (
                      <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded dark:bg-green-900/30 dark:text-green-400">
                        -5%
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{method.description}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
