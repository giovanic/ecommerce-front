// src/components/checkout/BoletoPayment.tsx

import { Download, Copy, Check, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { BoletoPaymentData } from '@/types/checkout'
import { formatCurrency, formatDate } from '@/lib/utils'
import { useState } from 'react'
import toast from 'react-hot-toast'

interface BoletoPaymentProps {
  boletoData: BoletoPaymentData
  total: number
}

export function BoletoPayment({ boletoData, total }: BoletoPaymentProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(boletoData.barcode)
      setCopied(true)
      toast.success('Código de barras copiado!')
      setTimeout(() => setCopied(false), 3000)
    } catch (error) {
      toast.error('Erro ao copiar código')
    }
  }

  const handleDownload = () => {
    window.open(boletoData.pdf_url, '_blank')
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">Boleto Bancário</h3>
        <p className="text-sm text-muted-foreground">
          Seu boleto foi gerado com sucesso
        </p>
      </div>

      <Card>
        <CardContent className="p-6 space-y-6">
          {/* Value and expiration */}
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-muted-foreground">Valor do boleto</p>
              <p className="text-2xl font-bold">{formatCurrency(total)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Vencimento</p>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span className="font-medium">{formatDate(boletoData.expiration_date)}</span>
              </div>
            </div>
          </div>

          {/* Barcode */}
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Código de barras</p>
            <div className="bg-muted p-3 rounded-md font-mono text-sm break-all">
              {boletoData.barcode}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={handleCopy}>
              {copied ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4" />
                  Copiar código
                </>
              )}
            </Button>
            <Button className="flex-1" onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Baixar PDF
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <div className="space-y-2 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">Instruções:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>O boleto pode ser pago em qualquer banco, lotérica ou app</li>
          <li>Após o pagamento, a confirmação pode levar até 3 dias úteis</li>
          <li>Não pague após o vencimento, o boleto será cancelado</li>
          <li>Guarde o comprovante de pagamento</li>
        </ul>
      </div>
    </div>
  )
}
