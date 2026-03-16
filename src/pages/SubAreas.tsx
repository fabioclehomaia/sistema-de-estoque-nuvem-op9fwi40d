import { Link, useParams, useNavigate } from 'react-router-dom'
import { ChevronRight, ArrowLeft, ShieldAlert } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import useInventoryStore from '@/stores/useInventoryStore'
import { useAuthStore } from '@/stores/useAuthStore'

export default function SubAreas() {
  const { areaId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { areas, subAreas, products, counts } = useInventoryStore()

  const area = areas.find((a) => a.id === areaId)
  const areaSubAreas = subAreas.filter((sa) => sa.areaId === areaId)

  if (!area) {
    return <div className="p-8 text-center">Área não encontrada.</div>
  }

  const isManager = user?.role === 'gestor' || user?.role === 'lider'
  if (!isManager && !user?.assignedAreaIds?.includes(area.id)) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <ShieldAlert className="h-16 w-16 text-destructive" />
        <h2 className="text-2xl font-bold">Acesso Negado</h2>
        <p className="text-muted-foreground">Você não tem permissão para acessar esta área.</p>
        <Button onClick={() => navigate('/areas')}>Voltar</Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 pb-2 border-b">
        <Button variant="ghost" size="icon" onClick={() => navigate('/areas')} className="-ml-2">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-xl font-bold tracking-tight">{area.name}</h2>
          <p className="text-sm text-muted-foreground">Selecione a sub-área para contagem.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {areaSubAreas.map((subArea) => {
          const totalProducts = products.length
          const countedInSubArea = products.filter(
            (p) => counts[p.id]?.[subArea.id] !== undefined,
          ).length
          const progress = totalProducts > 0 ? (countedInSubArea / totalProducts) * 100 : 0

          return (
            <Link key={subArea.id} to={`/subareas/${subArea.id}`} className="block group">
              <Card className="h-full transition-all duration-200 group-hover:border-primary/50 group-hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <CardTitle className="text-lg">{subArea.name}</CardTitle>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progresso</span>
                    <span className="font-medium">
                      {countedInSubArea} / {totalProducts} itens
                    </span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
