import { Link } from 'react-router-dom'
import {
  Package,
  AlertCircle,
  MapPin,
  Clock,
  ArrowRight,
  ChefHat,
  Wine,
  Warehouse,
  ChevronRight,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import useInventoryStore from '@/stores/useInventoryStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { MOCK_RECENT_ACTIVITY } from '@/lib/mock-data'

const iconMap: Record<string, React.ElementType> = {
  Package,
  ChefHat,
  Wine,
  Warehouse,
}

export default function Index() {
  const { user } = useAuthStore()
  const { products, getTotalCount, counts, areas, subAreas } = useInventoryStore()

  const itemsCounted = products.filter((p) => getTotalCount(p.id) > 0).length
  const lowStockItems = products.filter((p) => {
    const total = getTotalCount(p.id)
    return total > 0 && total < p.minStock
  })

  const activeSubAreasSet = new Set<string>()
  Object.values(counts).forEach((productCounts) => {
    Object.keys(productCounts).forEach((subAreaId) => activeSubAreasSet.add(subAreaId))
  })

  const chartData = lowStockItems
    .map((p) => ({
      name: p.name.split(' ')[0],
      atual: getTotalCount(p.id),
      minimo: p.minStock,
    }))
    .slice(0, 5)

  const isManager = user?.role === 'gestor' || user?.role === 'lider'
  const visibleAreas = isManager
    ? areas
    : areas.filter((a) => user?.assignedAreaIds?.includes(a.id))

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            {isManager ? 'Visão Geral' : 'Suas Áreas de Contagem'}
          </h2>
          <p className="text-muted-foreground">Resumo do estoque atualizado em tempo real.</p>
        </div>
        <Button asChild size="lg" className="w-full sm:w-auto shadow-elevation">
          <Link to="/areas">
            Iniciar Contagem <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {visibleAreas.map((area) => {
          const Icon = iconMap[area.iconName] || Package
          return (
            <Link key={area.id} to={`/areas/${area.id}`} className="block group">
              <Card className="transition-all duration-200 group-hover:border-primary/50 group-hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{area.name}</CardTitle>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {subAreas.filter((sa) => sa.areaId === area.id).length} sub-áreas
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </CardHeader>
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

      {isManager && (
        <>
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
                    / {products.length}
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
                <div className="text-2xl font-bold text-warning-foreground">
                  {lowStockItems.length}
                </div>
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
                <div className="text-2xl font-bold">10m</div>
                <p className="text-xs text-muted-foreground">Atrás</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
            <Card className="lg:col-span-4">
              <CardHeader>
                <CardTitle>Itens com Baixo Estoque</CardTitle>
              </CardHeader>
              <CardContent>
                {chartData.length > 0 ? (
                  <ChartContainer
                    config={{ atual: { label: 'Estoque Atual', color: 'hsl(var(--warning))' } }}
                    className="h-[300px] w-full"
                  >
                    <BarChart data={chartData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis fontSize={12} tickLine={false} axisLine={false} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="atual" fill="var(--color-atual)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ChartContainer>
                ) : (
                  <div className="flex h-[300px] items-center justify-center text-muted-foreground">
                    Nenhum item com estoque baixo.
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="lg:col-span-3 flex flex-col">
              <CardHeader>
                <CardTitle>Atividade Recente</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="space-y-6">
                  {MOCK_RECENT_ACTIVITY.map((activity, i) => (
                    <div key={activity.id} className="flex items-center gap-4">
                      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <span className="text-sm font-semibold text-primary">
                          {activity.user.charAt(0)}
                        </span>
                        {i !== MOCK_RECENT_ACTIVITY.length - 1 && (
                          <div className="absolute left-1/2 top-10 h-6 w-px -translate-x-1/2 bg-border" />
                        )}
                      </div>
                      <div className="flex flex-col gap-1">
                        <p className="text-sm font-medium leading-none">{activity.user}</p>
                        <p className="text-sm text-muted-foreground">Atualizou {activity.area}</p>
                      </div>
                      <div className="ml-auto text-xs text-muted-foreground">{activity.time}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
