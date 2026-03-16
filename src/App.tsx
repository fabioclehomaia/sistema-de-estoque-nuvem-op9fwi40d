import { lazy, Suspense } from 'react'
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

const Login = lazy(() => import('./pages/Login'))
const Index = lazy(() => import('./pages/Index'))
const Areas = lazy(() => import('./pages/Areas'))
const SubAreas = lazy(() => import('./pages/SubAreas'))
const AreaCount = lazy(() => import('./pages/AreaCount'))
const Summary = lazy(() => import('./pages/Summary'))
const Admin = lazy(() => import('./pages/Admin'))
const Purchases = lazy(() => import('./pages/Purchases'))
const NotFound = lazy(() => import('./pages/NotFound'))
const ForceChangePassword = lazy(() => import('./pages/ForceChangePassword'))

const PageFallback = () => (
  <div className="flex h-full min-h-[50vh] w-full items-center justify-center">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
  </div>
)

const FullPageFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-muted/30">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
  </div>
)

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isInitialized } = useAuthStore()

  if (!isInitialized) return <FullPageFallback />
  if (!user) return <Navigate to="/login" replace />

  return <>{children}</>
}

const RequireSetup = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuthStore()
  if (user?.password === 'Estoquecena123') return <Navigate to="/setup-password" replace />
  return <>{children}</>
}

const RequireNoSetup = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuthStore()
  if (user?.password !== 'Estoquecena123') return <Navigate to="/" replace />
  return <>{children}</>
}

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isInitialized } = useAuthStore()

  if (!isInitialized) return <FullPageFallback />
  if (user) return <Navigate to="/" replace />

  return <>{children}</>
}

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Suspense fallback={<FullPageFallback />}>
              <Login />
            </Suspense>
          </PublicRoute>
        }
      />
      <Route
        path="/setup-password"
        element={
          <ProtectedRoute>
            <RequireNoSetup>
              <Suspense fallback={<FullPageFallback />}>
                <ForceChangePassword />
              </Suspense>
            </RequireNoSetup>
          </ProtectedRoute>
        }
      />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <RequireSetup>
              <Layout />
            </RequireSetup>
          </ProtectedRoute>
        }
      >
        <Route
          index
          element={
            <Suspense fallback={<PageFallback />}>
              <Index />
            </Suspense>
          }
        />
        <Route
          path="areas"
          element={
            <Suspense fallback={<PageFallback />}>
              <Areas />
            </Suspense>
          }
        />
        <Route
          path="areas/:areaId"
          element={
            <Suspense fallback={<PageFallback />}>
              <SubAreas />
            </Suspense>
          }
        />
        <Route
          path="subareas/:id"
          element={
            <Suspense fallback={<PageFallback />}>
              <AreaCount />
            </Suspense>
          }
        />
        <Route
          path="resumo"
          element={
            <Suspense fallback={<PageFallback />}>
              <Summary />
            </Suspense>
          }
        />
        <Route
          path="compras"
          element={
            <Suspense fallback={<PageFallback />}>
              <Purchases />
            </Suspense>
          }
        />
        <Route
          path="admin"
          element={
            <Suspense fallback={<PageFallback />}>
              <Admin />
            </Suspense>
          }
        />
      </Route>
      <Route
        path="*"
        element={
          <Suspense fallback={<FullPageFallback />}>
            <NotFound />
          </Suspense>
        }
      />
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
