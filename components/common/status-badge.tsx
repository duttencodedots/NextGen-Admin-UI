import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'delivered' | 'cancelled'
export type RestaurantStatus = 'pending' | 'approved' | 'suspended'
export type PayoutStatus = 'pending' | 'processing' | 'completed' | 'failed'

interface StatusBadgeProps {
  status: string
  type?: 'order' | 'restaurant' | 'payout'
}

const statusStyles: Record<string, { bg: string; text: string }> = {
  // Order statuses
  pending: { bg: 'bg-amber-50 border-amber-200', text: 'text-amber-700' },
  confirmed: { bg: 'bg-blue-50 border-blue-200', text: 'text-blue-700' },
  preparing: { bg: 'bg-indigo-50 border-indigo-200', text: 'text-indigo-700' },
  delivered: { bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-700' },
  cancelled: { bg: 'bg-red-50 border-red-200', text: 'text-red-700' },
  // Restaurant statuses
  approved: { bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-700' },
  suspended: { bg: 'bg-red-50 border-red-200', text: 'text-red-700' },
  // Payout statuses
  processing: { bg: 'bg-blue-50 border-blue-200', text: 'text-blue-700' },
  completed: { bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-700' },
  failed: { bg: 'bg-red-50 border-red-200', text: 'text-red-700' },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const style = statusStyles[status.toLowerCase()] || statusStyles.pending
  
  return (
    <Badge
      variant="outline"
      className={cn(
        'capitalize font-medium',
        style.bg,
        style.text
      )}
    >
      {status}
    </Badge>
  )
}
