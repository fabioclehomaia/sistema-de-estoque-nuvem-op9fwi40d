import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, ListChecks, FileText, Settings, ShoppingCart } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/useAuthStore'

const navItems = [
  { href: '/', label: 'Início', icon: LayoutDashboard },
  { href: '/areas', label: 'Contagem', icon: ListChecks },
  { href: '/resumo', label: 'Resumo', icon: FileText },
  { href: '/compras', label: 'Compras', icon: ShoppingCart },
  { href: '/admin', label: 'Gestão', icon: Settings },
]

export function DesktopSidebar() {
  const location = useLocation()
  const { user } = useAuthStore()

  const filteredNavItems = navItems.filter((item) => {
    if (
      (item.href === '/admin' || item.href === '/resumo' || item.href === '/compras') &&
      user?.role !== 'admin'
    ) {
      return false
    }
    return true
  })

  return (
    <aside className="hidden w-64 flex-col border-r bg-background md:flex">
      <nav className="flex-1 space-y-1 p-4">
        {filteredNavItems.map((item) => {
          const isActive =
            location.pathname === item.href ||
            (item.href !== '/' && location.pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}

export function MobileNav() {
  const location = useLocation()
  const { user } = useAuthStore()

  const filteredNavItems = navItems.filter((item) => {
    if (
      (item.href === '/admin' || item.href === '/resumo' || item.href === '/compras') &&
      user?.role !== 'admin'
    ) {
      return false
    }
    return true
  })

  return (
    <nav className="fixed bottom-0 left-0 z-40 flex h-16 w-full items-center justify-around border-t bg-background pb-safe md:hidden">
      {filteredNavItems.map((item) => {
        const isActive =
          location.pathname === item.href ||
          (item.href !== '/' && location.pathname.startsWith(item.href))
        return (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              'flex flex-col items-center justify-center gap-1 p-2 text-xs font-medium transition-colors',
              isActive ? 'text-primary' : 'text-muted-foreground',
            )}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
