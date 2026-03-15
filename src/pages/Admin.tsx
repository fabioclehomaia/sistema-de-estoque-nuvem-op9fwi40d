import { ShieldAlert } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import AdminDashboard from '@/components/admin/AdminDashboard'
import AdminProducts from '@/components/admin/AdminProducts'
import AdminShopping from '@/components/admin/AdminShopping'
import AdminCMV from '@/components/admin/AdminCMV'

export default function Admin() {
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
            <TabsTrigger value="cmv">Cálculo CMV</TabsTrigger>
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
          <TabsContent value="cmv">
            <AdminCMV />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
