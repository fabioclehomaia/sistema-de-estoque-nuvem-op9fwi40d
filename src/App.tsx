import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import Layout from './components/Layout'
import Index from './pages/Index'
import Areas from './pages/Areas'
import SubAreas from './pages/SubAreas'
import AreaCount from './pages/AreaCount'
import Summary from './pages/Summary'
import Admin from './pages/Admin'
import Purchases from './pages/Purchases'
import NotFound from './pages/NotFound'
import { InventoryProvider } from './stores/useInventoryStore'
import { AuthProvider } from './stores/useAuthStore'

const App = () => (
  <AuthProvider>
    <InventoryProvider>
      <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: false }}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Routes>
            <Route element={<Layout />}>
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
        </TooltipProvider>
      </BrowserRouter>
    </InventoryProvider>
  </AuthProvider>
)

export default App
