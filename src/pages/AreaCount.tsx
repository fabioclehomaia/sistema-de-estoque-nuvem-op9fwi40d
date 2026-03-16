import { useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Search, ArrowLeft, CheckCircle2, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ProductCard } from '@/components/ProductCard'
import useInventoryStore from '@/stores/useInventoryStore'
import { useToast } from '@/hooks/use-toast'

export default function AreaCount() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toast } = useToast()
  const { areas, subAreas, categories, products, getSubAreaCount, setCount } = useInventoryStore()

  const [activeTab, setActiveTab] = useState('all')
  const [search, setSearch] = useState('')
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  const subArea = useMemo(() => subAreas.find((sa) => sa.id === id), [subAreas, id])
  const area = useMemo(
    () => (subArea ? areas.find((a) => a.id === subArea.areaId) : null),
    [subArea, areas],
  )

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesTab = activeTab === 'all' || p.categoryId === activeTab
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
      return matchesTab && matchesSearch
    })
  }, [products, activeTab, search])

  if (!subArea || !area) {
    return <div className="p-8 text-center">Sub-área não encontrada.</div>
  }

  const countedItems = products.filter(
    (p) => getSubAreaCount(p.id, subArea.id) !== undefined,
  ).length
  const totalItems = products.length
  const isComplete = countedItems === totalItems

  const handleFinish = () => {
    setIsConfirmOpen(false)
    toast({
      title: 'Contagem Salva',
      description: `A contagem da sub-área ${subArea.name} foi registrada.`,
      action: <CheckCircle2 className="text-success h-5 w-5" />,
    })
    navigate(`/areas/${area.id}`)
  }

  return (
    <div className="space-y-4 pb-20 md:pb-6 relative">
      <div className="flex items-center gap-2 pb-2 border-b">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate(`/areas/${area.id}`)}
          className="-ml-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-xl font-bold tracking-tight">
            {area.name} / {subArea.name}
          </h2>
          <p className="text-sm text-muted-foreground">Contagem em andamento</p>
        </div>
      </div>

      <div className="sticky top-16 z-20 bg-background/95 backdrop-blur pt-2 pb-4 space-y-4 -mx-4 px-4 md:mx-0 md:px-0 border-b md:border-none">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar produto..."
            className="pl-9 bg-card"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="overflow-x-auto pb-2 scrollbar-hide">
            <TabsList className="w-max inline-flex">
              <TabsTrigger value="all">Todos</TabsTrigger>
              {categories.map((c) => (
                <TabsTrigger key={c.id} value={c.id}>
                  {c.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
        </Tabs>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            initialValue={getSubAreaCount(product.id, subArea.id)}
            onChange={(val) => setCount(product.id, subArea.id, val)}
          />
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full py-12 text-center text-muted-foreground">
            Nenhum produto encontrado.
          </div>
        )}
      </div>

      <div className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-0 right-0 p-4 md:static md:p-0 md:mt-8 z-30 pointer-events-none flex justify-center">
        <Button
          size="lg"
          className="w-full max-w-sm shadow-elevation pointer-events-auto rounded-full md:rounded-md h-14 md:h-12 text-base font-semibold"
          onClick={() => setIsConfirmOpen(true)}
        >
          Finalizar Contagem
        </Button>
      </div>

      <Dialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Confirmar Contagem</DialogTitle>
            <DialogDescription>
              Resumo do levantamento da sub-área <strong>{subArea.name}</strong>.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="flex flex-col items-center justify-center p-6 bg-muted/50 rounded-lg border">
              <div className="text-4xl font-bold mb-1">
                {countedItems}{' '}
                <span className="text-xl text-muted-foreground font-normal">/ {totalItems}</span>
              </div>
              <p className="text-sm text-muted-foreground">Produtos contados</p>
            </div>

            {!isComplete && (
              <div className="flex items-start gap-3 p-3 text-sm text-warning-foreground bg-warning/10 border border-warning/30 rounded-md">
                <AlertTriangle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
                <p>
                  Ainda restam <strong>{totalItems - countedItems} produtos</strong> sem contagem.
                  Tem certeza que deseja finalizar agora?
                </p>
              </div>
            )}

            {isComplete && (
              <div className="flex items-center justify-center gap-2 text-success p-2 animate-fade-in-up">
                <CheckCircle2 className="h-5 w-5 animate-checkmark" />
                <span className="font-medium">Todos os itens foram contados!</span>
              </div>
            )}
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2 sm:space-x-0">
            <Button
              variant="outline"
              onClick={() => setIsConfirmOpen(false)}
              className="w-full sm:w-auto"
            >
              Voltar e Revisar
            </Button>
            <Button onClick={handleFinish} className="w-full sm:w-auto">
              Confirmar e Salvar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
