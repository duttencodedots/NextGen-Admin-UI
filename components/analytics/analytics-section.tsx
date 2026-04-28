'use client'

import * as React from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { Download, Calendar, TrendingUp, Users, ShoppingCart, DollarSign } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const revenueData = [
  { month: 'Jan', revenue: 186000, orders: 4200 },
  { month: 'Feb', revenue: 205000, orders: 4800 },
  { month: 'Mar', revenue: 237000, orders: 5400 },
  { month: 'Apr', revenue: 245000, orders: 5600 },
  { month: 'May', revenue: 298000, orders: 6800 },
  { month: 'Jun', revenue: 312000, orders: 7200 },
  { month: 'Jul', revenue: 287000, orders: 6500 },
  { month: 'Aug', revenue: 295000, orders: 6700 },
  { month: 'Sep', revenue: 324000, orders: 7500 },
  { month: 'Oct', revenue: 356000, orders: 8200 },
  { month: 'Nov', revenue: 378000, orders: 8700 },
  { month: 'Dec', revenue: 402000, orders: 9200 },
]

const customerGrowthData = [
  { month: 'Jan', customers: 2100, newCustomers: 320 },
  { month: 'Feb', customers: 2380, newCustomers: 280 },
  { month: 'Mar', customers: 2720, newCustomers: 340 },
  { month: 'Apr', customers: 3100, newCustomers: 380 },
  { month: 'May', customers: 3580, newCustomers: 480 },
  { month: 'Jun', customers: 4120, newCustomers: 540 },
  { month: 'Jul', customers: 4580, newCustomers: 460 },
  { month: 'Aug', customers: 5100, newCustomers: 520 },
  { month: 'Sep', customers: 5780, newCustomers: 680 },
  { month: 'Oct', customers: 6420, newCustomers: 640 },
  { month: 'Nov', customers: 7200, newCustomers: 780 },
  { month: 'Dec', customers: 8120, newCustomers: 920 },
]

const categoryData = [
  { name: 'Corporate Events', value: 42, color: 'hsl(142.1 76.2% 36.3%)' },
  { name: 'Daily Meals', value: 28, color: 'hsl(221.2 83.2% 53.3%)' },
  { name: 'Meetings', value: 18, color: 'hsl(47.9 95.8% 53.1%)' },
  { name: 'Other', value: 12, color: 'hsl(346.8 77.2% 49.8%)' },
]

const topRestaurantsData = [
  { name: 'The Italian Kitchen', orders: 1245, revenue: 89500 },
  { name: 'BBQ Masters', orders: 2100, revenue: 145000 },
  { name: 'Sushi Paradise', orders: 987, revenue: 76200 },
  { name: 'Green Garden', orders: 876, revenue: 54300 },
  { name: 'Mediterranean Delights', orders: 654, revenue: 48900 },
]

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-3 shadow-lg">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {payload.map((item: any, index: number) => (
          <p key={index} className="text-sm text-muted-foreground">
            {item.name}: <span className="font-medium text-foreground">
              {item.name === 'revenue' || item.name === 'Revenue' 
                ? `$${item.value.toLocaleString()}` 
                : item.value.toLocaleString()}
            </span>
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function AnalyticsSection() {
  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="size-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Date Range:</span>
              <Select defaultValue="12months">
                <SelectTrigger className="h-8 w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                  <SelectItem value="90days">Last 90 days</SelectItem>
                  <SelectItem value="12months">Last 12 months</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="size-4" />
                Export CSV
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="size-4" />
                Export PDF
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">$3.52M</p>
                <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="size-3" />+24.5% YoY
                </p>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-50">
                <DollarSign className="size-5 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold">81,100</p>
                <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="size-3" />+18.2% YoY
                </p>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-blue-50">
                <ShoppingCart className="size-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Customers</p>
                <p className="text-2xl font-bold">8,120</p>
                <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="size-3" />+286% YoY
                </p>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-amber-50">
                <Users className="size-5 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Order Value</p>
                <p className="text-2xl font-bold">$43.40</p>
                <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="size-3" />+5.3% YoY
                </p>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-rose-50">
                <TrendingUp className="size-5 text-rose-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-4 lg:grid-cols-7">
        <Card className="border-0 shadow-sm lg:col-span-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue over the past year</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="revenueGradient2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(142.1 76.2% 36.3%)" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="hsl(142.1 76.2% 36.3%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    name="Revenue"
                    stroke="hsl(142.1 76.2% 36.3%)"
                    strokeWidth={2}
                    fill="url(#revenueGradient2)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm lg:col-span-3">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Order Categories</CardTitle>
            <CardDescription>Distribution by order type</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="h-[300px] w-full flex items-center justify-center">
              <div className="relative">
                <ResponsiveContainer width={200} height={200}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 ml-4">
                {categoryData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div 
                      className="size-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                    <span className="text-sm font-medium ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Customer Growth</CardTitle>
            <CardDescription>Total and new customers over time</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={customerGrowthData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="customers"
                    name="Total Customers"
                    stroke="hsl(221.2 83.2% 53.3%)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="newCustomers"
                    name="New Customers"
                    stroke="hsl(142.1 76.2% 36.3%)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Top Restaurants</CardTitle>
            <CardDescription>Best performing restaurant partners</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topRestaurantsData} layout="vertical" margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" horizontal={false} />
                  <XAxis 
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  />
                  <YAxis 
                    type="category"
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                    width={120}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar 
                    dataKey="revenue" 
                    name="revenue"
                    fill="hsl(221.2 83.2% 53.3%)"
                    radius={[0, 4, 4, 0]}
                    barSize={16}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
