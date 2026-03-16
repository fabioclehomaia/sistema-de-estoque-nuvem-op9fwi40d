import { useState, useRef } from 'react'
import { Pencil, Plus, Trash2, Upload, Loader2, ShieldAlert } from 'lucide-react'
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
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import useInventoryStore from '@/stores/useInventoryStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { useToast } from '@/hooks/use-toast'
import { Product } from '@/lib/mock-data'

export default function AdminProducts() {
  const { user } = useAuthStore()
  const { products, updateProduct, addProduct, deleteProduct, importExcelProducts } =
    useInventoryStore()
  const { toast } = useToast()

  const [editing, setEditing] = useState<Product | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [isImporting, setIsImporting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const isGestor = user?.role === 'gestor'
  const isLider = user?.role === 'lider'

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.name.toLowerCase().endsWith('.xlsx')) {
      toast({
        title: 'Formato Inválido',
        description: 'Por favor, selecione um arquivo de planilha Excel (.xlsx) válido.',
        variant: 'destructive',
      })
      if (fileInputRef.current) fileInputRef.current.value = ''
      return
    }

    setIsImporting(true)
    const result = await importExcelProducts(file, user?.unitId || 'u1')
    setIsImporting(false)

    if (result.success) {
      toast({ title: 'Importação Concluída', description: result.message })
    } else {
      toast({ title: 'Erro na Importação', description: result.message, variant: 'destructive' })
    }

    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = formData.get('name') as string
    const price = parseFloat(formData.get('price') as string)
    const minStock = parseInt(formData.get('minStock') as string, 10)
    const compoeCMV = formData.get('compoeCMV') === 'on'
    const unit = formData.get('unit') as string

    if (editing) {
      updateProduct(editing.id, { name, price, minStock, compoeCMV, unit })
      setEditing(null)
    } else {
      addProduct({
        name,
        price,
        minStock,
        compoeCMV,
        unit,
        unitId: user?.unitId || 'u1',
        categoryId: 'c1',
        imageUrl: `https://img.usecurling.com/p/200/200?q=${encodeURIComponent(name.split(' ')[0] || 'box')}`,
        avgStock: 0,
        initialStock: 0,
      })
      setIsAdding(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2 justify-between items-start sm:items-center">
        <div>
          <h3 className="text-lg font-medium">Gestão de Produtos</h3>
          {!isGestor && (
            <p className="text-xs text-muted-foreground">
              Como líder, você pode editar apenas os preços dos produtos.
            </p>
          )}
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          {isGestor && (
            <>
              <Button onClick={() => setIsAdding(true)} className="flex-1 sm:flex-none">
                <Plus className="h-4 w-4 mr-2" /> Novo Produto
              </Button>
              <div className="relative flex-1 sm:flex-none">
                <input
                  type="file"
                  accept=".xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                  ref={fileInputRef}
                  onChange={handleImport}
                  className="hidden"
                />
                <Button
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full"
                  disabled={isImporting}
                >
                  {isImporting ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4 mr-2" />
                  )}
                  {isImporting ? 'Importando...' : 'Importar XLSX'}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="rounded-md border bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="whitespace-nowrap">Produto</TableHead>
              <TableHead className="whitespace-nowrap">Unidade</TableHead>
              <TableHead className="whitespace-nowrap">Estoque Mínimo</TableHead>
              <TableHead className="whitespace-nowrap">Custo Unitário</TableHead>
              <TableHead className="whitespace-nowrap">Compõe CMV</TableHead>
              <TableHead className="text-right whitespace-nowrap">Ação</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-medium whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <img
                      src={product.imageUrl}
                      alt=""
                      className="h-8 w-8 rounded-sm object-cover"
                    />
                    <span className="truncate max-w-[150px] sm:max-w-[200px]">{product.name}</span>
                  </div>
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  <Badge variant="outline">{product.unit}</Badge>
                </TableCell>
                <TableCell className="whitespace-nowrap">{product.minStock}</TableCell>
                <TableCell className="whitespace-nowrap">R$ {product.price.toFixed(2)}</TableCell>
                <TableCell className="whitespace-nowrap">
                  {product.compoeCMV ? (
                    <Badge className="bg-success text-success-foreground">Sim</Badge>
                  ) : (
                    <Badge variant="secondary">Não</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right whitespace-nowrap">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" onClick={() => setEditing(product)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    {isGestor && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive"
                        onClick={() => deleteProduct(product.id)}
                        title="Excluir"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog
        open={!!editing || isAdding}
        onOpenChange={(open) => {
          if (!open) {
            setEditing(null)
            setIsAdding(false)
          }
        }}
      >
        <DialogContent className="w-[95vw] sm:w-full">
          <DialogHeader>
            <DialogTitle>{editing ? 'Editar Produto' : 'Adicionar Novo Produto'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome do Produto</Label>
              <Input
                type="text"
                id="name"
                name="name"
                defaultValue={editing?.name}
                required
                disabled={editing && !isGestor}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Custo Unitário (R$)</Label>
                <Input
                  type="number"
                  step="0.01"
                  id="price"
                  name="price"
                  defaultValue={editing?.price}
                  required
                  disabled={editing && !isGestor && !isLider}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="unit">Unidade de Medida</Label>
                <select
                  id="unit"
                  name="unit"
                  defaultValue={editing?.unit || 'Unidade'}
                  disabled={editing && !isGestor}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50"
                >
                  <option value="Unidade">Unidade</option>
                  <option value="Litro">Litro</option>
                  <option value="Kg">Kg</option>
                  <option value="Pacote/Pote">Pacote/Pote</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="minStock">Estoque Mínimo</Label>
                <Input
                  type="number"
                  id="minStock"
                  name="minStock"
                  defaultValue={editing?.minStock}
                  disabled={editing && !isGestor}
                  required
                />
              </div>
              <div className="flex items-center space-x-2 pt-8">
                <Switch
                  id="compoeCMV"
                  name="compoeCMV"
                  defaultChecked={editing ? editing.compoeCMV : true}
                  disabled={editing && !isGestor}
                />
                <Label htmlFor="compoeCMV">Compõe CMV</Label>
              </div>
            </div>
            {!isGestor && editing && (
              <div className="text-xs text-muted-foreground flex items-center gap-1 bg-muted/50 p-2 rounded">
                <ShieldAlert className="h-3 w-3" /> Como Líder, você pode alterar apenas o custo do
                produto.
              </div>
            )}
            <DialogFooter className="pt-4 flex-col sm:flex-row gap-2">
              <Button
                type="button"
                variant="outline"
                className="w-full sm:w-auto"
                onClick={() => {
                  setEditing(null)
                  setIsAdding(false)
                }}
              >
                Cancelar
              </Button>
              <Button type="submit" className="w-full sm:w-auto">
                Salvar Produto
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
