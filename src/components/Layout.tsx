import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { DesktopSidebar, MobileNav } from './Navigation'

export default function Layout() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/30">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <DesktopSidebar />
        <main className="flex-1 overflow-y-auto pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0 relative">
          <div className="animate-fade-in mx-auto w-full max-w-6xl p-4 md:p-6 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>
      <MobileNav />
    </div>
  )
}
