// src/components/checkout/CardPaymentForm.tsx

import { useState } from 'react'
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface CardPaymentFormProps {
  total: number
  onSubmit: (paymentMethodId: string, installments: number) => void
  isProcessing: boolean
}

export function CardPaymentForm({ total, onSubmit, isProcessing }: CardPaymentFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [installments, setInstallments] = useState('1')
  const [cardholderName, setCardholderName] = useState('')
  const [error, setError] = useState<string | null>(null)

  const installmentOptions = Array.from({ length: 10 }, (_, i) => i + 1).map((num) => ({
    value: num.toString(),
    label: `${num}x de R$ ${(total / num).toFixed(2)}${num === 1 ? '' : ' sem juros'}`,
  }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) {
      return
    }

    const cardElement = elements.getElement(CardElement)
    if (!cardElement) {
      return
    }

    setError(null)

    const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
      billing_details: {
        name: cardholderName,
      },
    })

    if (stripeError) {
      setError(stripeError.message || 'Erro ao processar cartão')
      return
    }

    if (paymentMethod) {
      onSubmit(paymentMethod.id, parseInt(installments))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="cardholderName">Nome no Cartão</Label>
        <Input
          id="cardholderName"
          placeholder="NOME COMO ESTÁ NO CARTÃO"
          value={cardholderName}
          onChange={(e) => setCardholderName(e.target.value.toUpperCase())}
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Dados do Cartão</Label>
        <div className="rounded-md border p-3">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#9e2146',
                },
              },
            }}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Parcelas</Label>
        <Select value={installments} onValueChange={setInstallments}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {installmentOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {error && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={!stripe || isProcessing}
        loading={isProcessing}
      >
        Pagar R$ {total.toFixed(2)}
      </Button>
    </form>
  )
}
