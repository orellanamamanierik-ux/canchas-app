'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { AvailabilityGrid } from '@/components/booking/client/availability-grid'
import { CourtTypeSelector } from '@/components/booking/client/court-type-selector'
import { RainNotice } from '@/components/booking/client/rain-notice'
import { DateCalendar } from '@/components/booking/date-calendar'
import { ReservationDialog } from '@/components/booking/reservation-dialog'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useBooking } from '@/hooks/use-booking'
import { COURTS, getCourtLabel } from '@/lib/booking/config'
import { formatHourRange, formatLongDate, toISODate } from '@/lib/booking/dates'
import { isRainDay } from '@/lib/booking/rules'
import type { CourtType, SlotRef } from '@/lib/booking/types'

export function ClientBookingView() {
  const { state, saveReservation } = useBooking()
  const [todayISO] = useState(() => toISODate(new Date()))
  const [selectedDate, setSelectedDate] = useState(todayISO)
  const [courtType, setCourtType] = useState<CourtType>('futbol5')
  const [selectedSlot, setSelectedSlot] = useState<SlotRef | null>(null)
  const [confirmation, setConfirmation] = useState<string | null>(null)

  const courts = COURTS.filter((court) => court.type === courtType)
  const isRainy = isRainDay(state, selectedDate)

  function handleReservationSaved() {
    if (selectedSlot) {
      setConfirmation(
        `Turno reservado: ${getCourtLabel(selectedSlot.courtId)} · ${formatLongDate(selectedSlot.date)} · ${formatHourRange(selectedSlot.hour)}`,
      )
    }
    setSelectedSlot(null)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
      <aside className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Fecha</CardTitle>
            <CardDescription>Elegí el día para ver la disponibilidad.</CardDescription>
          </CardHeader>
          <CardContent>
            <DateCalendar
              selectedDate={selectedDate}
              rainDates={state.rainDates}
              minDate={todayISO}
              onSelect={setSelectedDate}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tipo de cancha</CardTitle>
          </CardHeader>
          <CardContent>
            <CourtTypeSelector value={courtType} onChange={setCourtType} />
          </CardContent>
        </Card>
      </aside>

      <section aria-labelledby="availability-title" className="flex min-w-0 flex-col gap-4">
        <div>
          <h2 id="availability-title" className="text-xl font-semibold capitalize">
            {formatLongDate(selectedDate)}
          </h2>
          <p className="text-sm text-muted-foreground">Turnos de una hora, de 14:00 a 23:00.</p>
        </div>

        {isRainy && <RainNotice />}

        {confirmation && (
          <div role="status">
            <Alert className="border-primary/30 bg-primary/5">
              <Check aria-hidden="true" />
              <AlertDescription>{confirmation}</AlertDescription>
            </Alert>
          </div>
        )}

        <AvailabilityGrid courts={courts} state={state} date={selectedDate} onSelect={setSelectedSlot} />
      </section>

      {selectedSlot && (
        <ReservationDialog
          slot={selectedSlot}
          onSaved={handleReservationSaved}
          onClose={() => setSelectedSlot(null)}
        />
      )}
    </div>
  )
}
