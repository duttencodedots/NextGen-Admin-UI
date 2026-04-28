'use client'

import { ShoppingCart, Store, CreditCard, UserPlus, Check, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

interface ActivityItem {
  id: string
  type: 'order' | 'restaurant' | 'payout' | 'customer'
  title: string
  description: string
  time: string
  avatar?: string
  initials: string
  status?: 'completed' | 'pending' | 'processing'
}

const activityData: ActivityItem[] = [
  {
    id: '1',
    type: 'order',
    title: 'New order received',
    description: 'Order #12847 - Acme Corp ($1,245.00)',
    time: '2 min ago',
    initials: 'AC',
    status: 'pending',
  },
  {
    id: '2',
    type: 'restaurant',
    title: 'Restaurant approved',
    description: 'The Italian Kitchen is now live',
    time: '15 min ago',
    initials: 'TI',
    status: 'completed',
  },
  {
    id: '3',
    type: 'payout',
    title: 'Payout processed',
    description: '$8,450 sent to 12 restaurants',
    time: '1 hour ago',
    initials: 'PO',
    status: 'completed',
  },
  {
    id: '4',
    type: 'customer',
    title: 'New enterprise customer',
    description: 'TechStart Inc. signed up',
    time: '2 hours ago',
    initials: 'TS',
    status: 'completed',
  },
  {
    id: '5',
    type: 'order',
    title: 'Large order placed',
    description: 'Order #12845 - Global Media ($3,890.00)',
    time: '3 hours ago',
    initials: 'GM',
    status: 'processing',
  },
  {
    id: '6',
    type: 'restaurant',
    title: 'Restaurant pending review',
    description: 'Sushi Paradise awaits approval',
    time: '4 hours ago',
    initials: 'SP',
    status: 'pending',
  },
]

function getActivityIcon(type: ActivityItem['type']) {
  switch (type) {
    case 'order':
      return ShoppingCart
    case 'restaurant':
      return Store
    case 'payout':
      return CreditCard
    case 'customer':
      return UserPlus
  }
}

function getStatusBadge(status?: ActivityItem['status']) {
  if (!status) return null
  
  const variants = {
    completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    pending: 'bg-amber-50 text-amber-700 border-amber-200',
    processing: 'bg-blue-50 text-blue-700 border-blue-200',
  }
  
  const icons = {
    completed: Check,
    pending: Clock,
    processing: Clock,
  }
  
  const Icon = icons[status]
  
  return (
    <Badge variant="outline" className={cn("gap-1 text-[10px] font-medium", variants[status])}>
      <Icon className="size-3" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  )
}

export function ActivityFeed() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y">
          {activityData.map((activity) => {
            const Icon = getActivityIcon(activity.type)
            return (
              <div
                key={activity.id}
                className="flex items-start gap-4 px-6 py-4 transition-colors hover:bg-muted/30"
              >
                <Avatar className="size-10 shrink-0">
                  <AvatarImage src={activity.avatar} />
                  <AvatarFallback className="bg-primary/5 text-xs font-medium text-primary">
                    {activity.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium leading-none">{activity.title}</p>
                    {getStatusBadge(activity.status)}
                  </div>
                  <p className="text-sm text-muted-foreground">{activity.description}</p>
                  <p className="text-xs text-muted-foreground/70">{activity.time}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
