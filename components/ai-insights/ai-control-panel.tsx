'use client'

import * as React from 'react'
import {
  Sparkles,
  TrendingUp,
  Users,
  ShoppingCart,
  Store,
  Bell,
  Settings2,
  Zap,
  Brain,
  Target,
  RefreshCw,
  ArrowRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { FieldGroup, Field, FieldLabel, FieldDescription } from '@/components/ui/field'

interface AIRecommendation {
  id: string
  type: 'revenue' | 'customer' | 'operations' | 'marketing'
  title: string
  description: string
  impact: string
  confidence: number
  action: string
}

const recommendations: AIRecommendation[] = [
  {
    id: '1',
    type: 'revenue',
    title: 'Increase corporate lunch prices',
    description: 'Analysis shows corporate customers are less price-sensitive. A 5% increase could boost revenue without affecting order volume.',
    impact: '+$12,400/month',
    confidence: 92,
    action: 'Review pricing',
  },
  {
    id: '2',
    type: 'customer',
    title: 'Re-engage dormant customers',
    description: '247 customers haven&apos;t ordered in 30+ days. A targeted email campaign could recover 15-20% of them.',
    impact: '+45 orders/week',
    confidence: 78,
    action: 'Start campaign',
  },
  {
    id: '3',
    type: 'operations',
    title: 'Optimize delivery routes',
    description: 'AI detected inefficient routing patterns in Brooklyn area. Suggested changes could reduce delivery times by 12%.',
    impact: '-8 min avg delivery',
    confidence: 85,
    action: 'Apply routes',
  },
  {
    id: '4',
    type: 'marketing',
    title: 'Launch Friday promotion',
    description: 'Friday orders are 23% lower than other weekdays. A targeted promotion could balance weekly demand.',
    impact: '+180 orders/week',
    confidence: 71,
    action: 'Create promotion',
  },
]

function getTypeIcon(type: AIRecommendation['type']) {
  switch (type) {
    case 'revenue':
      return TrendingUp
    case 'customer':
      return Users
    case 'operations':
      return Store
    case 'marketing':
      return ShoppingCart
  }
}

function getTypeStyles(type: AIRecommendation['type']) {
  switch (type) {
    case 'revenue':
      return { bg: 'bg-emerald-50', text: 'text-emerald-600', badge: 'bg-emerald-100 text-emerald-700' }
    case 'customer':
      return { bg: 'bg-blue-50', text: 'text-blue-600', badge: 'bg-blue-100 text-blue-700' }
    case 'operations':
      return { bg: 'bg-amber-50', text: 'text-amber-600', badge: 'bg-amber-100 text-amber-700' }
    case 'marketing':
      return { bg: 'bg-rose-50', text: 'text-rose-600', badge: 'bg-rose-100 text-rose-700' }
  }
}

function RecommendationCard({ recommendation }: { recommendation: AIRecommendation }) {
  const Icon = getTypeIcon(recommendation.type)
  const styles = getTypeStyles(recommendation.type)
  
  return (
    <Card className="border-0 shadow-sm transition-all duration-200 hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg", styles.bg)}>
            <Icon className={cn("size-5", styles.text)} />
          </div>
          <div className="flex-1 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold">{recommendation.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{recommendation.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Target className="size-4 text-muted-foreground" />
                <span className="text-sm font-medium text-emerald-600">{recommendation.impact}</span>
              </div>
              <div className="flex items-center gap-2">
                <Brain className="size-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{recommendation.confidence}% confidence</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t">
              <Badge variant="outline" className={cn("capitalize text-xs", styles.badge)}>
                {recommendation.type}
              </Badge>
              <Button size="sm" variant="ghost" className="gap-1.5">
                {recommendation.action}
                <ArrowRight className="size-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function AIControlPanel() {
  const [aiEnabled, setAiEnabled] = React.useState(true)
  const [autoRecommendations, setAutoRecommendations] = React.useState(true)
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true)
  const [confidenceThreshold, setConfidenceThreshold] = React.useState([75])

  return (
    <div className="space-y-6">
      {/* AI Status Card */}
      <Card className="border-0 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-primary shadow-lg">
                <Sparkles className="size-7 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-xl font-bold">AI Engine</h2>
                <p className="text-sm text-muted-foreground">Powered by machine learning</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="gap-1.5">
                <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
                Active
              </Badge>
              <Switch checked={aiEnabled} onCheckedChange={setAiEnabled} />
            </div>
          </div>
        </div>
        <CardContent className="p-6">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="text-center">
              <p className="text-3xl font-bold">1,247</p>
              <p className="text-sm text-muted-foreground">Recommendations generated</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">89%</p>
              <p className="text-sm text-muted-foreground">Accuracy rate</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">$84.2k</p>
              <p className="text-sm text-muted-foreground">Revenue impact</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Settings Panel */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Settings2 className="size-4" />
              AI Settings
            </CardTitle>
            <CardDescription>Configure AI behavior and preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FieldGroup>
              <Field>
                <div className="flex items-center justify-between">
                  <div>
                    <FieldLabel>Auto Recommendations</FieldLabel>
                    <FieldDescription>Automatically generate insights</FieldDescription>
                  </div>
                  <Switch checked={autoRecommendations} onCheckedChange={setAutoRecommendations} />
                </div>
              </Field>
            </FieldGroup>

            <FieldGroup>
              <Field>
                <div className="flex items-center justify-between">
                  <div>
                    <FieldLabel>AI Notifications</FieldLabel>
                    <FieldDescription>Get notified for high-impact suggestions</FieldDescription>
                  </div>
                  <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
                </div>
              </Field>
            </FieldGroup>

            <Separator />

            <FieldGroup>
              <Field>
                <FieldLabel>Confidence Threshold</FieldLabel>
                <FieldDescription>
                  Only show recommendations above {confidenceThreshold[0]}% confidence
                </FieldDescription>
                <Slider
                  value={confidenceThreshold}
                  onValueChange={setConfidenceThreshold}
                  min={50}
                  max={95}
                  step={5}
                  className="mt-3"
                />
              </Field>
            </FieldGroup>

            <Button className="w-full gap-2">
              <RefreshCw className="size-4" />
              Regenerate Insights
            </Button>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">AI Recommendations</h2>
              <p className="text-sm text-muted-foreground">
                Actionable insights to improve your business
              </p>
            </div>
            <Badge variant="secondary">{recommendations.length} active</Badge>
          </div>
          <div className="grid gap-4">
            {recommendations
              .filter(r => r.confidence >= confidenceThreshold[0])
              .map((recommendation) => (
                <RecommendationCard key={recommendation.id} recommendation={recommendation} />
              ))}
          </div>
        </div>
      </div>

      {/* AI Features */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Zap className="size-4" />
            AI Features
          </CardTitle>
          <CardDescription>Toggle individual AI capabilities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Demand Forecasting', description: 'Predict order volumes', enabled: true },
              { name: 'Price Optimization', description: 'Dynamic pricing suggestions', enabled: true },
              { name: 'Customer Segmentation', description: 'Auto-group customers', enabled: true },
              { name: 'Churn Prediction', description: 'Identify at-risk customers', enabled: false },
              { name: 'Menu Recommendations', description: 'Suggest popular items', enabled: true },
              { name: 'Route Optimization', description: 'Optimize delivery routes', enabled: false },
              { name: 'Fraud Detection', description: 'Flag suspicious orders', enabled: true },
              { name: 'Review Analysis', description: 'Sentiment analysis', enabled: false },
            ].map((feature) => (
              <div
                key={feature.name}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div>
                  <p className="text-sm font-medium">{feature.name}</p>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </div>
                <Switch defaultChecked={feature.enabled} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
