import { useState, useEffect } from 'react'
import { ShoppingCart, UploadCloud, CheckCircle2, Loader2, Plus, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import useInventoryStore from '@/stores/useInventoryStore'
import { useAuthStore } from '@/stores/useAuthStore'

const MOCK_INVOICE = [
  { id: 'i1', name: 'Coca-Cola (Lata)', qty: 48, price: 3.2 },
  { id: 'i2', name: 'Óleo de Soja Especial 900ml', qty: 10, price: 8.9 },
]

export default function Purchases() {
  const { user } = useAuthStore()
  const { products, supplierMappings, registerPurchase, addProduct, subAreas } = useInventoryStore()
  const [step, setStep] = useState<'upload' | 'process' | 'match' | 'done'>('upload')
  const [mappings, setMappings] = useState<Record<string, string>>({})
  const [destArea, setDestArea] = useState<string>('')
  const [newProdId, setNewProdId] = useState<string | null>(null)

  useEffect(() => {
    if (step === 'match') {
      const initial: Record<string, string> = {}
      MOCK_INVOICE.forEach((item) => {
        if (supplierMappings[item.name]) initial[item.id] = supplierMappings[item.name]
        else {
          const exact = products.find((p) => p.name.toLowerCase() === item.name.toLowerCase())
          if (exact) initial[item.id] = exact.id
        }
      })
      setMappings(initial)
      if (subAreas.length > 0) setDestArea(subAreas[0].id)
    }
  }, [step, supplierMappings, products, subAreas])

  const isManager = user?.role === 'gestor' || user?.role === 'lider'

  if (!isManager) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <ShieldAlert className="h-16 w-16 text-destructive" />
        <h2 className="text-2xl font-bold">Acesso Restrito</h2>
        <p className="text-muted-foreground">O registro de compras é restrito à gestão.</p>
      </div>
    )
  }

  const handleUpload = () => {
    setStep('process')
    setTimeout(() => setStep('match'), 1500)
  }

  const handleConfirm = () => {
    const payload = MOCK_INVOICE.map((item) => ({
      supplierName: item.name,
      productId: mappings[item.id],
      quantity: item.qty,
      unitPrice: item.price,
    })).filter((i) => i.productId)

    registerPurchase(payload, destArea)
    setStep('done')
  }

  const handleNewProd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const item = MOCK_INVOICE.find((i) => i.id === newProdId)!
    const id = addProduct({
      name: fd.get('name') as string,
      unit: fd.get('unit') as string,
      minStock: Number(fd.get('minStock')),
      price: item.price,
      compoeCMV: true,
      categoryId: 'c1',
      unitId: user?.unitId || 'u1',
      imageUrl: 'https://img.usecurling.com/p/200/200?q=box',
      avgStock: 0,
      initialStock: 0,
    })
    setMappings((p) => ({ ...p, [newProdId!]: id }))
    setNewProdId(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <ShoppingCart className="h-6 w-6 text-primary" />
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Estoque Cena - Compras</h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Importe notas fiscais para atualizar o estoque e CMV automaticamente.
          </p>
        </div>
      </div>

      {step === 'upload' && (
        <Card>
          <CardContent className="pt-6">
            <div
              onClick={handleUpload}
              className="border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:bg-primary/5 rounded-xl p-8 sm:p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-colors"
            >
              <UploadCloud className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-1">Toque ou arraste sua Nota Fiscal</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Suporta arquivos PDF, JPG (Fotos) e PNG
              </p>
              <Button>Selecionar Arquivo</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 'process' && (
        <Card>
          <CardContent className="py-20 flex flex-col items-center justify-center space-y-4 text-center">
            <Loader2 className="h-10 w-10 text-primary animate-spin" />
            <p className="font-medium text-lg">Lendo documento e extraindo itens...</p>
          </CardContent>
        </Card>
      )}

      {step === 'match' && (
        <Card className="animate-fade-in-up">
          <CardHeader>
            <CardTitle>Conciliação de Itens ("De-Para")</CardTitle>
            <CardDescription>
              Revise os itens extraídos e vincule-os aos produtos do sistema Estoque Cena.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Desktop View */}
            <div className="hidden md:block rounded-md border bg-card overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead className="whitespace-nowrap">Produto na Nota</TableHead>
                    <TableHead className="text-center whitespace-nowrap">Qtd</TableHead>
                    <TableHead className="text-right whitespace-nowrap">Preço Un.</TableHead>
                    <TableHead className="whitespace-nowrap">Produto no Estoque Cena</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_INVOICE.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium whitespace-nowrap">{item.name}</TableCell>
                      <TableCell className="text-center whitespace-nowrap">{item.qty}</TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        R$ {item.price.toFixed(2)}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <div className="flex gap-2 items-center min-w-[220px]">
                          <Select
                            value={mappings[item.id] || ''}
                            onValueChange={(v) => setMappings((p) => ({ ...p, [item.id]: v }))}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Selecione um produto..." />
                            </SelectTrigger>
                            <SelectContent>
                              {products.map((p) => (
                                <SelectItem key={p.id} value={p.id}>
                                  {p.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setNewProdId(item.id)}
                            className="shrink-0"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Mobile View */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
              {MOCK_INVOICE.map((item) => (
                <div key={item.id} className="p-4 border rounded-lg bg-card space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-medium text-sm">{item.name}</span>
                    <span className="font-semibold whitespace-nowrap text-sm">
                      R$ {item.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">Qtd: {item.qty}</div>
                  <div className="space-y-2 pt-2 border-t">
                    <Label className="text-xs">Produto Correspondente</Label>
                    <div className="flex gap-2">
                      <Select
                        value={mappings[item.id] || ''}
                        onValueChange={(v) => setMappings((p) => ({ ...p, [item.id]: v }))}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                        <SelectContent>
                          {products.map((p) => (
                            <SelectItem key={p.id} value={p.id}>
                              {p.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setNewProdId(item.id)}
                        className="shrink-0"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-end gap-4 border-t pt-4">
              <div className="w-full sm:w-72 space-y-2">
                <Label>Sub-área de Destino do Estoque</Label>
                <Select value={destArea} onValueChange={setDestArea}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {subAreas.map((sa) => (
                      <SelectItem key={sa.id} value={sa.id}>
                        {sa.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                size="lg"
                className="w-full sm:w-auto"
                onClick={handleConfirm}
                disabled={!destArea || Object.keys(mappings).length !== MOCK_INVOICE.length}
              >
                Confirmar Entrada
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 'done' && (
        <Card className="animate-fade-in-up border-success bg-success/5">
          <CardContent className="py-16 flex flex-col items-center justify-center space-y-4 text-center">
            <CheckCircle2 className="h-16 w-16 text-success animate-checkmark" />
            <h3 className="text-2xl font-bold text-success-foreground">Entrada Registrada!</h3>
            <p className="text-muted-foreground max-w-md">
              O Estoque Atual e o custo unitário (CMV) dos produtos foram atualizados com sucesso.
            </p>
            <Button className="mt-4" onClick={() => setStep('upload')}>
              Nova Importação
            </Button>
          </CardContent>
        </Card>
      )}

      <Dialog open={!!newProdId} onOpenChange={(o) => !o && setNewProdId(null)}>
        <DialogContent className="w-[95vw] sm:w-full">
          <DialogHeader>
            <DialogTitle>Cadastrar Novo Produto</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleNewProd} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Nome do Produto</Label>
              <Input
                name="name"
                defaultValue={newProdId ? MOCK_INVOICE.find((i) => i.id === newProdId)?.name : ''}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Unidade de Medida</Label>
                <select
                  name="unit"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="Unidade">Unidade</option>
                  <option value="Litro">Litro</option>
                  <option value="Kg">Kg</option>
                  <option value="Pacote/Pote">Pacote/Pote</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Estoque Mínimo</Label>
                <Input name="minStock" type="number" defaultValue="10" required />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" className="w-full sm:w-auto">
                Salvar e Selecionar
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
