import { useState } from 'react'
import { CheckCircle2, Lock, User as UserIcon } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuthStore } from '@/stores/useAuthStore'
import { useToast } from '@/hooks/use-toast'

interface ProfileDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProfileDialog({ open, onOpenChange }: ProfileDialogProps) {
  const { user, updateUser } = useAuthStore()
  const { toast } = useToast()

  const [name, setName] = useState(user?.name || '')
  const [password, setPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')

  if (!user) return null

  const handleSave = () => {
    if (newPassword && password !== user.password) {
      toast({ title: 'Erro', description: 'Senha atual incorreta.', variant: 'destructive' })
      return
    }

    if (newPassword) {
      if (newPassword.length < 6) {
        toast({
          title: 'Erro',
          description: 'A nova senha deve ter pelo menos 6 caracteres.',
          variant: 'destructive',
        })
        return
      }
      if (!/^[a-zA-Z0-9]+$/.test(newPassword)) {
        toast({
          title: 'Erro',
          description: 'A senha deve conter apenas letras e números.',
          variant: 'destructive',
        })
        return
      }
    }

    const updates: any = { name }
    if (newPassword) updates.password = newPassword

    updateUser(user.id, updates)
    toast({
      title: 'Perfil Atualizado',
      description: 'Suas informações foram salvas.',
      action: <CheckCircle2 className="text-success h-5 w-5" />,
    })
    onOpenChange(false)
    setPassword('')
    setNewPassword('')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Meu Perfil</DialogTitle>
        </DialogHeader>

        <div className="py-4 space-y-6">
          <div className="flex flex-col items-center justify-center p-4 bg-muted/30 rounded-lg border border-dashed border-border mb-4">
            <UserIcon className="h-12 w-12 text-muted-foreground mb-2" />
            <h3 className="font-medium text-lg">{name}</h3>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Nome Completo</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="pt-4 border-t space-y-4">
              <div className="flex items-center gap-2 mb-2 text-sm font-medium">
                <Lock className="h-4 w-4" /> Alterar Senha
              </div>
              <div className="space-y-2">
                <Label>Senha Atual</Label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Necessário apenas para alterar a senha"
                />
              </div>
              <div className="space-y-2">
                <Label>Nova Senha</Label>
                <Input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  disabled={!password}
                  placeholder="Mínimo 6 caracteres (letras e números)"
                />
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleSave}>Salvar Alterações</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
