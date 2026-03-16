import { Package, AlertCircle, MapPin, Clock } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import useInventoryStore from '@/stores/useInventoryStore'

export function OverviewWidgets() {
  const { products, getTotalCount, counts } = useInventoryStore()

  const safeProducts = products || []
  const safeCounts = counts || {}

  const itemsCounted = safeProducts.filter((p) => getTotalCount(p.id) > 0).length
  const lowStockItems = safeProducts.filter((p) => {
    const total = getTotalCount(p.id)
    return total > 0 && total < (p.minStock || 0)
  })

  const activeSubAreasSet = new Set<string>()
  Object.values(safeCounts).forEach((productCounts) => {
    Object.keys(productCounts || {}).forEach((subAreaId) => activeSubAreasSet.add(subAreaId))
  })

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Itens Contados</CardTitle>
          <Package className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {itemsCounted}{' '}
            <span className="text-sm font-normal text-muted-foreground">
              / {safeProducts.length}
            </span>
          </div>
        </CardContent>
      </Card>
      <Card className="border-warning/50 bg-warning/5">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-warning-foreground">
            Alerta de Estoque
          </CardTitle>
          <AlertCircle className="h-4 w-4 text-warning" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-warning-foreground">{lowStockItems.length}</div>
          <p className="text-xs text-muted-foreground">Abaixo do nível mínimo</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Sub-áreas Ativas</CardTitle>
          <MapPin className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{activeSubAreasSet.size}</div>
          <p className="text-xs text-muted-foreground">Com contagem hoje</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Última Att.</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">Agora</div>
          <p className="text-xs text-muted-foreground">Atualizado</p>
        </CardContent>
      </Card>
    </div>
  )
}
