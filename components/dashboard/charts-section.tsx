'use client'

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const revenueData = [
  { day: 'Mon', revenue: 42500, orders: 245 },
  { day: 'Tue', revenue: 38200, orders: 218 },
  { day: 'Wed', revenue: 45800, orders: 267 },
  { day: 'Thu', revenue: 51200, orders: 289 },
  { day: 'Fri', revenue: 62400, orders: 342 },
  { day: 'Sat', revenue: 55800, orders: 312 },
  { day: 'Sun', revenue: 48600, orders: 278 },
]

const ordersByCategory = [
  { category: 'Corporate', orders: 4250 },
  { category: 'Events', orders: 3180 },
  { category: 'Daily Meals', orders: 2840 },
  { category: 'Meetings', orders: 1620 },
  { category: 'Other', orders: 957 },
]

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-3 shadow-lg">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {payload.map((item: any, index: number) => (
          <p key={index} className="text-sm text-muted-foreground">
            {item.name}: <span className="font-medium text-foreground">
              {item.name === 'revenue' ? `$${item.value.toLocaleString()}` : item.value.toLocaleString()}
            </span>
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function ChartsSection() {
  return (
    <div className="grid gap-4 lg:grid-cols-7">
      {/* Revenue Chart */}
      <Card className="border-0 shadow-sm lg:col-span-4">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Revenue Overview</CardTitle>
          <CardDescription>Daily revenue trend for the current week</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(142.1 76.2% 36.3%)" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="hsl(142.1 76.2% 36.3%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  dy={8}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  dx={-8}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="revenue"
                  stroke="hsl(142.1 76.2% 36.3%)"
                  strokeWidth={2}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Orders by Category Chart */}
      <Card className="border-0 shadow-sm lg:col-span-3">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Orders by Category</CardTitle>
          <CardDescription>Distribution of orders by type</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ordersByCategory} layout="vertical" margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" horizontal={false} />
                <XAxis 
                  type="number" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  tickFormatter={(value) => value.toLocaleString()}
                />
                <YAxis 
                  type="category" 
                  dataKey="category" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  width={80}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="orders" 
                  name="orders"
                  fill="hsl(221.2 83.2% 53.3%)" 
                  radius={[0, 4, 4, 0]}
                  barSize={24}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
