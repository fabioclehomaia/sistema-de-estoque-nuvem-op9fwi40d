import { Cloud } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useAuthStore } from '@/stores/useAuthStore'

export function Header() {
  const { user, users, login } = useAuthStore()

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

        <Select value={user?.id} onValueChange={login}>
          <SelectTrigger className="w-[160px] h-9 border-none bg-muted/50 focus:ring-0">
            <SelectValue placeholder="Selecione o usuário">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={user?.avatarUrl} />
                  <AvatarFallback>{user?.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="truncate text-xs font-medium">{user?.name}</span>
              </div>
            </SelectValue>
          </SelectTrigger>
          <SelectContent align="end">
            {users.map((u) => (
              <SelectItem key={u.id} value={u.id}>
                <div className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={u.avatarUrl} />
                  </Avatar>
                  <span className="text-sm">
                    {u.name} ({u.role === 'admin' ? 'Admin' : 'Staff'})
                  </span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </header>
  )
}
