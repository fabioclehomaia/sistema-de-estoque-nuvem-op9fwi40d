import { useMemo } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import useInventoryStore from '@/stores/useInventoryStore'
import { Product } from '@/lib/mock-data'

export default function AdminShopping() {
  const { products, getTotalCount } = useInventoryStore()

  const shoppingList = useMemo(() => {
    return products
      .map((p) => {
        const current = getTotalCount(p.id)
        if (current < p.minStock) {
          const needed = p.minStock - current
          return { ...p, current, needed, estCost: needed * p.price }
        }
        return null
      })
      .filter(Boolean) as (Product & { current: number; needed: number; estCost: number })[]
  }, [products, getTotalCount])

  const totalEstCost = shoppingList.reduce((acc, item) => acc + item.estCost, 0)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Necessidade de Compras</CardTitle>
          <CardDescription>Itens abaixo do estoque mínimo definido nos parâmetros.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead>Produto</TableHead>
                  <TableHead className="text-center">Atual</TableHead>
                  <TableHead className="text-center">Mínimo</TableHead>
                  <TableHead className="text-center font-bold">Comprar</TableHead>
                  <TableHead className="text-right">Custo Est. (R$)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {shoppingList.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <img
                          src={item.imageUrl}
                          alt=""
                          className="h-8 w-8 rounded-sm object-cover"
                        />
                        <span>{item.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-destructive font-medium">
                      {item.current} <span className="text-xs font-normal">{item.unit}</span>
                    </TableCell>
                    <TableCell className="text-center text-muted-foreground">
                      {item.minStock} <span className="text-xs">{item.unit}</span>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline" className="border-primary text-primary">
                        {item.needed} {item.unit}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {item.estCost.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
                {shoppingList.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      Nenhum item abaixo do estoque mínimo.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {shoppingList.length > 0 && (
            <div className="mt-4 flex justify-end">
              <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg flex items-center gap-4">
                <span className="font-medium text-sm">Custo Total Estimado:</span>
                <span className="text-xl font-bold">R$ {totalEstCost.toFixed(2)}</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
