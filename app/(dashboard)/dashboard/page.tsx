import type { Metadata } from 'next'
import { KPICards } from '@/components/dashboard/kpi-cards'
import { ChartsSection } from '@/components/dashboard/charts-section'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { AIInsightsWidget } from '@/components/dashboard/ai-insights-widget'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Overview of your catering business performance',
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s what&apos;s happening with your business today.
        </p>
      </div>

      {/* KPI Cards */}
      <KPICards />

      {/* Charts */}
      <ChartsSection />

      {/* Activity Feed & AI Insights */}
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ActivityFeed />
        </div>
        <div className="lg:col-span-2">
          <AIInsightsWidget />
        </div>
      </div>
    </div>
  )
}
