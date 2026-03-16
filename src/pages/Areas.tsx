import { Link } from 'react-router-dom'
import { Package, ChefHat, Wine, Warehouse, ChevronRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import useInventoryStore from '@/stores/useInventoryStore'
import { useAuthStore } from '@/stores/useAuthStore'

const iconMap: Record<string, React.ElementType> = {
  Package,
  ChefHat,
  Wine,
  Warehouse,
}

export default function Areas() {
  const { user } = useAuthStore()
  const { areas, subAreas, products, counts } = useInventoryStore()

  const isManager = user?.role === 'gestor' || user?.role === 'lider'
  const visibleAreas = isManager
    ? areas
    : areas.filter((a) => user?.assignedAreaIds?.includes(a.id))

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Selecione a Área</h2>
        <p className="text-muted-foreground">Escolha a área principal para realizar a contagem.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleAreas.map((area) => {
          const Icon = iconMap[area.iconName] || Package

          const areaSubAreas = subAreas.filter((sa) => sa.areaId === area.id)
          const totalPossibleCounts = areaSubAreas.length * products.length

          let actualCounts = 0
          areaSubAreas.forEach((sa) => {
            actualCounts += products.filter((p) => counts[p.id]?.[sa.id] !== undefined).length
          })

          const progress = totalPossibleCounts > 0 ? (actualCounts / totalPossibleCounts) * 100 : 0

          return (
            <Link key={area.id} to={`/areas/${area.id}`} className="block group">
              <Card className="h-full transition-all duration-200 group-hover:border-primary/50 group-hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-lg">{area.name}</CardTitle>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">{areaSubAreas.length} Sub-áreas</span>
                    <span className="font-medium">{Math.round(progress)}% Concluído</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </CardContent>
              </Card>
            </Link>
          )
        })}
        {visibleAreas.length === 0 && (
          <div className="col-span-full py-12 text-center text-muted-foreground border rounded-lg bg-card">
            Você não possui áreas atribuídas para contagem.
          </div>
        )}
      </div>
    </div>
  )
}
