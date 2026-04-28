import type { Metadata } from 'next'
import { PaymentsSection } from '@/components/payments/payments-section'

export const metadata: Metadata = {
  title: 'Payments & Payouts',
  description: 'Manage earnings, payouts, and financial reports',
}

export default function PaymentsPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Payments & Payouts</h1>
        <p className="text-muted-foreground">
          Track earnings, manage restaurant payouts, and view financial reports.
        </p>
      </div>

      {/* Payments Section */}
      <PaymentsSection />
    </div>
  )
}
