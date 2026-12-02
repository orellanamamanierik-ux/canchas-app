import type { LucideIcon } from 'lucide-react'
import { StatusBadge } from '@/components/booking/status-badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { PAYMENT_OPTIONS, getCourtLabel } from '@/lib/booking/config'
import { formatHourRange, formatLongDate } from '@/lib/booking/dates'
import { getReservationStatus } from '@/lib/booking/rules'
import type { BookingState, Reservation } from '@/lib/booking/types'

interface ReservationsTableProps {
  reservations: Reservation[]
  state: BookingState
  onEdit: (reservation: Reservation) => void
  onCancel: (reservationId: string) => void
  EditIcon: LucideIcon
  CancelIcon: LucideIcon
}

export function ReservationsTable({
  reservations,
  state,
  onEdit,
  onCancel,
  EditIcon,
  CancelIcon,
}: ReservationsTableProps) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableCaption className="sr-only">Reservas registradas, ordenadas por fecha y horario</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Cancha</TableHead>
            <TableHead>Fecha</TableHead>
            <TableHead>Horario</TableHead>
            <TableHead>Cliente</TableHead>
            <TableHead>Teléfono</TableHead>
            <TableHead>Pago</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>
              <span className="sr-only">Acciones</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reservations.length === 0 && (
            <TableRow>
              <TableCell colSpan={8} className="py-8 text-center text-muted-foreground">
                No hay reservas registradas.
              </TableCell>
            </TableRow>
          )}
          {reservations.map((reservation) => {
            const paymentLabel = PAYMENT_OPTIONS.find((option) => option.value === reservation.payment)?.label
            return (
              <TableRow key={reservation.id}>
                <TableCell className="font-medium">{getCourtLabel(reservation.courtId)}</TableCell>
                <TableCell className="capitalize">{formatLongDate(reservation.date)}</TableCell>
                <TableCell className="whitespace-nowrap">{formatHourRange(reservation.hour)}</TableCell>
                <TableCell>{reservation.clientName}</TableCell>
                <TableCell className="whitespace-nowrap">{reservation.phone}</TableCell>
                <TableCell>{paymentLabel}</TableCell>
                <TableCell>
                  <StatusBadge status={getReservationStatus(state, reservation)} />
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Editar turno de ${reservation.clientName}`}
                      onClick={() => onEdit(reservation)}
                    >
                      <EditIcon />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Cancelar turno de ${reservation.clientName}`}
                      onClick={() => onCancel(reservation.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <CancelIcon />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
