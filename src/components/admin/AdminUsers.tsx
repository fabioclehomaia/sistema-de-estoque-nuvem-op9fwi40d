import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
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
import { User } from '@/lib/mock-data'

export default function AdminUsers() {
  const { users, addUser, updateUser, deleteUser, user: currentUser } = useAuthStore()
  const { areas } = useInventoryStore()
  const [formData, setFormData] = useState<Partial<User> | null>(null)

  const handleSave = () => {
    if (!formData) return
    if (formData.id) {
      updateUser(formData.id, formData)
    } else {
      addUser({
        ...formData,
        unitId: currentUser?.unitId || 'u1',
        name: formData.name || 'Novo Usuário',
        role: formData.role || 'staff',
        assignedAreaIds: formData.assignedAreaIds || [],
        avatarUrl: `https://img.usecurling.com/ppl/thumbnail?seed=${Date.now()}`,
      } as Omit<User, 'id'>)
    }
    setFormData(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Equipe e Acessos</h3>
        <Button onClick={() => setFormData({ name: '', role: 'staff', assignedAreaIds: [] })}>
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
                    <div className="flex items-center gap-2">
                      <img src={u.avatarUrl} alt="" className="h-8 w-8 rounded-full object-cover" />
                      <span>{u.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {u.role === 'admin' ? (
                      <Badge variant="default">Administrador</Badge>
                    ) : (
                      <Badge variant="secondary">Equipe</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {u.role === 'admin'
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
        <DialogContent>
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
                <Label>Nível de Acesso</Label>
                <Select
                  value={formData.role}
                  onValueChange={(val: any) => setFormData({ ...formData, role: val })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Administrador (Gestão Total)</SelectItem>
                    <SelectItem value="staff">Equipe (Contagem de Estoque)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.role === 'staff' && (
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
