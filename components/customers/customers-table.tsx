'use client'

import * as React from 'react'
import { Search, MoreHorizontal, Eye, Mail, Ban, Building2 } from 'lucide-react'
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface Customer {
  id: string
  name: string
  email: string
  company: string
  companySize: string
  totalOrders: number
  totalSpend: number
  lastOrder: string
  status: 'active' | 'inactive'
  avatar?: string
}

const customers: Customer[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah.chen@acmecorp.com',
    company: 'Acme Corp',
    companySize: 'Enterprise',
    totalOrders: 156,
    totalSpend: 48750,
    lastOrder: '2024-01-15',
    status: 'active',
  },
  {
    id: '2',
    name: 'Michael Scott',
    email: 'michael@dundermifflin.com',
    company: 'Dunder Mifflin',
    companySize: 'Mid-Market',
    totalOrders: 89,
    totalSpend: 24320,
    lastOrder: '2024-01-14',
    status: 'active',
  },
  {
    id: '3',
    name: 'Emily Watson',
    email: 'emily.watson@globalmedia.com',
    company: 'Global Media',
    companySize: 'Enterprise',
    totalOrders: 234,
    totalSpend: 87650,
    lastOrder: '2024-01-15',
    status: 'active',
  },
  {
    id: '4',
    name: 'James Wilson',
    email: 'james@techstart.io',
    company: 'TechStart Inc',
    companySize: 'Startup',
    totalOrders: 45,
    totalSpend: 12890,
    lastOrder: '2024-01-12',
    status: 'active',
  },
  {
    id: '5',
    name: 'Lisa Park',
    email: 'lisa.park@creativestudios.com',
    company: 'Creative Studios',
    companySize: 'Mid-Market',
    totalOrders: 67,
    totalSpend: 19450,
    lastOrder: '2024-01-10',
    status: 'inactive',
  },
  {
    id: '6',
    name: 'David Kim',
    email: 'david.kim@financepro.com',
    company: 'Finance Pro',
    companySize: 'Enterprise',
    totalOrders: 189,
    totalSpend: 67800,
    lastOrder: '2024-01-14',
    status: 'active',
  },
  {
    id: '7',
    name: 'Anna Martinez',
    email: 'anna@healthcorp.org',
    company: 'Health Corp',
    companySize: 'Enterprise',
    totalOrders: 98,
    totalSpend: 34560,
    lastOrder: '2024-01-13',
    status: 'active',
  },
  {
    id: '8',
    name: 'Robert Brown',
    email: 'robert@legalpartners.com',
    company: 'Legal Partners',
    companySize: 'Mid-Market',
    totalOrders: 54,
    totalSpend: 21340,
    lastOrder: '2024-01-08',
    status: 'inactive',
  },
]

function CompanySizeBadge({ size }: { size: string }) {
  const styles = {
    Enterprise: 'bg-blue-50 text-blue-700 border-blue-200',
    'Mid-Market': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Startup: 'bg-amber-50 text-amber-700 border-amber-200',
  }
  
  return (
    <Badge variant="outline" className={cn('text-xs', styles[size as keyof typeof styles])}>
      {size}
    </Badge>
  )
}

export function CustomersTable() {
  const [searchQuery, setSearchQuery] = React.useState('')
  
  const filteredCustomers = customers.filter(customer => {
    return (
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.company.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base font-semibold">All Customers</CardTitle>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-full pl-9 sm:w-72"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-6">Customer</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Orders</TableHead>
              <TableHead>Total Spend</TableHead>
              <TableHead>Last Order</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="pr-6 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCustomers.map((customer) => (
              <TableRow key={customer.id} className="group">
                <TableCell className="pl-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-9">
                      <AvatarImage src={customer.avatar} />
                      <AvatarFallback className="bg-primary/5 text-xs font-medium text-primary">
                        {customer.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{customer.name}</p>
                      <p className="text-xs text-muted-foreground">{customer.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Building2 className="size-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm">{customer.company}</p>
                      <CompanySizeBadge size={customer.companySize} />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-medium">
                  {customer.totalOrders}
                </TableCell>
                <TableCell className="font-medium">
                  ${customer.totalSpend.toLocaleString()}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(customer.lastOrder).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={cn(
                      'capitalize',
                      customer.status === 'active' 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                        : 'bg-gray-50 text-gray-600 border-gray-200'
                    )}
                  >
                    {customer.status}
                  </Badge>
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
                        View Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Mail className="mr-2 size-4" />
                        Send Email
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Ban className="mr-2 size-4" />
                        Deactivate
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {filteredCustomers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-sm text-muted-foreground">No customers found matching your search.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
