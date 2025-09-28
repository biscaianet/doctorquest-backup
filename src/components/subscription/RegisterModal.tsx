'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/Dialog'
import { toast } from 'react-hot-toast'
import { Loader2, User, Mail, Phone } from 'lucide-react'
import { isValidEmail } from '@/lib/utils'

interface RegisterModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  planId: 'annual' | 'triennial'
  planName: string
  planPrice: number
  onRegistrationSuccess: (userData: StudentRegistrationData) => void
}

interface StudentRegistrationData {
  id: string
  name: string
  email: string
  phone: string
  planId: string
  temporaryPassword: string
}

interface FormData {
  name: string
  email: string
  phone: string
}

interface FormErrors {
  name?: string
  email?: string
  phone?: string
}

export function RegisterModal({
  open,
  onOpenChange,
  planId,
  planName,
  planPrice,
  onRegistrationSuccess
}: RegisterModalProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: ''
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Validar nome
    if (!formData.name.trim()) {
      newErrors.name = 'Nome completo é obrigatório'
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Nome deve ter pelo menos 3 caracteres'
    } else if (formData.name.trim().split(' ').length < 2) {
      newErrors.name = 'Digite o nome completo (nome e sobrenome)'
    }

    // Validar email
    if (!formData.email.trim()) {
      newErrors.email = 'Email é obrigatório'
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Email inválido'
    }

    // Validar telefone
    if (!formData.phone.trim()) {
      newErrors.phone = 'Celular é obrigatório'
    } else {
      // Remove formatação para validar
      const cleanPhone = formData.phone.replace(/\D/g, '')
      if (cleanPhone.length < 10 || cleanPhone.length > 11) {
        newErrors.phone = 'Celular deve ter 10 ou 11 dígitos'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))

    // Formatação automática do telefone
    if (field === 'phone') {
      const cleanValue = value.replace(/\D/g, '')
      let formattedValue = cleanValue

      if (cleanValue.length >= 6) {
        if (cleanValue.length === 10) {
          formattedValue = `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2, 6)}-${cleanValue.slice(6)}`
        } else if (cleanValue.length === 11) {
          formattedValue = `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2, 3)} ${cleanValue.slice(3, 7)}-${cleanValue.slice(7)}`
        }
      } else if (cleanValue.length >= 2) {
        formattedValue = `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2)}`
      }

      setFormData(prev => ({ ...prev, phone: formattedValue }))
    }

    // Limpar erro quando usuário começa a digitar
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/students/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          planId,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Erro ao registrar aluno')
      }

      const userData: StudentRegistrationData = await response.json()

      toast.success('Registro realizado com sucesso!')
      onRegistrationSuccess(userData)
      onOpenChange(false)

      // Limpar formulário
      setFormData({ name: '', email: '', phone: '' })
      setErrors({})

    } catch (error) {
      console.error('Erro ao registrar:', error)
      if (error instanceof Error) {
        if (error.message.includes('email already exists')) {
          setErrors({ email: 'Este email já está cadastrado' })
        } else {
          toast.error(error.message)
        }
      } else {
        toast.error('Erro ao processar registro. Tente novamente.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    if (!loading) {
      onOpenChange(false)
      setFormData({ name: '', email: '', phone: '' })
      setErrors({})
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
              <User className="w-5 h-5 text-primary-600" />
            </div>
            <span>Criar Conta - {planName}</span>
          </DialogTitle>
          <DialogDescription>
            Preencha seus dados para se inscrever no {planName} por R$ {planPrice.toLocaleString('pt-BR')}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            {/* Nome Completo */}
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-gray-700">
                Nome Completo *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Seu nome completo"
                  className={`pl-10 ${errors.name ? 'border-red-500' : ''}`}
                  disabled={loading}
                />
              </div>
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-gray-700">
                Email *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="seu@email.com"
                  className={`pl-10 ${errors.email ? 'border-red-500' : ''}`}
                  disabled={loading}
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>

            {/* Celular */}
            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                Celular *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="(11) 9 1234-5678"
                  className={`pl-10 ${errors.phone ? 'border-red-500' : ''}`}
                  disabled={loading}
                  maxLength={16}
                />
              </div>
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone}</p>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-primary-500 hover:bg-primary-600"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Registrando...
                </>
              ) : (
                'Prosseguir para Pagamento'
              )}
            </Button>
          </DialogFooter>
        </form>

        <div className="text-xs text-gray-500 text-center mt-2">
          Ao prosseguir, você será direcionado para o checkout seguro do Stripe
        </div>
      </DialogContent>
    </Dialog>
  )
}