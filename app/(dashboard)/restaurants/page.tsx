import type { Metadata } from 'next'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RestaurantCards } from '@/components/restaurants/restaurant-cards'

export const metadata: Metadata = {
  title: 'Restaurants',
  description: 'Manage restaurant partners and approvals',
}

export default function RestaurantsPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">Restaurants</h1>
          <p className="text-muted-foreground">
            Manage restaurant partners, approvals, and performance.
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="size-4" />
          Add Restaurant
        </Button>
      </div>

      {/* Restaurant Cards */}
      <RestaurantCards />
    </div>
  )
}
