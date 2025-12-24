// src/components/checkout/PixPayment.tsx

import { useState, useEffect } from 'react'
import { Copy, Check, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { PixPaymentData } from '@/types/checkout'
import { formatCurrency } from '@/lib/utils'
import toast from 'react-hot-toast'

interface PixPaymentProps {
  pixData: PixPaymentData
  total: number
}

export function PixPayment({ pixData, total }: PixPaymentProps) {
  const [copied, setCopied] = useState(false)
  const [timeLeft, setTimeLeft] = useState<number>(0)

  useEffect(() => {
    const expirationDate = new Date(pixData.expiration_date)
    const updateTimer = () => {
      const now = new Date()
      const diff = Math.max(0, Math.floor((expirationDate.getTime() - now.getTime()) / 1000))
      setTimeLeft(diff)
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)
    return () => clearInterval(interval)
  }, [pixData.expiration_date])

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pixData.qr_code)
      setCopied(true)
      toast.success('Código PIX copiado!')
      setTimeout(() => setCopied(false), 3000)
    } catch (error) {
      toast.error('Erro ao copiar código')
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">Pague com PIX</h3>
        <p className="text-sm text-muted-foreground">
          Escaneie o QR Code ou copie o código para pagar
        </p>
      </div>

      {/* QR Code */}
      <Card>
        <CardContent className="flex flex-col items-center p-6">
          <div className="bg-white p-4 rounded-lg mb-4">
            <img
              src={`data:image/png;base64,${pixData.qr_code_base64}`}
              alt="QR Code PIX"
              className="w-48 h-48"
            />
          </div>

          {/* Timer */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Clock className="h-4 w-4" />
            <span>Expira em {formatTime(timeLeft)}</span>
          </div>

          {/* Total */}
          <div className="text-center mb-4">
            <p className="text-sm text-muted-foreground">Valor a pagar</p>
            <p className="text-2xl font-bold text-primary">
              {formatCurrency(total * 0.95)}
            </p>
            <p className="text-xs text-green-600">5% de desconto aplicado!</p>
          </div>

          {/* Copy button */}
          <Button variant="outline" className="w-full" onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                Copiado!
              </>
            ) : (
              <>
                <Copy className="mr-2 h-4 w-4" />
                Copiar código PIX
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Instructions */}
      <div className="space-y-2 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">Como pagar:</p>
        <ol className="list-decimal list-inside space-y-1">
          <li>Abra o app do seu banco ou carteira digital</li>
          <li>Escolha a opção de pagar com PIX</li>
          <li>Escaneie o QR Code ou copie o código</li>
          <li>Confirme o pagamento</li>
        </ol>
      </div>
    </div>
  )
}
