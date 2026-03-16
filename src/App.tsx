import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import Layout from './components/Layout'
import { InventoryProvider } from './stores/useInventoryStore'
import { AuthProvider, useAuthStore } from './stores/useAuthStore'
import ErrorBoundary from './components/ErrorBoundary'
import './main.css'

// Direct imports to prevent chunk loading errors (blank screens)
import Login from './pages/Login'
import Index from './pages/Index'
import Areas from './pages/Areas'
import SubAreas from './pages/SubAreas'
import AreaCount from './pages/AreaCount'
import Summary from './pages/Summary'
import Admin from './pages/Admin'
import Purchases from './pages/Purchases'
import NotFound from './pages/NotFound'

const FullPageFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-muted/30">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
  </div>
)

const AppRoutes = () => {
  const { user, isInitialized } = useAuthStore()

  if (!isInitialized) return <FullPageFallback />

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/" element={user ? <Layout /> : <Navigate to="/login" replace />}>
        <Route index element={<Index />} />
        <Route path="areas" element={<Areas />} />
        <Route path="areas/:areaId" element={<SubAreas />} />
        <Route path="subareas/:id" element={<AreaCount />} />
        <Route path="resumo" element={<Summary />} />
        <Route path="compras" element={<Purchases />} />
        <Route path="admin" element={<Admin />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

const App = () => (
  <ErrorBoundary>
    <AuthProvider>
      <InventoryProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <AppRoutes />
          </TooltipProvider>
        </BrowserRouter>
      </InventoryProvider>
    </AuthProvider>
  </ErrorBoundary>
)

export default App
