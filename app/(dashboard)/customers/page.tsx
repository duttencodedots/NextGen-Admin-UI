import type { Metadata } from 'next'
import { Plus, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CustomersTable } from '@/components/customers/customers-table'

export const metadata: Metadata = {
  title: 'Customers',
  description: 'Manage customer accounts and relationships',
}

export default function CustomersPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">Customers</h1>
          <p className="text-muted-foreground">
            Manage customer accounts, view order history, and track engagement.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="size-4" />
            Export
          </Button>
          <Button className="gap-2">
            <Plus className="size-4" />
            Add Customer
          </Button>
        </div>
      </div>

      {/* Customers Table */}
      <CustomersTable />
    </div>
  )
}
