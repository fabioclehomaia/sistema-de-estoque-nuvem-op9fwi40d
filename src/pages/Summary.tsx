import { useMemo, useState } from 'react'
import { Download, Filter, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import useInventoryStore from '@/stores/useInventoryStore'
import { useAuthStore } from '@/stores/useAuthStore'

export default function Summary() {
  const { user } = useAuthStore()
  const { products, areas, getAreaCount, getTotalCount } = useInventoryStore()
  const [search, setSearch] = useState('')

  const filteredProducts = useMemo(() => {
    return products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
  }, [products, search])

  const isManager = user?.role === 'gestor' || user?.role === 'lider'

  if (!isManager) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <ShieldAlert className="h-16 w-16 text-destructive" />
        <h2 className="text-2xl font-bold">Acesso Restrito</h2>
        <p className="text-muted-foreground">Resumo consolidado visível apenas para líderes.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Resumo Consolidado</h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Visão geral de todas as áreas totalizadas.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="w-full sm:w-auto">
            <Filter className="mr-2 h-4 w-4" /> Filtros
          </Button>
          <Button className="w-full sm:w-auto">
            <Download className="mr-2 h-4 w-4" /> Exportar
          </Button>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Input
          placeholder="Buscar produto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />
      </div>

      <div className="rounded-md border bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[250px] font-semibold whitespace-nowrap">Produto</TableHead>
              <TableHead className="font-semibold whitespace-nowrap">Und.</TableHead>
              {areas.map((area) => (
                <TableHead
                  key={area.id}
                  className="text-center font-medium text-xs whitespace-nowrap"
                >
                  {area.name.split(' ')[0]}
                </TableHead>
              ))}
              <TableHead className="text-right font-bold text-primary whitespace-nowrap">
                Soma Total
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => {
              const total = getTotalCount(product.id)
              const isLowStock = total > 0 && total < product.minStock
              const isZero = total === 0

              return (
                <TableRow key={product.id} className="hover:bg-muted/30">
                  <TableCell className="font-medium whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <img
                        src={product.imageUrl}
                        alt=""
                        className="h-8 w-8 rounded-sm object-cover"
                      />
                      <span className="truncate max-w-[150px] sm:max-w-[250px]">
                        {product.name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap">
                    {product.unit}
                  </TableCell>

                  {areas.map((area) => {
                    const count = getAreaCount(product.id, area.id)
                    return (
                      <TableCell
                        key={area.id}
                        className="text-center text-muted-foreground whitespace-nowrap"
                      >
                        {count !== undefined ? count : '-'}
                      </TableCell>
                    )
                  })}

                  <TableCell className="text-right whitespace-nowrap">
                    <div className="flex justify-end items-center gap-2">
                      {isLowStock && (
                        <Badge variant="outline" className="border-warning text-warning">
                          Baixo
                        </Badge>
                      )}
                      {isZero && (
                        <Badge
                          variant="destructive"
                          className="bg-destructive/10 text-destructive border-transparent hover:bg-destructive/20"
                        >
                          Zerado
                        </Badge>
                      )}
                      <span
                        className={`font-bold text-base ${isLowStock ? 'text-warning' : isZero ? 'text-destructive' : 'text-foreground'}`}
                      >
                        {total}
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
            {filteredProducts.length === 0 && (
              <TableRow>
                <TableCell colSpan={areas.length + 3} className="h-24 text-center">
                  Nenhum resultado encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
