import { Badge } from '@/components/ui/badge'
import { STATUS_LABELS, STATUS_STYLES } from '@/lib/booking/config'
import { cn } from '@/lib/utils'
import type { ReservationStatus } from '@/lib/booking/types'

export function StatusBadge({ status }: { status: ReservationStatus }) {
  return (
    <Badge variant="outline" className={cn('font-medium', STATUS_STYLES[status])}>
      {STATUS_LABELS[status]}
    </Badge>
  )
}
