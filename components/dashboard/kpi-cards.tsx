'use client'

import { DollarSign, ShoppingCart, Users, Store, TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'

interface KPICardProps {
  title: string
  value: string
  change: number
  changeLabel: string
  icon: React.ElementType
  iconBg: string
  iconColor: string
}

function KPICard({ title, value, change, changeLabel, icon: Icon, iconBg, iconColor }: KPICardProps) {
  const isPositive = change >= 0
  
  return (
    <Card className="relative overflow-hidden border-0 shadow-sm transition-all duration-200 hover:shadow-md">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold tracking-tight">{value}</p>
            <div className="flex items-center gap-1.5">
              {isPositive ? (
                <TrendingUp className="size-4 text-emerald-500" />
              ) : (
                <TrendingDown className="size-4 text-red-500" />
              )}
              <span className={cn(
                "text-sm font-medium",
                isPositive ? "text-emerald-600" : "text-red-600"
              )}>
                {isPositive ? '+' : ''}{change}%
              </span>
              <span className="text-sm text-muted-foreground">{changeLabel}</span>
            </div>
          </div>
          <div className={cn(
            "flex size-12 items-center justify-center rounded-xl",
            iconBg
          )}>
            <Icon className={cn("size-6", iconColor)} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

const kpiData: KPICardProps[] = [
  {
    title: 'Total Revenue',
    value: '$284,560',
    change: 18.2,
    changeLabel: 'vs last month',
    icon: DollarSign,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    title: 'Total Orders',
    value: '12,847',
    change: 12.5,
    changeLabel: 'vs last month',
    icon: ShoppingCart,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    title: 'Active Customers',
    value: '8,492',
    change: 8.1,
    changeLabel: 'vs last month',
    icon: Users,
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
  {
    title: 'Active Restaurants',
    value: '342',
    change: -2.4,
    changeLabel: 'vs last month',
    icon: Store,
    iconBg: 'bg-rose-50',
    iconColor: 'text-rose-600',
  },
]

export function KPICards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpiData.map((kpi) => (
        <KPICard key={kpi.title} {...kpi} />
      ))}
    </div>
  )
}
