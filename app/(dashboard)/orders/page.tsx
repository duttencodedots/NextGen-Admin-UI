import type { Metadata } from 'next'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OrdersTable } from '@/components/orders/orders-table'

export const metadata: Metadata = {
  title: 'Orders',
  description: 'Manage and track all catering orders',
}

export default function OrdersPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
          <p className="text-muted-foreground">
            Manage and track all catering orders across restaurants.
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="size-4" />
          New Order
        </Button>
      </div>

      {/* Orders Table */}
      <OrdersTable />
    </div>
  )
}
