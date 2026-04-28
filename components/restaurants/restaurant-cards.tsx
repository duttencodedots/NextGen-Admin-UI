'use client'

import * as React from 'react'
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Eye, 
  Check, 
  Ban, 
  Star,
  MapPin,
  Phone,
  Clock,
  TrendingUp
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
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
import { StatusBadge, type RestaurantStatus } from '@/components/common/status-badge'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface Restaurant {
  id: string
  name: string
  cuisine: string
  location: string
  phone: string
  rating: number
  totalOrders: number
  revenue: number
  status: RestaurantStatus
  joinDate: string
  image?: string
  avgDeliveryTime: string
}

const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'The Italian Kitchen',
    cuisine: 'Italian',
    location: 'Downtown, NYC',
    phone: '+1 (555) 123-4567',
    rating: 4.8,
    totalOrders: 1245,
    revenue: 89500,
    status: 'approved',
    joinDate: '2023-06-15',
    avgDeliveryTime: '32 min',
  },
  {
    id: '2',
    name: 'Sushi Paradise',
    cuisine: 'Japanese',
    location: 'Midtown, NYC',
    phone: '+1 (555) 234-5678',
    rating: 4.9,
    totalOrders: 987,
    revenue: 76200,
    status: 'approved',
    joinDate: '2023-08-20',
    avgDeliveryTime: '28 min',
  },
  {
    id: '3',
    name: 'BBQ Masters',
    cuisine: 'American BBQ',
    location: 'Brooklyn, NYC',
    phone: '+1 (555) 345-6789',
    rating: 4.6,
    totalOrders: 2100,
    revenue: 145000,
    status: 'approved',
    joinDate: '2023-03-10',
    avgDeliveryTime: '45 min',
  },
  {
    id: '4',
    name: 'Mediterranean Delights',
    cuisine: 'Mediterranean',
    location: 'Queens, NYC',
    phone: '+1 (555) 456-7890',
    rating: 4.7,
    totalOrders: 654,
    revenue: 48900,
    status: 'pending',
    joinDate: '2024-01-10',
    avgDeliveryTime: 'N/A',
  },
  {
    id: '5',
    name: 'Thai Express',
    cuisine: 'Thai',
    location: 'SoHo, NYC',
    phone: '+1 (555) 567-8901',
    rating: 4.5,
    totalOrders: 432,
    revenue: 32100,
    status: 'suspended',
    joinDate: '2023-09-05',
    avgDeliveryTime: '38 min',
  },
  {
    id: '6',
    name: 'Green Garden',
    cuisine: 'Vegan',
    location: 'East Village, NYC',
    phone: '+1 (555) 678-9012',
    rating: 4.8,
    totalOrders: 876,
    revenue: 54300,
    status: 'approved',
    joinDate: '2023-07-22',
    avgDeliveryTime: '25 min',
  },
  {
    id: '7',
    name: 'Seafood Harbor',
    cuisine: 'Seafood',
    location: 'Chelsea, NYC',
    phone: '+1 (555) 789-0123',
    rating: 0,
    totalOrders: 0,
    revenue: 0,
    status: 'pending',
    joinDate: '2024-01-14',
    avgDeliveryTime: 'N/A',
  },
  {
    id: '8',
    name: 'Taco Fiesta',
    cuisine: 'Mexican',
    location: 'Harlem, NYC',
    phone: '+1 (555) 890-1234',
    rating: 4.4,
    totalOrders: 567,
    revenue: 38700,
    status: 'approved',
    joinDate: '2023-11-01',
    avgDeliveryTime: '30 min',
  },
]

function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <Card className="group relative overflow-hidden border-0 shadow-sm transition-all duration-200 hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <Avatar className="size-14 rounded-xl">
            <AvatarImage src={restaurant.image} />
            <AvatarFallback className="rounded-xl bg-primary/5 text-lg font-semibold text-primary">
              {restaurant.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold">{restaurant.name}</h3>
                <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={restaurant.status} />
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
                      View Profile
                    </DropdownMenuItem>
                    {restaurant.status === 'pending' && (
                      <DropdownMenuItem className="text-emerald-600">
                        <Check className="mr-2 size-4" />
                        Approve
                      </DropdownMenuItem>
                    )}
                    {restaurant.status !== 'suspended' && (
                      <DropdownMenuItem className="text-destructive">
                        <Ban className="mr-2 size-4" />
                        Suspend
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="size-3.5" />
                {restaurant.location}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="size-3.5" />
                {restaurant.avgDeliveryTime}
              </div>
              {restaurant.rating > 0 && (
                <div className="flex items-center gap-1">
                  <Star className="size-3.5 fill-amber-400 text-amber-400" />
                  {restaurant.rating}
                </div>
              )}
            </div>

            {restaurant.status === 'approved' && (
              <div className="flex items-center gap-4 pt-2 border-t">
                <div>
                  <p className="text-xs text-muted-foreground">Orders</p>
                  <p className="text-sm font-semibold">{restaurant.totalOrders.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Revenue</p>
                  <p className="text-sm font-semibold">${(restaurant.revenue / 1000).toFixed(1)}k</p>
                </div>
                <div className="ml-auto">
                  <Badge variant="secondary" className="gap-1 text-xs">
                    <TrendingUp className="size-3" />
                    Active
                  </Badge>
                </div>
              </div>
            )}

            {restaurant.status === 'pending' && (
              <div className="flex gap-2 pt-2 border-t">
                <Button size="sm" className="flex-1 gap-1.5">
                  <Check className="size-3.5" />
                  Approve
                </Button>
                <Button size="sm" variant="outline" className="flex-1 gap-1.5">
                  <Eye className="size-3.5" />
                  Review
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function RestaurantCards() {
  const [searchQuery, setSearchQuery] = React.useState('')
  const [statusFilter, setStatusFilter] = React.useState<string>('all')
  
  const filterRestaurants = (status: string) => {
    return restaurants.filter(restaurant => {
      const matchesSearch = 
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.location.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesStatus = status === 'all' || restaurant.status === status
      
      return matchesSearch && matchesStatus
    })
  }

  const pendingCount = restaurants.filter(r => r.status === 'pending').length
  const approvedCount = restaurants.filter(r => r.status === 'approved').length
  const suspendedCount = restaurants.filter(r => r.status === 'suspended').length

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search restaurants by name, cuisine, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 pl-9"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for Status */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="all" className="gap-2">
            All
            <Badge variant="secondary" className="size-5 rounded-full p-0 text-[10px]">
              {restaurants.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="pending" className="gap-2">
            Pending
            <Badge variant="secondary" className="size-5 rounded-full p-0 text-[10px] bg-amber-100 text-amber-700">
              {pendingCount}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="approved" className="gap-2">
            Approved
            <Badge variant="secondary" className="size-5 rounded-full p-0 text-[10px] bg-emerald-100 text-emerald-700">
              {approvedCount}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="suspended" className="gap-2">
            Suspended
            <Badge variant="secondary" className="size-5 rounded-full p-0 text-[10px] bg-red-100 text-red-700">
              {suspendedCount}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {filterRestaurants('all').map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="pending" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {filterRestaurants('pending').map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="approved" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {filterRestaurants('approved').map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="suspended" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {filterRestaurants('suspended').map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
