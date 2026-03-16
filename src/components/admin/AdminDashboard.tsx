import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import useInventoryStore from '@/stores/useInventoryStore'

const MOCK_CMV_TRENDS = [
  { month: 'Nov', cmv: 35 },
  { month: 'Dez', cmv: 38 },
  { month: 'Jan', cmv: 34 },
  { month: 'Fev', cmv: 31 },
  { month: 'Atual', cmv: 29 },
]

export default function AdminDashboard() {
  const { products, getTotalCount } = useInventoryStore()

  const topValueProducts = useMemo(() => {
    return products
      .map((p) => ({
        name: p.name.split(' ')[0],
        value: getTotalCount(p.id) * p.price,
        qty: getTotalCount(p.id),
        unit: p.unit,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10)
  }, [products, getTotalCount])

  const stockStatus = useMemo(() => {
    let inStock = 0,
      belowMin = 0,
      outOfStock = 0
    products.forEach((p) => {
      const count = getTotalCount(p.id)
      if (count === 0) outOfStock++
      else if (count < p.minStock) belowMin++
      else inStock++
    })
    return [
      { name: 'Em Estoque', value: inStock, color: 'hsl(var(--success))' },
      { name: 'Baixo Estoque', value: belowMin, color: 'hsl(var(--warning))' },
      { name: 'Zerado', value: outOfStock, color: 'hsl(var(--destructive))' },
    ]
  }, [products, getTotalCount])

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Top Produtos por Valor em Estoque</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{ value: { label: 'Valor', color: 'hsl(var(--primary))' } }}
            className="h-[300px] w-full"
          >
            <BarChart data={topValueProducts} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis fontSize={12} tickLine={false} axisLine={false} />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value, name, props) => (
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-primary">
                          R$ {Number(value).toFixed(2)}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          ({props.payload.qty} {props.payload.unit})
                        </span>
                      </div>
                    )}
                  />
                }
              />
              <Bar dataKey="value" fill="var(--color-value)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Status do Estoque</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center items-center">
          <ChartContainer config={{}} className="h-[300px] w-full">
            <PieChart>
              <Pie
                data={stockStatus}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
              >
                {stockStatus.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>Evolução do CMV (%)</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{ cmv: { label: 'CMV %', color: 'hsl(var(--primary))' } }}
            className="h-[300px] w-full"
          >
            <LineChart data={MOCK_CMV_TRENDS} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis fontSize={12} tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="cmv"
                stroke="var(--color-cmv)"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
