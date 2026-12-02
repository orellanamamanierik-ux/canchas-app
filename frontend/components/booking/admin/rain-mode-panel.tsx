'use client'

import { DateCalendar } from '@/components/booking/date-calendar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { useBooking } from '@/hooks/use-booking'
import { RAIN_MODE_LABEL } from '@/lib/booking/config'
import { formatLongDate } from '@/lib/booking/dates'
import { isRainDay } from '@/lib/booking/rules'

interface RainModePanelProps {
  selectedDate: string
  onSelectDate: (date: string) => void
}

export function RainModePanel({ selectedDate, onSelectDate }: RainModePanelProps) {
  const { state, setRainDay } = useBooking()
  const isRainy = isRainDay(state, selectedDate)
  const affectedCount = state.reservations.filter((reservation) => reservation.date === selectedDate).length

  return (
    <Card>
      <CardHeader>
        <CardTitle>Fechas y clima</CardTitle>
        <CardDescription>Activá el modo lluvia para bloquear los turnos de un día.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <DateCalendar selectedDate={selectedDate} rainDates={state.rainDates} onSelect={onSelectDate} />

        <div className="flex items-center justify-between gap-4 rounded-lg border p-4">
          <div className="flex min-w-0 flex-col gap-1">
            <Label htmlFor="rain-mode">{RAIN_MODE_LABEL}</Label>
            <p className="text-sm text-muted-foreground capitalize">
              {formatLongDate(selectedDate)} · {affectedCount} {affectedCount === 1 ? 'turno' : 'turnos'}
            </p>
          </div>
          <Switch
            id="rain-mode"
            checked={isRainy}
            onCheckedChange={(checked) => setRainDay(selectedDate, checked)}
          />
        </div>
      </CardContent>
    </Card>
  )
}
