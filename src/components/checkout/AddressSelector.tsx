// src/components/checkout/AddressSelector.tsx

import { useState } from 'react'
import { MapPin, Plus, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AddressForm } from './AddressForm'
import { Address } from '@/types/user'
import { useAddresses } from '@/features/auth'
import { cn } from '@/lib/utils'

interface AddressSelectorProps {
  selectedAddress: Address | null
  onSelectAddress: (address: Address) => void
}

export function AddressSelector({ selectedAddress, onSelectAddress }: AddressSelectorProps) {
  const { addresses, isLoading, createAddress } = useAddresses()
  const [isFormOpen, setIsFormOpen] = useState(false)

  const handleCreateAddress = (data: any) => {
    createAddress(data, {
      onSuccess: () => {
        setIsFormOpen(false)
      },
    })
  }

  const formatAddress = (address: Address) => {
    return `${address.street}, ${address.number}${address.complement ? `, ${address.complement}` : ''} - ${address.neighborhood}, ${address.city}/${address.state} - ${address.zip_code}`
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Endereço de Entrega</h3>
        <Button variant="outline" size="sm" onClick={() => setIsFormOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Novo Endereço
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-4">
                <div className="h-4 bg-muted rounded w-1/4 mb-2" />
                <div className="h-3 bg-muted rounded w-3/4" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : addresses.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center p-8">
            <MapPin className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground text-center">
              Você ainda não tem endereços cadastrados
            </p>
            <Button className="mt-4" onClick={() => setIsFormOpen(true)}>
              Adicionar Endereço
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {addresses.map((address) => (
            <Card
              key={address.id}
              className={cn(
                'cursor-pointer transition-colors hover:border-primary',
                selectedAddress?.id === address.id && 'border-primary bg-primary/5'
              )}
              onClick={() => onSelectAddress(address)}
            >
              <CardContent className="flex items-start gap-3 p-4">
                <div
                  className={cn(
                    'flex h-5 w-5 items-center justify-center rounded-full border-2',
                    selectedAddress?.id === address.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-muted-foreground'
                  )}
                >
                  {selectedAddress?.id === address.id && <Check className="h-3 w-3" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">
                      {address.label || 'Endereço'}
                    </span>
                    {address.is_default && (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                        Padrão
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {formatAddress(address)}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add address dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Novo Endereço</DialogTitle>
          </DialogHeader>
          <AddressForm
            onSubmit={handleCreateAddress}
            onCancel={() => setIsFormOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
