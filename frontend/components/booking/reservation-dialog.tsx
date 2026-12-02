'use client'

import { useState, type FormEvent } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useBooking } from '@/hooks/use-booking'
import { COURTS, HOURS, PAYMENT_OPTIONS, getCourtLabel } from '@/lib/booking/config'
import { formatHourRange, formatLongDate } from '@/lib/booking/dates'
import type { PaymentOption, Reservation, SlotRef } from '@/lib/booking/types'

interface ReservationDialogProps {
  slot: SlotRef
  reservation?: Reservation
  editableSlot?: boolean
  onSaved: () => void
  onClose: () => void
}

const courtItems = COURTS.map((court) => ({ value: court.id, label: getCourtLabel(court.id) }))
const hourItems = HOURS.map((hour) => ({ value: String(hour), label: formatHourRange(hour) }))
const paymentItems = PAYMENT_OPTIONS.map((option) => ({ value: option.value, label: option.label }))

export function ReservationDialog({
  slot,
  reservation,
  editableSlot = false,
  onSaved,
  onClose,
}: ReservationDialogProps) {
  const { saveReservation } = useBooking()
  const [courtId, setCourtId] = useState(slot.courtId)
  const [date, setDate] = useState(slot.date)
  const [hour, setHour] = useState(slot.hour)
  const [clientName, setClientName] = useState(reservation?.clientName ?? '')
  const [phone, setPhone] = useState(reservation?.phone ?? '')
  const [payment, setPayment] = useState<PaymentOption>(reservation?.payment ?? 'sin-sena')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const title = reservation ? 'Editar turno' : editableSlot ? 'Nuevo turno manual' : 'Reservar turno'
  const selectedPayment = PAYMENT_OPTIONS.find((option) => option.value === payment)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const error = saveReservation(
      { courtId, date, hour, clientName: clientName.trim(), phone: phone.trim(), payment },
      reservation?.id,
    )
    if (error) {
      setErrorMessage(error)
      return
    }
    onSaved()
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {editableSlot
              ? 'Completá los datos del turno. Los cambios se reflejan al instante en la grilla.'
              : `${getCourtLabel(courtId)} · ${formatLongDate(date)} · ${formatHourRange(hour)}`}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {editableSlot && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2 sm:col-span-2">
                <Label htmlFor="reservation-court">Cancha</Label>
                <Select items={courtItems} value={courtId} onValueChange={(value) => value && setCourtId(value)}>
                  <SelectTrigger id="reservation-court" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {courtItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="reservation-date">Fecha</Label>
                <Input
                  id="reservation-date"
                  type="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="reservation-hour">Horario</Label>
                <Select
                  items={hourItems}
                  value={String(hour)}
                  onValueChange={(value) => value && setHour(Number(value))}
                >
                  <SelectTrigger id="reservation-hour" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {hourItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <Label htmlFor="client-name">Nombre del cliente</Label>
            <Input
              id="client-name"
              value={clientName}
              onChange={(event) => setClientName(event.target.value)}
              required
              minLength={2}
              maxLength={80}
              autoComplete="name"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="client-phone">Teléfono</Label>
            <Input
              id="client-phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
              pattern="[+0-9 ()\-]{6,20}"
              title="Entre 6 y 20 caracteres: números, espacios, +, guiones o paréntesis"
              autoComplete="tel"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="payment-option">Seña / pago</Label>
            <Select
              items={paymentItems}
              value={payment}
              onValueChange={(value) => value && setPayment(value as PaymentOption)}
            >
              <SelectTrigger id="payment-option" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {paymentItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedPayment && <p className="text-sm text-muted-foreground">{selectedPayment.description}</p>}
          </div>

          {errorMessage && (
            <Alert variant="destructive" role="alert">
              <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">{reservation ? 'Guardar cambios' : 'Confirmar reserva'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
