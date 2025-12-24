// src/components/checkout/AddressForm.tsx

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Address } from '@/types/user'

const addressSchema = z.object({
  label: z.string().optional(),
  street: z.string().min(3, 'Rua é obrigatória'),
  number: z.string().min(1, 'Número é obrigatório'),
  complement: z.string().optional(),
  neighborhood: z.string().min(2, 'Bairro é obrigatório'),
  city: z.string().min(2, 'Cidade é obrigatória'),
  state: z.string().length(2, 'Estado deve ter 2 caracteres'),
  zip_code: z.string().regex(/^\d{5}-?\d{3}$/, 'CEP inválido'),
  country: z.string().default('BR'),
  is_default: z.boolean().default(false),
})

type AddressFormData = z.infer<typeof addressSchema>

interface AddressFormProps {
  initialData?: Partial<Address>
  onSubmit: (data: AddressFormData) => void
  onCancel?: () => void
  isLoading?: boolean
}

export function AddressForm({ initialData, onSubmit, onCancel, isLoading }: AddressFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      label: initialData?.label || '',
      street: initialData?.street || '',
      number: initialData?.number || '',
      complement: initialData?.complement || '',
      neighborhood: initialData?.neighborhood || '',
      city: initialData?.city || '',
      state: initialData?.state || '',
      zip_code: initialData?.zip_code || '',
      country: initialData?.country || 'BR',
      is_default: initialData?.is_default || false,
    },
  })

  // Buscar CEP
  const handleCepBlur = async (e: React.FocusEvent<HTMLInputElement>) => {
    const cep = e.target.value.replace(/\D/g, '')
    if (cep.length !== 8) return

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
      const data = await response.json()
      
      if (!data.erro) {
        setValue('street', data.logradouro)
        setValue('neighborhood', data.bairro)
        setValue('city', data.localidade)
        setValue('state', data.uf)
      }
    } catch (error) {
      console.error('Erro ao buscar CEP:', error)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Label */}
        <div className="sm:col-span-2">
          <Label htmlFor="label">Identificação (opcional)</Label>
          <Input
            id="label"
            placeholder="Ex: Casa, Trabalho"
            {...register('label')}
            error={errors.label?.message}
          />
        </div>

        {/* CEP */}
        <div>
          <Label htmlFor="zip_code">CEP</Label>
          <Input
            id="zip_code"
            placeholder="00000-000"
            {...register('zip_code')}
            onBlur={handleCepBlur}
            error={errors.zip_code?.message}
          />
        </div>

        {/* Empty space for alignment */}
        <div className="hidden sm:block" />

        {/* Street */}
        <div className="sm:col-span-2">
          <Label htmlFor="street">Rua</Label>
          <Input
            id="street"
            placeholder="Nome da rua"
            {...register('street')}
            error={errors.street?.message}
          />
        </div>

        {/* Number */}
        <div>
          <Label htmlFor="number">Número</Label>
          <Input
            id="number"
            placeholder="123"
            {...register('number')}
            error={errors.number?.message}
          />
        </div>

        {/* Complement */}
        <div>
          <Label htmlFor="complement">Complemento</Label>
          <Input
            id="complement"
            placeholder="Apto, Bloco, etc."
            {...register('complement')}
            error={errors.complement?.message}
          />
        </div>

        {/* Neighborhood */}
        <div>
          <Label htmlFor="neighborhood">Bairro</Label>
          <Input
            id="neighborhood"
            placeholder="Bairro"
            {...register('neighborhood')}
            error={errors.neighborhood?.message}
          />
        </div>

        {/* City */}
        <div>
          <Label htmlFor="city">Cidade</Label>
          <Input
            id="city"
            placeholder="Cidade"
            {...register('city')}
            error={errors.city?.message}
          />
        </div>

        {/* State */}
        <div>
          <Label htmlFor="state">Estado</Label>
          <Input
            id="state"
            placeholder="SP"
            maxLength={2}
            {...register('state')}
            error={errors.state?.message}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4">
        <Button type="submit" loading={isLoading}>
          Salvar Endereço
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  )
}
