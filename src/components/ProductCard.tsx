import { useState, useEffect } from 'react'
import { Plus, Minus, AlertTriangle } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Product } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  initialValue?: number
  onChange: (value: number | undefined) => void
}

export function ProductCard({ product, initialValue, onChange }: ProductCardProps) {
  const [val, setVal] = useState<string>(initialValue !== undefined ? String(initialValue) : '')
  const [isZero, setIsZero] = useState(initialValue === 0)
  const [glow, setGlow] = useState(false)

  // Sync external changes
  useEffect(() => {
    if (initialValue !== undefined && String(initialValue) !== val) {
      setVal(String(initialValue))
      setIsZero(initialValue === 0)
    }
  }, [initialValue])

  const triggerGlow = () => {
    setGlow(true)
    setTimeout(() => setGlow(false), 800)
  }

  const handleUpdate = (newValue: string) => {
    setVal(newValue)
    const num = parseInt(newValue, 10)
    if (!isNaN(num)) {
      setIsZero(num === 0)
      onChange(num)
    } else if (newValue === '') {
      setIsZero(false)
      onChange(undefined)
    }
    triggerGlow()
  }

  const increment = () => handleUpdate(String(parseInt(val || '0', 10) + 1))
  const decrement = () => handleUpdate(String(Math.max(0, parseInt(val || '0', 10) - 1)))

  const currentNum = parseInt(val, 10)
  const showWarning =
    !isNaN(currentNum) &&
    (currentNum > product.avgStock * 1.5 ||
      (currentNum < product.avgStock * 0.5 && currentNum !== 0))

  return (
    <Card
      className={cn(
        'overflow-hidden transition-all duration-200 hover:shadow-md',
        glow && 'animate-input-glow',
      )}
    >
      <div className="flex items-center gap-4 p-4">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-16 w-16 rounded-md object-cover border"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base truncate">{product.name}</h3>
          <p className="text-sm text-muted-foreground">
            Média Histórica: {product.avgStock} {product.unit}
          </p>
        </div>
        {showWarning && (
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full bg-warning/20 text-warning"
            title="Valor muito diferente da média"
          >
            <AlertTriangle className="h-5 w-5" />
          </div>
        )}
      </div>

      <div className="bg-muted/50 p-4 flex flex-col gap-4 border-t">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Switch
              id={`zero-${product.id}`}
              checked={isZero}
              onCheckedChange={(c) => {
                setIsZero(c)
                if (c) handleUpdate('0')
                else handleUpdate('')
              }}
            />
            <Label htmlFor={`zero-${product.id}`} className="text-sm font-medium">
              Zerar Estoque
            </Label>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-10 w-10 shrink-0"
              onClick={decrement}
              disabled={isZero}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <div className="relative w-20">
              <Input
                type="number"
                value={val}
                onChange={(e) => handleUpdate(e.target.value)}
                placeholder="Qtd"
                disabled={isZero}
                className="text-center font-semibold text-lg h-10 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground pointer-events-none">
                {product.unit}
              </span>
            </div>
            <Button
              variant="outline"
              size="icon"
              className="h-10 w-10 shrink-0"
              onClick={increment}
              disabled={isZero}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
