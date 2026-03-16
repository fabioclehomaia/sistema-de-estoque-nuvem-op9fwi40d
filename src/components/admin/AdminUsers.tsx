import { useState } from 'react'
import { Plus, Pencil, Trash2, Mail } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { useAuthStore } from '@/stores/useAuthStore'
import useInventoryStore from '@/stores/useInventoryStore'
import { useToast } from '@/hooks/use-toast'
import { User, Role } from '@/lib/mock-data'

export default function AdminUsers() {
  const { users, addUser, updateUser, deleteUser, user: currentUser } = useAuthStore()
  const { areas } = useInventoryStore()
  const { toast } = useToast()

  const [formData, setFormData] = useState<Partial<User> | null>(null)

  const handleSave = () => {
    if (!formData) return

    if (formData.password) {
      if (formData.password.length < 6) {
        toast({
          title: 'Erro',
          description: 'A senha deve ter pelo menos 6 caracteres.',
          variant: 'destructive',
        })
        return
      }
      if (!/^[a-zA-Z0-9]+$/.test(formData.password)) {
        toast({
          title: 'Erro',
          description: 'A senha deve conter apenas letras e números.',
          variant: 'destructive',
        })
        return
      }
    }

    if (formData.id) {
      updateUser(formData.id, formData)
      toast({ title: 'Usuário atualizado com sucesso.' })
    } else {
      addUser({
        ...formData,
        unitId: currentUser?.unitId || 'u1',
        name: formData.name || 'Novo Usuário',
        email: formData.email || '',
        password: formData.password || 'Estoquecena123',
        role: (formData.role as Role) || 'padrao',
        assignedAreaIds: formData.assignedAreaIds || [],
      } as Omit<User, 'id'>)
      toast({ title: 'Usuário criado com sucesso.' })
    }
    setFormData(null)
  }

  const handleResetPassword = () => {
    toast({
      title: 'E-mail enviado',
      description: `Um link de redefinição de senha foi enviado para ${formData?.email}`,
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Equipe e Acessos</h3>
        <Button
          onClick={() =>
            setFormData({ name: '', email: '', password: '', role: 'padrao', assignedAreaIds: [] })
          }
        >
          <Plus className="h-4 w-4 mr-2" /> Novo Usuário
        </Button>
      </div>

      <div className="rounded-md border bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Usuário</TableHead>
              <TableHead>Função</TableHead>
              <TableHead>Áreas Atribuídas</TableHead>
              <TableHead className="text-right">Ação</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users
              .filter((u) => u.unitId === currentUser?.unitId)
              .map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="font-medium">
                    <div className="flex flex-col">
                      <span>{u.name}</span>
                      <span className="text-xs text-muted-foreground">{u.email}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {u.role === 'gestor' ? (
                      <Badge variant="default">Gestor</Badge>
                    ) : u.role === 'lider' ? (
                      <Badge variant="secondary" className="bg-primary/20 text-primary">
                        Líder
                      </Badge>
                    ) : (
                      <Badge variant="outline">Padrão</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {u.role === 'gestor'
                      ? 'Acesso Total'
                      : u.assignedAreaIds
                          .map((id) => areas.find((a) => a.id === id)?.name)
                          .filter(Boolean)
                          .join(', ') || 'Nenhuma'}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => setFormData(u)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive"
                        onClick={() => deleteUser(u.id)}
                        disabled={u.id === currentUser?.id}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!formData} onOpenChange={(open) => !open && setFormData(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{formData?.id ? 'Editar Usuário' : 'Novo Usuário'}</DialogTitle>
          </DialogHeader>
          {formData && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Nome Completo</Label>
                <Input
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: João da Silva"
                />
              </div>
              <div className="space-y-2">
                <Label>E-mail (Login)</Label>
                <Input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@empresa.com"
                />
              </div>

              {!formData.id ? (
                <div className="space-y-2">
                  <Label>Senha Inicial</Label>
                  <Input
                    type="text"
                    value={formData.password || ''}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Senha temporária (mín 6 caracteres)"
                  />
                </div>
              ) : (
                <div className="flex flex-col space-y-2 pt-2 pb-2 border-y">
                  <Label>Gerenciamento de Senha</Label>
                  <div className="flex gap-2 items-center">
                    <Input
                      type="text"
                      value={formData.password || ''}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="Redefinir senha (mín 6 caracteres)"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleResetPassword}
                      title="Enviar e-mail de redefinição"
                    >
                      <Mail className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label>Nível de Acesso</Label>
                <Select
                  value={formData.role}
                  onValueChange={(val: any) => setFormData({ ...formData, role: val })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gestor">Gestor (Acesso Total)</SelectItem>
                    <SelectItem value="lider">Líder (Gestão e Preços)</SelectItem>
                    <SelectItem value="padrao">Usuário Padrão (Apenas Contagem)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {(formData.role === 'padrao' || formData.role === 'lider') && (
                <div className="space-y-2 pt-2">
                  <Label>Áreas de Contagem Permitidas</Label>
                  <div className="grid grid-cols-2 gap-3 mt-2 bg-muted/30 p-3 rounded-md border">
                    {areas.map((area) => (
                      <div key={area.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`area-${area.id}`}
                          checked={formData.assignedAreaIds?.includes(area.id)}
                          onCheckedChange={(checked) => {
                            const current = formData.assignedAreaIds || []
                            if (checked) {
                              setFormData({ ...formData, assignedAreaIds: [...current, area.id] })
                            } else {
                              setFormData({
                                ...formData,
                                assignedAreaIds: current.filter((id) => id !== area.id),
                              })
                            }
                          }}
                        />
                        <Label
                          htmlFor={`area-${area.id}`}
                          className="text-sm font-normal cursor-pointer"
                        >
                          {area.name}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setFormData(null)}>
              Cancelar
            </Button>
            <Button onClick={handleSave}>Salvar Usuário</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
