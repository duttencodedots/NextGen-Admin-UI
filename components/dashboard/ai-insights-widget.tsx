'use client'

import { Sparkles, TrendingUp, AlertCircle, Lightbulb, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface InsightItem {
  id: string
  type: 'positive' | 'warning' | 'suggestion'
  title: string
  description: string
  metric?: string
  action?: string
}

const insights: InsightItem[] = [
  {
    id: '1',
    type: 'positive',
    title: 'Revenue trending up',
    description: 'Revenue is up 18% compared to last week. Corporate orders are driving growth.',
    metric: '+18%',
    action: 'View analytics',
  },
  {
    id: '2',
    type: 'warning',
    title: 'Order fulfillment delay',
    description: '3 restaurants have avg delivery times above 45 mins. Consider review.',
    action: 'Review restaurants',
  },
  {
    id: '3',
    type: 'suggestion',
    title: 'Optimize promotions',
    description: 'AI suggests launching a 10% discount for first-time corporate customers.',
    action: 'Create promotion',
  },
]

function getInsightIcon(type: InsightItem['type']) {
  switch (type) {
    case 'positive':
      return TrendingUp
    case 'warning':
      return AlertCircle
    case 'suggestion':
      return Lightbulb
  }
}

function getInsightStyles(type: InsightItem['type']) {
  switch (type) {
    case 'positive':
      return {
        bg: 'bg-emerald-50',
        icon: 'text-emerald-600',
        badge: 'bg-emerald-100 text-emerald-700',
      }
    case 'warning':
      return {
        bg: 'bg-amber-50',
        icon: 'text-amber-600',
        badge: 'bg-amber-100 text-amber-700',
      }
    case 'suggestion':
      return {
        bg: 'bg-blue-50',
        icon: 'text-blue-600',
        badge: 'bg-blue-100 text-blue-700',
      }
  }
}

export function AIInsightsWidget() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
              <Sparkles className="size-4 text-primary-foreground" />
            </div>
            <CardTitle className="text-base font-semibold">AI Insights</CardTitle>
          </div>
          <Badge variant="secondary" className="gap-1 text-xs">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
            Live
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {insights.map((insight) => {
          const Icon = getInsightIcon(insight.type)
          const styles = getInsightStyles(insight.type)
          
          return (
            <div
              key={insight.id}
              className={cn(
                "rounded-xl p-4 transition-all duration-200 hover:shadow-sm",
                styles.bg
              )}
            >
              <div className="flex items-start gap-3">
                <div className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/80",
                )}>
                  <Icon className={cn("size-4", styles.icon)} />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-medium">{insight.title}</h4>
                    {insight.metric && (
                      <Badge className={cn("text-xs font-semibold", styles.badge)}>
                        {insight.metric}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {insight.description}
                  </p>
                  {insight.action && (
                    <Button 
                      variant="link" 
                      className="h-auto p-0 text-sm font-medium"
                    >
                      {insight.action}
                      <ArrowRight className="ml-1 size-3" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
