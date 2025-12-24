// src/pages/AddressesPage.tsx

import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Plus, MapPin, Trash2, Edit2, Star } from 'lucide-react'
import { Container } from '@/components/layout'
import { AddressForm } from '@/components/checkout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/dialog'
import { useAuth } from '@/features/auth'
import { Address } from '@/types/user'
import toast from 'react-hot-toast'

export function AddressesPage() {
  const { user, isAuthenticated } = useAuth()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState<Address | null>(null)
  const [deletingAddress, setDeletingAddress] = useState<Address | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  const addresses = user?.addresses || []

  const handleAddAddress = () => {
    setEditingAddress(null)
    setIsDialogOpen(true)
  }

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address)
    setIsDialogOpen(true)
  }

  const handleSaveAddress = async (_data: any) => {
    setIsLoading(true)
    try {
      // TODO: Save address via API
      await new Promise((resolve) => setTimeout(resolve, 1000))
      toast.success(editingAddress ? 'Endereço atualizado!' : 'Endereço adicionado!')
      setIsDialogOpen(false)
    } catch (error) {
      toast.error('Erro ao salvar endereço')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteAddress = async () => {
    if (!deletingAddress) return

    setIsLoading(true)
    try {
      // TODO: Delete address via API
      await new Promise((resolve) => setTimeout(resolve, 1000))
      toast.success('Endereço removido!')
      setDeletingAddress(null)
    } catch (error) {
      toast.error('Erro ao remover endereço')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSetDefault = async (_address: Address) => {
    setIsLoading(true)
    try {
      // TODO: Set default address via API
      await new Promise((resolve) => setTimeout(resolve, 1000))
      toast.success('Endereço padrão atualizado!')
    } catch (error) {
      toast.error('Erro ao definir endereço padrão')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Container className="py-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Meus Endereços</h1>
          <Button onClick={handleAddAddress}>
            <Plus className="mr-2 h-4 w-4" />
            Adicionar endereço
          </Button>
        </div>

        {addresses.length === 0 ? (
          <div className="rounded-lg border bg-card p-12 text-center">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-muted p-4">
                <MapPin className="h-8 w-8 text-muted-foreground" />
              </div>
            </div>
            <h2 className="mb-2 text-lg font-semibold">Nenhum endereço cadastrado</h2>
            <p className="mb-6 text-muted-foreground">
              Adicione um endereço para facilitar suas compras.
            </p>
            <Button onClick={handleAddAddress}>
              <Plus className="mr-2 h-4 w-4" />
              Adicionar endereço
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {addresses.map((address) => (
              <div
                key={address.id}
                className="relative rounded-lg border bg-card p-6"
              >
                {address.is_default && (
                  <Badge className="absolute right-4 top-4" variant="secondary">
                    <Star className="mr-1 h-3 w-3" />
                    Padrão
                  </Badge>
                )}

                <div className="mb-4">
                  {address.label && (
                    <h3 className="font-semibold">{address.label}</h3>
                  )}
                  <address className="mt-2 not-italic text-sm text-muted-foreground">
                    <p>
                      {address.street}, {address.number}
                      {address.complement && ` - ${address.complement}`}
                    </p>
                    <p>
                      {address.neighborhood} - {address.city}/{address.state}
                    </p>
                    <p>CEP: {address.zip_code}</p>
                  </address>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEditAddress(address)}
                  >
                    <Edit2 className="mr-2 h-4 w-4" />
                    Editar
                  </Button>
                  {!address.is_default && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSetDefault(address)}
                      >
                        Definir como padrão
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeletingAddress(address)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add/Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingAddress ? 'Editar Endereço' : 'Novo Endereço'}
              </DialogTitle>
            </DialogHeader>
            <AddressForm
              initialData={editingAddress || undefined}
              onSubmit={handleSaveAddress}
              onCancel={() => setIsDialogOpen(false)}
              isLoading={isLoading}
            />
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation */}
        <AlertDialog
          open={!!deletingAddress}
          onOpenChange={(open) => !open && setDeletingAddress(null)}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Remover endereço?</AlertDialogTitle>
              <AlertDialogDescription>
                Tem certeza que deseja remover este endereço? Esta ação não pode ser desfeita.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteAddress}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Remover
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </Container>
  )
}
