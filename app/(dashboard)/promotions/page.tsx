import type { Metadata } from 'next'
import { PromotionsSection } from '@/components/promotions/promotions-section'

export const metadata: Metadata = {
  title: 'Promotions',
  description: 'Manage promotional codes and discounts',
}

export default function PromotionsPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Promotions</h1>
        <p className="text-muted-foreground">
          Create and manage promotional codes and discounts for your customers.
        </p>
      </div>

      {/* Promotions Section */}
      <PromotionsSection />
    </div>
  )
}
