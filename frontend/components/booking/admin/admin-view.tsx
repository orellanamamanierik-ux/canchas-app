'use client'

import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { ReservationDialog } from '@/components/booking/reservation-dialog'
import { RainModePanel } from '@/components/booking/admin/rain-mode-panel'
import { ReservationsTable } from '@/components/booking/admin/reservations-table'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useBooking } from '@/hooks/use-booking'
import { COURTS, HOURS } from '@/lib/booking/config'
import { toISODate } from '@/lib/booking/dates'
import { sortReservations } from '@/lib/booking/rules'
import type { Reservation } from '@/lib/booking/types'

type ReservationDialogState = { type: 'create' } | { type: 'edit'; reservation: Reservation } | null

export function AdminView() {
  const { state, cancelReservation } = useBooking()
  const [selectedDate, setSelectedDate] = useState(() => toISODate(new Date()))
  const [dialog, setDialog] = useState<ReservationDialogState>(null)

  const reservations = sortReservations(state.reservations)

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
      <RainModePanel selectedDate={selectedDate} onSelectDate={setSelectedDate} />

      <Card>
        <CardHeader>
          <CardTitle>Listado de reservas</CardTitle>
          <CardDescription>
            {reservations.length} {reservations.length === 1 ? 'turno registrado' : 'turnos registrados'}
          </CardDescription>
          <CardAction>
            <Button type="button" onClick={() => setDialog({ type: 'create' })}>
              <Plus aria-hidden="true" />
              Nuevo turno
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <ReservationsTable
            reservations={reservations}
            state={state}
            onEdit={(reservation) => setDialog({ type: 'edit', reservation })}
            onCancel={cancelReservation}
            EditIcon={Pencil}
            CancelIcon={Trash2}
          />
        </CardContent>
      </Card>

      {dialog?.type === 'create' && (
        <ReservationDialog
          key="create"
          slot={{ courtId: COURTS[0].id, date: selectedDate, hour: HOURS[0] }}
          editableSlot
          onSaved={() => setDialog(null)}
          onClose={() => setDialog(null)}
        />
      )}
      {dialog?.type === 'edit' && (
        <ReservationDialog
          key={dialog.reservation.id}
          slot={dialog.reservation}
          reservation={dialog.reservation}
          editableSlot
          onSaved={() => setDialog(null)}
          onClose={() => setDialog(null)}
        />
      )}
    </div>
  )
}
