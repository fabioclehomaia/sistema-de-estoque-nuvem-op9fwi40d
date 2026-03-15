import { Cloud, User } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-background px-4 shadow-sm md:px-6">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <span className="font-bold">E</span>
        </div>
        <h1 className="text-lg font-semibold tracking-tight md:text-xl">Estoque Nuvem</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
          <Cloud className="h-4 w-4 text-success" />
          <span>Sincronizado</span>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://img.usecurling.com/ppl/thumbnail?gender=female&seed=12" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
        </Button>
      </div>
    </header>
  )
}
