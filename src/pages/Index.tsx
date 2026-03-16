import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  AlertCircle,
  RefreshCw,
  ShieldCheck,
  Package,
  ChefHat,
  Wine,
  Warehouse,
  ChevronRight,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import useInventoryStore from '@/stores/useInventoryStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { MOCK_RECENT_ACTIVITY } from '@/lib/mock-data'
import { WidgetErrorBoundary } from '@/components/WidgetErrorBoundary'
import { OverviewWidgets } from '@/components/dashboard/OverviewWidgets'
import { LowStockChart } from '@/components/dashboard/LowStockChart'
import { DashboardSkeleton } from '@/components/dashboard/DashboardSkeleton'

const iconMap: Record<string, React.ElementType> = {
  Package,
  ChefHat,
  Wine,
  Warehouse,
}

function DashboardError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 animate-fade-in-up">
      <AlertCircle className="h-12 w-12 text-destructive" />
      <h2 className="text-xl font-bold">Falha ao carregar o Dashboard</h2>
      <p className="text-muted-foreground max-w-md">
        Ocorreu um erro inesperado ao buscar os dados do seu estoque. Verifique sua conexão e tente
        novamente.
      </p>
      <Button onClick={onRetry}>
        <RefreshCw className="mr-2 h-4 w-4" /> Tentar Novamente
      </Button>
    </div>
  )
}

export default function Index() {
  const { user } = useAuthStore()
  const { areas, subAreas } = useInventoryStore()

  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const fetchDashboardData = useCallback(() => {
    let isMounted = true
    setIsLoading(true)
    setHasError(false)
    setTimeout(() => {
      if (!isMounted) return
      if (!user) {
        setHasError(true)
      } else {
        setIsLoading(false)
      }
    }, 600)
    return () => {
      isMounted = false
    }
  }, [user])

  useEffect(() => {
    const cleanup = fetchDashboardData()
    return cleanup
  }, [fetchDashboardData])

  if (isLoading) return <DashboardSkeleton />
  if (hasError) return <DashboardError onRetry={fetchDashboardData} />

  const isManager = user?.role === 'gestor' || user?.role === 'lider'
  const ownerEmail = import.meta.env.VITE_OWNER_EMAIL || 'admin@estoquecena.com'
  const isGestorMaster = user?.role === 'gestor' && user?.email === ownerEmail
  const safeAreas = areas || []
  const safeSubAreas = subAreas || []

  const visibleAreas = isManager
    ? safeAreas
    : safeAreas.filter((a) => user?.assignedAreaIds?.includes(a.id))

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold tracking-tight">
              {isManager ? 'Visão Geral' : 'Suas Áreas de Contagem'}
            </h2>
            {isGestorMaster && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-xs font-semibold text-primary border border-primary/20">
                <ShieldCheck className="h-3 w-3" /> Gestor Master
              </span>
            )}
          </div>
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
              <Card className="transition-all duration-200 group-hover:border-primary/50 group-hover:shadow-md h-full">
                <CardHeader className="flex flex-row items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{area.name}</CardTitle>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {safeSubAreas.filter((sa) => sa.areaId === area.id).length} sub-áreas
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
          <div className="col-span-full py-12 text-center text-muted-foreground border border-dashed rounded-lg bg-card">
            Você não possui áreas atribuídas para contagem.
          </div>
        )}
      </div>

      {isManager && (
        <WidgetErrorBoundary>
          <OverviewWidgets />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7 mt-6">
            <Card className="lg:col-span-4">
              <CardHeader>
                <CardTitle>Itens com Baixo Estoque</CardTitle>
              </CardHeader>
              <CardContent>
                <WidgetErrorBoundary>
                  <LowStockChart />
                </WidgetErrorBoundary>
              </CardContent>
            </Card>

            <Card className="lg:col-span-3 flex flex-col">
              <CardHeader>
                <CardTitle>Atividade Recente</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <WidgetErrorBoundary>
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
                </WidgetErrorBoundary>
              </CardContent>
            </Card>
          </div>
        </WidgetErrorBoundary>
      )}
    </div>
  )
}
