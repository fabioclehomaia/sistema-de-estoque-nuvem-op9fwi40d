import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import Layout from './components/Layout'
import Login from './pages/Login'
import Index from './pages/Index'
import Areas from './pages/Areas'
import SubAreas from './pages/SubAreas'
import AreaCount from './pages/AreaCount'
import Summary from './pages/Summary'
import Admin from './pages/Admin'
import Purchases from './pages/Purchases'
import NotFound from './pages/NotFound'
import ForceChangePassword from './pages/ForceChangePassword'
import { InventoryProvider } from './stores/useInventoryStore'
import { AuthProvider, useAuthStore } from './stores/useAuthStore'
import ErrorBoundary from './components/ErrorBoundary'

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isInitialized } = useAuthStore()

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

const RequireSetup = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuthStore()
  const needsChange = user?.password === 'Estoquecena123'

  if (needsChange) {
    return <Navigate to="/setup-password" replace />
  }

  return <>{children}</>
}

const RequireNoSetup = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuthStore()
  const needsChange = user?.password === 'Estoquecena123'

  if (!needsChange) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isInitialized } = useAuthStore()

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (user) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/setup-password"
        element={
          <ProtectedRoute>
            <RequireNoSetup>
              <ForceChangePassword />
            </RequireNoSetup>
          </ProtectedRoute>
        }
      />
      <Route
        element={
          <ProtectedRoute>
            <RequireSetup>
              <Layout />
            </RequireSetup>
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Index />} />
        <Route path="/areas" element={<Areas />} />
        <Route path="/areas/:areaId" element={<SubAreas />} />
        <Route path="/subareas/:id" element={<AreaCount />} />
        <Route path="/resumo" element={<Summary />} />
        <Route path="/compras" element={<Purchases />} />
        <Route path="/admin" element={<Admin />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

const App = () => (
  <ErrorBoundary>
    <AuthProvider>
      <InventoryProvider>
        <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: false }}>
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
