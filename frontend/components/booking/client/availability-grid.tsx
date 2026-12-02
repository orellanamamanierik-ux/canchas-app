import { cn } from '@/lib/utils'
import { HOURS } from '@/lib/booking/config'
import { formatHourRange, formatLongDate } from '@/lib/booking/dates'
import { getSlotStatus } from '@/lib/booking/rules'
import type { BookingState, Court, SlotRef, SlotStatus } from '@/lib/booking/types'

const SLOT_LABELS: Record<SlotStatus, string> = {
  available: 'Disponible',
  occupied: 'Ocupado',
  rain: 'Suspendido',
}

const SLOT_STYLES: Record<SlotStatus, string> = {
  available: 'border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground',
  occupied: 'border-border bg-muted text-muted-foreground',
  rain: 'border-sky-300 bg-sky-50 text-sky-900',
}

interface AvailabilityGridProps {
  courts: Court[]
  state: BookingState
  date: string
  onSelect: (slot: SlotRef) => void
}

export function AvailabilityGrid({ courts, state, date, onSelect }: AvailabilityGridProps) {
  return (
    <div className="overflow-x-auto rounded-xl border bg-card">
      <table className="w-full min-w-[32rem] border-collapse text-sm">
        <caption className="sr-only">Horarios disponibles para {formatLongDate(date)}</caption>
        <thead>
          <tr className="border-b bg-muted/50">
            <th scope="col" className="px-4 py-3 text-left font-medium text-muted-foreground">
              Horario
            </th>
            {courts.map((court) => (
              <th key={court.id} scope="col" className="px-3 py-3 text-center font-semibold">
                {court.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {HOURS.map((hour) => (
            <tr key={hour} className="border-b last:border-b-0">
              <th scope="row" className="px-4 py-3 text-left font-medium whitespace-nowrap">
                {formatHourRange(hour)}
              </th>
              {courts.map((court) => {
                const slot: SlotRef = { courtId: court.id, date, hour }
                const status = getSlotStatus(state, slot)
                return (
                  <td key={court.id} className="p-2">
                    <button
                      type="button"
                      disabled={status !== 'available'}
                      onClick={() => onSelect(slot)}
                      aria-label={`${court.name}, ${formatHourRange(hour)}: ${SLOT_LABELS[status]}`}
                      className={cn(
                        'min-h-11 w-full rounded-lg border px-2 text-xs font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed',
                        SLOT_STYLES[status],
                      )}
                    >
                      {SLOT_LABELS[status]}
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
