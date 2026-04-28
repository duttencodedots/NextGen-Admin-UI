'use client'

import * as React from 'react'
import { Search, Filter, MoreHorizontal, Eye, Printer, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { StatusBadge, type OrderStatus } from '@/components/common/status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface Order {
  id: string
  orderNumber: string
  customer: {
    name: string
    company: string
    avatar?: string
  }
  restaurant: {
    name: string
    avatar?: string
  }
  amount: number
  status: OrderStatus
  items: number
  date: string
  deliveryTime: string
}

const orders: Order[] = [
  {
    id: '1',
    orderNumber: '#12847',
    customer: { name: 'Sarah Chen', company: 'Acme Corp' },
    restaurant: { name: 'The Italian Kitchen' },
    amount: 1245.00,
    status: 'delivered',
    items: 45,
    date: '2024-01-15',
    deliveryTime: '12:30 PM',
  },
  {
    id: '2',
    orderNumber: '#12846',
    customer: { name: 'Michael Scott', company: 'Dunder Mifflin' },
    restaurant: { name: 'Sushi Paradise' },
    amount: 892.50,
    status: 'preparing',
    items: 32,
    date: '2024-01-15',
    deliveryTime: '1:00 PM',
  },
  {
    id: '3',
    orderNumber: '#12845',
    customer: { name: 'Emily Watson', company: 'Global Media' },
    restaurant: { name: 'BBQ Masters' },
    amount: 3890.00,
    status: 'confirmed',
    items: 120,
    date: '2024-01-15',
    deliveryTime: '11:45 AM',
  },
  {
    id: '4',
    orderNumber: '#12844',
    customer: { name: 'James Wilson', company: 'TechStart Inc' },
    restaurant: { name: 'Mediterranean Delights' },
    amount: 567.25,
    status: 'pending',
    items: 18,
    date: '2024-01-14',
    deliveryTime: '12:00 PM',
  },
  {
    id: '5',
    orderNumber: '#12843',
    customer: { name: 'Lisa Park', company: 'Creative Studios' },
    restaurant: { name: 'Thai Express' },
    amount: 1120.00,
    status: 'cancelled',
    items: 40,
    date: '2024-01-14',
    deliveryTime: '1:30 PM',
  },
  {
    id: '6',
    orderNumber: '#12842',
    customer: { name: 'David Kim', company: 'Finance Pro' },
    restaurant: { name: 'The Italian Kitchen' },
    amount: 2340.00,
    status: 'delivered',
    items: 85,
    date: '2024-01-14',
    deliveryTime: '12:15 PM',
  },
  {
    id: '7',
    orderNumber: '#12841',
    customer: { name: 'Anna Martinez', company: 'Health Corp' },
    restaurant: { name: 'Green Garden' },
    amount: 780.50,
    status: 'delivered',
    items: 25,
    date: '2024-01-13',
    deliveryTime: '11:30 AM',
  },
  {
    id: '8',
    orderNumber: '#12840',
    customer: { name: 'Robert Brown', company: 'Legal Partners' },
    restaurant: { name: 'Seafood Harbor' },
    amount: 1560.00,
    status: 'preparing',
    items: 55,
    date: '2024-01-13',
    deliveryTime: '12:45 PM',
  },
]

export function OrdersTable() {
  const [searchQuery, setSearchQuery] = React.useState('')
  const [statusFilter, setStatusFilter] = React.useState<string>('all')
  
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.restaurant.name.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base font-semibold">All Orders</CardTitle>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 w-full pl-9 sm:w-64"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="h-9 w-full sm:w-36">
                <Filter className="mr-2 size-4" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="preparing">Preparing</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-6">Order</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Restaurant</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="pr-6 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order) => (
              <TableRow key={order.id} className="group">
                <TableCell className="pl-6 font-medium">
                  {order.orderNumber}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="size-8">
                      <AvatarImage src={order.customer.avatar} />
                      <AvatarFallback className="bg-primary/5 text-xs font-medium text-primary">
                        {order.customer.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{order.customer.name}</p>
                      <p className="text-xs text-muted-foreground">{order.customer.company}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="size-6">
                      <AvatarImage src={order.restaurant.avatar} />
                      <AvatarFallback className="bg-muted text-[10px] font-medium">
                        {order.restaurant.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{order.restaurant.name}</span>
                  </div>
                </TableCell>
                <TableCell className="font-medium">
                  ${order.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {order.items} items
                </TableCell>
                <TableCell>
                  <StatusBadge status={order.status} />
                </TableCell>
                <TableCell className="text-muted-foreground">
                  <div>
                    <p className="text-sm">{new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                    <p className="text-xs">{order.deliveryTime}</p>
                  </div>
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
                        <span className="sr-only">Actions</span>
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
                        <Printer className="mr-2 size-4" />
                        Print Invoice
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <X className="mr-2 size-4" />
                        Cancel Order
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {filteredOrders.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-sm text-muted-foreground">No orders found matching your criteria.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
