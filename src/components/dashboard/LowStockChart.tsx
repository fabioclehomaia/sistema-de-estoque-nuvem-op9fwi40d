import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import useInventoryStore from '@/stores/useInventoryStore'

export function LowStockChart() {
  const { products, getTotalCount } = useInventoryStore()

  const lowStockItems = (products || []).filter((p) => {
    const total = getTotalCount(p.id)
    return total > 0 && total < (p.minStock || 0)
  })

  const chartData = lowStockItems
    .map((p) => ({
      name: p.name?.split(' ')[0] || 'Desconhecido',
      atual: getTotalCount(p.id),
      minimo: p.minStock || 0,
    }))
    .slice(0, 5)

  if (chartData.length === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center text-muted-foreground border border-dashed rounded-lg bg-muted/20">
        Nenhum item com estoque abaixo do nível mínimo.
      </div>
    )
  }

  return (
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
  )
}
