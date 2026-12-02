import type {
  BookingState,
  PaymentOption,
  Reservation,
  ReservationInput,
  ReservationStatus,
  SlotRef,
  SlotStatus,
} from './types'

export function isRainDay(state: BookingState, date: string): boolean {
  return state.rainDates.includes(date)
}

function getPaymentStatus(payment: PaymentOption): Exclude<ReservationStatus, 'suspendida'> {
  return payment === 'sin-sena' ? 'pendiente' : 'confirmada'
}

export function getReservationStatus(state: BookingState, reservation: Reservation): ReservationStatus {
  return isRainDay(state, reservation.date) ? 'suspendida' : getPaymentStatus(reservation.payment)
}

function isSameSlot(a: SlotRef, b: SlotRef): boolean {
  return a.courtId === b.courtId && a.date === b.date && a.hour === b.hour
}

export function getSlotStatus(state: BookingState, slot: SlotRef): SlotStatus {
  if (isRainDay(state, slot.date)) return 'rain'
  return state.reservations.some((reservation) => isSameSlot(reservation, slot)) ? 'occupied' : 'available'
}

export function getSlotError(state: BookingState, input: ReservationInput, excludedReservationId?: string): string | null {
  if (isRainDay(state, input.date)) {
    return 'Ese día está suspendido por lluvia. No se pueden registrar turnos.'
  }
  const isOccupied = state.reservations.some(
    (reservation) => reservation.id !== excludedReservationId && isSameSlot(reservation, input),
  )
  return isOccupied ? 'Ese turno ya está reservado para la cancha seleccionada.' : null
}

export function sortReservations(reservations: Reservation[]): Reservation[] {
  return [...reservations].sort(
    (a, b) => a.date.localeCompare(b.date) || a.hour - b.hour || a.courtId.localeCompare(b.courtId),
  )
}
