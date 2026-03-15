import { useState } from 'react'
import { Pencil } from 'lucide-react'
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
import { Product } from '@/lib/mock-data'

export default function AdminProducts() {
  const { products, updateProduct } = useInventoryStore()
  const [editing, setEditing] = useState<Product | null>(null)

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!editing) return
    const formData = new FormData(e.currentTarget)
    const price = parseFloat(formData.get('price') as string)
    const minStock = parseInt(formData.get('minStock') as string, 10)
    const compoeCMV = formData.get('compoeCMV') === 'on'

    updateProduct(editing.id, { price, minStock, compoeCMV })
    setEditing(null)
  }

  return (
    <div className="space-y-4">
      <div className="rounded-md border bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Produto</TableHead>
              <TableHead>Estoque Mínimo</TableHead>
              <TableHead>Custo Unitário</TableHead>
              <TableHead>Compõe CMV</TableHead>
              <TableHead className="text-right">Ação</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    <img
                      src={product.imageUrl}
                      alt=""
                      className="h-8 w-8 rounded-sm object-cover"
                    />
                    <span>{product.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  {product.minStock} {product.unit}
                </TableCell>
                <TableCell>R$ {product.price.toFixed(2)}</TableCell>
                <TableCell>
                  {product.compoeCMV ? (
                    <Badge className="bg-success text-success-foreground hover:bg-success/80">
                      Sim
                    </Badge>
                  ) : (
                    <Badge variant="secondary">Não</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => setEditing(product)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!editing} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Parâmetros do Produto</DialogTitle>
          </DialogHeader>
          {editing && (
            <form onSubmit={handleSave} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="price">Custo Unitário (R$)</Label>
                <Input
                  type="number"
                  step="0.01"
                  id="price"
                  name="price"
                  defaultValue={editing.price}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="minStock">Estoque Mínimo ({editing.unit})</Label>
                <Input
                  type="number"
                  id="minStock"
                  name="minStock"
                  defaultValue={editing.minStock}
                  required
                />
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <Switch id="compoeCMV" name="compoeCMV" defaultChecked={editing.compoeCMV} />
                <Label htmlFor="compoeCMV">Produto Compõe o Cálculo do CMV</Label>
              </div>
              <DialogFooter className="pt-4">
                <Button type="button" variant="outline" onClick={() => setEditing(null)}>
                  Cancelar
                </Button>
                <Button type="submit">Salvar Alterações</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
