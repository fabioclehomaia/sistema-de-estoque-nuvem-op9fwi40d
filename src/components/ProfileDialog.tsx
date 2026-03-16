import { useState, useRef } from 'react'
import { Camera, Trash2, CheckCircle2, Lock } from 'lucide-react'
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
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
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '')

  const fileInputRef = useRef<HTMLInputElement>(null)

  if (!user) return null

  const handleSave = () => {
    if (newPassword && password !== user.password) {
      toast({ title: 'Erro', description: 'Senha atual incorreta.', variant: 'destructive' })
      return
    }

    const updates: any = { name, avatarUrl }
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

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Fake local blob URL for preview
      const url = URL.createObjectURL(file)
      setAvatarUrl(url)
    }
  }

  const handleRemovePhoto = () => {
    setAvatarUrl('')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Meu Perfil</DialogTitle>
        </DialogHeader>

        <div className="py-4 space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div className="relative group">
              <Avatar className="h-24 w-24 border-2 border-muted">
                <AvatarImage src={avatarUrl} />
                <AvatarFallback className="text-2xl">{name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:text-white"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="h-6 w-6" />
                </Button>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                ref={fileInputRef}
                onChange={handlePhotoUpload}
              />
              <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                Alterar Foto
              </Button>
              {avatarUrl && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive"
                  onClick={handleRemovePhoto}
                >
                  <Trash2 className="h-4 w-4 mr-1" /> Remover
                </Button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Nome</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>E-mail</Label>
              <Input value={user.email} disabled className="bg-muted" />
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
