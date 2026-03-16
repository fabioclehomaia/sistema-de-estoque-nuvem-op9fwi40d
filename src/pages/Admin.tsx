import { ShieldAlert } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAuthStore } from '@/stores/useAuthStore'

import AdminDashboard from '@/components/admin/AdminDashboard'
import AdminProducts from '@/components/admin/AdminProducts'
import AdminShopping from '@/components/admin/AdminShopping'
import AdminCMV from '@/components/admin/AdminCMV'
import AdminUsers from '@/components/admin/AdminUsers'

export default function Admin() {
  const { user } = useAuthStore()

  const isGestor = user?.role === 'gestor'
  const isLider = user?.role === 'lider'

  if (!isGestor && !isLider) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <ShieldAlert className="h-16 w-16 text-destructive" />
        <h2 className="text-2xl font-bold">Acesso Restrito</h2>
        <p className="text-muted-foreground">Esta área é reservada para gestores e líderes.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <ShieldAlert className="h-6 w-6 text-primary" />
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Gestão & Resultados</h2>
          <p className="text-muted-foreground">Área restrita para administradores e líderes.</p>
        </div>
      </div>

      <Tabs defaultValue="dashboard" className="w-full">
        <div className="overflow-x-auto pb-2 scrollbar-hide">
          <TabsList className="w-max inline-flex justify-start">
            <TabsTrigger value="dashboard">Dashboard Estratégico</TabsTrigger>
            <TabsTrigger value="products">Parâmetros de Produtos</TabsTrigger>
            <TabsTrigger value="shopping">Lista de Compras</TabsTrigger>
            {isGestor && (
              <>
                <TabsTrigger value="users">Usuários e Permissões</TabsTrigger>
                <TabsTrigger value="cmv">Cálculo CMV</TabsTrigger>
              </>
            )}
          </TabsList>
        </div>
        <div className="mt-4">
          <TabsContent value="dashboard">
            <AdminDashboard />
          </TabsContent>
          <TabsContent value="products">
            <AdminProducts />
          </TabsContent>
          <TabsContent value="shopping">
            <AdminShopping />
          </TabsContent>
          {isGestor && (
            <>
              <TabsContent value="users">
                <AdminUsers />
              </TabsContent>
              <TabsContent value="cmv">
                <AdminCMV />
              </TabsContent>
            </>
          )}
        </div>
      </Tabs>
    </div>
  )
}
