import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import useInventoryStore from '@/stores/useInventoryStore'

export default function AdminCMV() {
  const { products, getTotalCount } = useInventoryStore()
  const [revenue, setRevenue] = useState(120000)
  const [purchases, setPurchases] = useState(25000)

  const cmvProducts = products.filter((p) => p.compoeCMV)
  const opProducts = products.filter((p) => !p.compoeCMV)

  const initialInventory = cmvProducts.reduce((acc, p) => acc + p.initialStock * p.price, 0)
  const finalInventory = cmvProducts.reduce((acc, p) => acc + getTotalCount(p.id) * p.price, 0)

  const cmvValue = initialInventory + purchases - finalInventory
  const cmvPercentage = revenue > 0 ? (cmvValue / revenue) * 100 : 0

  const opTotalValue = opProducts.reduce((acc, p) => acc + getTotalCount(p.id) * p.price, 0)

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Entradas do Período</CardTitle>
          <CardDescription>Informe os dados financeiros para calcular o CMV.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Faturamento (R$)</Label>
            <Input
              type="number"
              value={revenue}
              onChange={(e) => setRevenue(Number(e.target.value))}
              className="text-lg"
            />
          </div>
          <div className="space-y-2">
            <Label>Compras do Período (R$)</Label>
            <Input
              type="number"
              value={purchases}
              onChange={(e) => setPurchases(Number(e.target.value))}
              className="text-lg"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Resultado CMV</CardTitle>
          <CardDescription>Custo da Mercadoria Vendida (Somente itens elegíveis).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Estoque Inicial</span>
            <span className="font-medium">R$ {initialInventory.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">(+) Compras</span>
            <span className="font-medium">R$ {purchases.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">(-) Estoque Final</span>
            <span className="font-medium">R$ {finalInventory.toFixed(2)}</span>
          </div>
          <div className="pt-4 border-t flex justify-between items-center">
            <span className="font-bold text-lg">Índice CMV</span>
            <span
              className={`text-2xl font-bold ${cmvPercentage > 35 ? 'text-destructive' : 'text-success'}`}
            >
              {cmvPercentage.toFixed(1)}%
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2 border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="text-primary">Custos Operacionais Em Estoque</CardTitle>
          <CardDescription>
            Valor imobilizado em itens que não compõem o CMV (ex: limpeza, escritório).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-primary">R$ {opTotalValue.toFixed(2)}</div>
        </CardContent>
      </Card>
    </div>
  )
}
