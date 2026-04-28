import type { Metadata } from 'next'
import { AIControlPanel } from '@/components/ai-insights/ai-control-panel'

export const metadata: Metadata = {
  title: 'AI Insights',
  description: 'AI-powered recommendations and control panel',
}

export default function AIInsightsPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">AI Insights</h1>
        <p className="text-muted-foreground">
          AI-powered recommendations and intelligent automation for your business.
        </p>
      </div>

      {/* AI Control Panel */}
      <AIControlPanel />
    </div>
  )
}
