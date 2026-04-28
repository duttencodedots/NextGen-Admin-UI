'use client'

import * as React from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'
import { 
  DollarSign, 
  TrendingUp, 
  CreditCard, 
  Building2,
  MoreHorizontal,
  Eye,
  Download,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { StatusBadge, type PayoutStatus } from '@/components/common/status-badge'
import { Badge } from '@/components/ui/badge'

const earningsData = [
  { day: 'Mon', earnings: 12500, payouts: 8200 },
  { day: 'Tue', earnings: 10800, payouts: 7500 },
  { day: 'Wed', earnings: 14200, payouts: 9800 },
  { day: 'Thu', earnings: 15600, payouts: 11200 },
  { day: 'Fri', earnings: 18900, payouts: 14500 },
  { day: 'Sat', earnings: 16400, payouts: 12800 },
  { day: 'Sun', earnings: 13200, payouts: 9400 },
]

const paymentMethodsData = [
  { method: 'Card', amount: 245000 },
  { method: 'Bank', amount: 128000 },
  { method: 'Wallet', amount: 67000 },
  { method: 'Invoice', amount: 45000 },
]

interface Payout {
  id: string
  date: string
  amount: number
  restaurantCount: number
  status: PayoutStatus
  method: string
  reference: string
}

const payouts: Payout[] = [
  {
    id: '1',
    date: '2024-01-15',
    amount: 45600,
    restaurantCount: 28,
    status: 'completed',
    method: 'Bank Transfer',
    reference: 'PAY-2024-001',
  },
  {
    id: '2',
    date: '2024-01-14',
    amount: 38200,
    restaurantCount: 24,
    status: 'completed',
    method: 'Bank Transfer',
    reference: 'PAY-2024-002',
  },
  {
    id: '3',
    date: '2024-01-13',
    amount: 52100,
    restaurantCount: 32,
    status: 'processing',
    method: 'Bank Transfer',
    reference: 'PAY-2024-003',
  },
  {
    id: '4',
    date: '2024-01-12',
    amount: 41800,
    restaurantCount: 26,
    status: 'completed',
    method: 'Stripe',
    reference: 'PAY-2024-004',
  },
  {
    id: '5',
    date: '2024-01-11',
    amount: 35400,
    restaurantCount: 22,
    status: 'pending',
    method: 'Bank Transfer',
    reference: 'PAY-2024-005',
  },
  {
    id: '6',
    date: '2024-01-10',
    amount: 48900,
    restaurantCount: 30,
    status: 'failed',
    method: 'Stripe',
    reference: 'PAY-2024-006',
  },
]

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-3 shadow-lg">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {payload.map((item: any, index: number) => (
          <p key={index} className="text-sm text-muted-foreground">
            {item.name}: <span className="font-medium text-foreground">${item.value.toLocaleString()}</span>
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function PaymentsSection() {
  const totalEarnings = earningsData.reduce((acc, d) => acc + d.earnings, 0)
  const totalPayouts = earningsData.reduce((acc, d) => acc + d.payouts, 0)
  const platformFees = totalEarnings - totalPayouts

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Earnings</p>
                <p className="text-2xl font-bold">${(totalEarnings / 1000).toFixed(1)}k</p>
                <div className="flex items-center gap-1 text-sm text-emerald-600">
                  <ArrowUpRight className="size-4" />
                  <span>+12.5%</span>
                </div>
              </div>
              <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-50">
                <DollarSign className="size-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Payouts</p>
                <p className="text-2xl font-bold">${(totalPayouts / 1000).toFixed(1)}k</p>
                <div className="flex items-center gap-1 text-sm text-emerald-600">
                  <ArrowUpRight className="size-4" />
                  <span>+8.2%</span>
                </div>
              </div>
              <div className="flex size-12 items-center justify-center rounded-xl bg-blue-50">
                <CreditCard className="size-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Platform Fees</p>
                <p className="text-2xl font-bold">${(platformFees / 1000).toFixed(1)}k</p>
                <div className="flex items-center gap-1 text-sm text-emerald-600">
                  <ArrowUpRight className="size-4" />
                  <span>+15.3%</span>
                </div>
              </div>
              <div className="flex size-12 items-center justify-center rounded-xl bg-amber-50">
                <TrendingUp className="size-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Active Restaurants</p>
                <p className="text-2xl font-bold">342</p>
                <div className="flex items-center gap-1 text-sm text-red-600">
                  <ArrowDownRight className="size-4" />
                  <span>-2.4%</span>
                </div>
              </div>
              <div className="flex size-12 items-center justify-center rounded-xl bg-rose-50">
                <Building2 className="size-6 text-rose-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-7">
        <Card className="border-0 shadow-sm lg:col-span-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Earnings vs Payouts</CardTitle>
            <CardDescription>Weekly comparison of earnings and payouts</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={earningsData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(142.1 76.2% 36.3%)" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="hsl(142.1 76.2% 36.3%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="payoutsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(221.2 83.2% 53.3%)" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="hsl(221.2 83.2% 53.3%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                  <XAxis 
                    dataKey="day" 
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
                    dataKey="earnings"
                    name="earnings"
                    stroke="hsl(142.1 76.2% 36.3%)"
                    strokeWidth={2}
                    fill="url(#earningsGradient)"
                  />
                  <Area
                    type="monotone"
                    dataKey="payouts"
                    name="payouts"
                    stroke="hsl(221.2 83.2% 53.3%)"
                    strokeWidth={2}
                    fill="url(#payoutsGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm lg:col-span-3">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Payment Methods</CardTitle>
            <CardDescription>Distribution by payment method</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={paymentMethodsData} layout="vertical" margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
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
                    dataKey="method"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    width={60}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar 
                    dataKey="amount" 
                    name="amount"
                    fill="hsl(221.2 83.2% 53.3%)"
                    radius={[0, 4, 4, 0]}
                    barSize={20}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payouts Table */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold">Recent Payouts</CardTitle>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="size-4" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-6">Reference</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Restaurants</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="pr-6 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payouts.map((payout) => (
                <TableRow key={payout.id} className="group">
                  <TableCell className="pl-6 font-mono text-sm font-medium">
                    {payout.reference}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(payout.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </TableCell>
                  <TableCell className="font-medium">
                    ${payout.amount.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">
                      {payout.restaurantCount} restaurants
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {payout.method}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={payout.status} />
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon-sm"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Eye className="mr-2 size-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="mr-2 size-4" />
                          Download Receipt
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
