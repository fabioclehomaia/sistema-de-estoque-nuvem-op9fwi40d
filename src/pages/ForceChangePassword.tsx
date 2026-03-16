import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, AlertCircle, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuthStore } from '@/stores/useAuthStore'
import { useToast } from '@/hooks/use-toast'

export default function ForceChangePassword() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { user, updateUser } = useAuthStore()

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')

  const validate = (pass: string) => {
    if (pass.length < 6) return 'A senha deve ter pelo menos 6 caracteres.'
    if (!/^[a-zA-Z0-9]+$/.test(pass)) return 'A senha deve conter apenas letras e números.'
    if (!/[a-zA-Z]/.test(pass)) return 'A senha deve conter pelo menos uma letra.'
    if (!/[0-9]/.test(pass)) return 'A senha deve conter pelo menos um número.'
    if (pass === 'Estoquecena123') return 'A nova senha não pode ser igual à senha padrão.'
    return null
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('As senhas não coincidem.')
      return
    }

    const validationError = validate(password)
    if (validationError) {
      setError(validationError)
      return
    }

    if (user) {
      updateUser(user.id, { password })
      toast({
        title: 'Senha atualizada com sucesso',
        description: 'Seu acesso seguro foi configurado. Bem-vindo(a)!',
      })
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md animate-fade-in-up">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
              <ShieldCheck className="h-6 w-6" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">Atualize sua Senha</CardTitle>
          <CardDescription>
            Como este é seu primeiro acesso, ou sua senha foi resetada, defina uma nova senha segura
            para continuar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Nova Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Apenas letras e números (Mín. 6)"
                  className="pl-9"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirme a Nova Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Repita a senha"
                  className="pl-9"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            {error && (
              <div className="flex items-start gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-md animate-fade-in">
                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                <p>{error}</p>
              </div>
            )}
            <Button type="submit" className="w-full">
              Salvar e Continuar
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
