import type { Metadata } from 'next'
import { AnalyticsSection } from '@/components/analytics/analytics-section'

export const metadata: Metadata = {
  title: 'Analytics',
  description: 'Business analytics and insights',
}

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">
          Deep dive into your business performance with detailed analytics and reports.
        </p>
      </div>

      {/* Analytics Section */}
      <AnalyticsSection />
    </div>
  )
}
