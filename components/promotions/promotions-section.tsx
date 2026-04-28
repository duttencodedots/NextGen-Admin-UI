'use client'

import * as React from 'react'
import { 
  Plus, 
  Percent, 
  Calendar, 
  Users, 
  MoreHorizontal,
  Edit,
  Trash2,
  Copy,
  Tag
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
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
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'

interface Promotion {
  id: string
  code: string
  description: string
  discountType: 'percentage' | 'fixed'
  discountValue: number
  usageLimit: number
  usageCount: number
  expiryDate: string
  status: 'active' | 'expired' | 'scheduled'
  minOrderValue?: number
}

const promotions: Promotion[] = [
  {
    id: '1',
    code: 'WELCOME20',
    description: 'Welcome discount for new customers',
    discountType: 'percentage',
    discountValue: 20,
    usageLimit: 500,
    usageCount: 234,
    expiryDate: '2024-02-28',
    status: 'active',
    minOrderValue: 50,
  },
  {
    id: '2',
    code: 'CORPORATE15',
    description: 'Corporate customer discount',
    discountType: 'percentage',
    discountValue: 15,
    usageLimit: 1000,
    usageCount: 567,
    expiryDate: '2024-03-31',
    status: 'active',
    minOrderValue: 200,
  },
  {
    id: '3',
    code: 'FLAT50OFF',
    description: '$50 off on orders above $300',
    discountType: 'fixed',
    discountValue: 50,
    usageLimit: 200,
    usageCount: 189,
    expiryDate: '2024-01-20',
    status: 'active',
    minOrderValue: 300,
  },
  {
    id: '4',
    code: 'LUNCH10',
    description: '10% off on lunch orders',
    discountType: 'percentage',
    discountValue: 10,
    usageLimit: 300,
    usageCount: 300,
    expiryDate: '2024-01-10',
    status: 'expired',
  },
  {
    id: '5',
    code: 'SPRING25',
    description: 'Spring season special',
    discountType: 'percentage',
    discountValue: 25,
    usageLimit: 400,
    usageCount: 0,
    expiryDate: '2024-04-30',
    status: 'scheduled',
    minOrderValue: 100,
  },
]

function PromotionCard({ promotion }: { promotion: Promotion }) {
  const usagePercentage = (promotion.usageCount / promotion.usageLimit) * 100
  const isExpiringSoon = new Date(promotion.expiryDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  
  return (
    <Card className="group relative overflow-hidden border-0 shadow-sm transition-all duration-200 hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              "flex size-10 items-center justify-center rounded-lg",
              promotion.status === 'active' ? 'bg-emerald-50' : 
              promotion.status === 'expired' ? 'bg-gray-100' : 'bg-blue-50'
            )}>
              <Tag className={cn(
                "size-5",
                promotion.status === 'active' ? 'text-emerald-600' : 
                promotion.status === 'expired' ? 'text-gray-500' : 'text-blue-600'
              )} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold font-mono">{promotion.code}</h3>
                <Badge 
                  variant="outline" 
                  className={cn(
                    'text-xs capitalize',
                    promotion.status === 'active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                    promotion.status === 'expired' ? 'bg-gray-50 text-gray-600 border-gray-200' :
                    'bg-blue-50 text-blue-700 border-blue-200'
                  )}
                >
                  {promotion.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{promotion.description}</p>
            </div>
          </div>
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
                <Edit className="mr-2 size-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Copy className="mr-2 size-4" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <Trash2 className="mr-2 size-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Percent className="size-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Discount</p>
              <p className="text-sm font-semibold">
                {promotion.discountType === 'percentage' 
                  ? `${promotion.discountValue}%` 
                  : `$${promotion.discountValue}`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="size-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Expires</p>
              <p className={cn(
                "text-sm font-semibold",
                isExpiringSoon && promotion.status === 'active' && "text-amber-600"
              )}>
                {new Date(promotion.expiryDate).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Users className="size-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Usage</p>
              <p className="text-sm font-semibold">
                {promotion.usageCount}/{promotion.usageLimit}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Usage Progress</span>
            <span className="font-medium">{usagePercentage.toFixed(0)}%</span>
          </div>
          <Progress 
            value={usagePercentage} 
            className={cn(
              "h-2",
              usagePercentage >= 90 && "[&>div]:bg-amber-500"
            )}
          />
        </div>
      </CardContent>
    </Card>
  )
}

function CreatePromotionDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="size-4" />
          Create Promotion
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Promotion</DialogTitle>
          <DialogDescription>
            Create a new promotional code for your customers.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <FieldGroup>
            <Field>
              <FieldLabel>Promotion Code</FieldLabel>
              <Input placeholder="e.g., SUMMER20" className="font-mono uppercase" />
            </Field>
          </FieldGroup>
          <FieldGroup>
            <Field>
              <FieldLabel>Description</FieldLabel>
              <Input placeholder="Brief description of the promotion" />
            </Field>
          </FieldGroup>
          <div className="grid grid-cols-2 gap-4">
            <FieldGroup>
              <Field>
                <FieldLabel>Discount Type</FieldLabel>
                <Select defaultValue="percentage">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage (%)</SelectItem>
                    <SelectItem value="fixed">Fixed Amount ($)</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
            <FieldGroup>
              <Field>
                <FieldLabel>Discount Value</FieldLabel>
                <Input type="number" placeholder="20" />
              </Field>
            </FieldGroup>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <FieldGroup>
              <Field>
                <FieldLabel>Usage Limit</FieldLabel>
                <Input type="number" placeholder="100" />
              </Field>
            </FieldGroup>
            <FieldGroup>
              <Field>
                <FieldLabel>Expiry Date</FieldLabel>
                <Input type="date" />
              </Field>
            </FieldGroup>
          </div>
          <FieldGroup>
            <Field>
              <FieldLabel>Min. Order Value (Optional)</FieldLabel>
              <Input type="number" placeholder="50" />
            </Field>
          </FieldGroup>
        </div>
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Create Promotion</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function PromotionsSection() {
  const activePromotions = promotions.filter(p => p.status === 'active')
  const expiredPromotions = promotions.filter(p => p.status === 'expired')
  const scheduledPromotions = promotions.filter(p => p.status === 'scheduled')

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Promotions</p>
                <p className="text-2xl font-bold">{activePromotions.length}</p>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-50">
                <Tag className="size-5 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Uses</p>
                <p className="text-2xl font-bold">
                  {promotions.reduce((acc, p) => acc + p.usageCount, 0).toLocaleString()}
                </p>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-blue-50">
                <Users className="size-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Scheduled</p>
                <p className="text-2xl font-bold">{scheduledPromotions.length}</p>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-amber-50">
                <Calendar className="size-5 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Promotions Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">All Promotions</h2>
          <CreatePromotionDialog />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {promotions.map((promotion) => (
            <PromotionCard key={promotion.id} promotion={promotion} />
          ))}
        </div>
      </div>
    </div>
  )
}
