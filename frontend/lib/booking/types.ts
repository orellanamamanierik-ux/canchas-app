export type CourtType = 'futbol5' | 'futbol7' | 'padel'

export interface Court {
  id: string
  name: string
  type: CourtType
}

export type PaymentOption = 'sin-sena' | 'sena' | 'pago-total'

export type ReservationStatus = 'confirmada' | 'pendiente' | 'suspendida'

export type SlotStatus = 'available' | 'occupied' | 'rain'

export interface SlotRef {
  courtId: string
  date: string
  hour: number
}

export interface ReservationInput extends SlotRef {
  clientName: string
  phone: string
  payment: PaymentOption
}

export interface Reservation extends ReservationInput {
  id: string
}

export interface BookingState {
  reservations: Reservation[]
  rainDates: string[]
}
