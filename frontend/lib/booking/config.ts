import type { Court, CourtType, PaymentOption, ReservationStatus } from './types'

export const COURTS: Court[] = [
  { id: 'f5-1', name: 'Cancha 1', type: 'futbol5' },
  { id: 'f5-2', name: 'Cancha 2', type: 'futbol5' },
  { id: 'f7-1', name: 'Cancha 1', type: 'futbol7' },
  { id: 'pd-1', name: 'Cancha 1', type: 'padel' },
  { id: 'pd-2', name: 'Cancha 2', type: 'padel' },
]

export const COURT_TYPE_OPTIONS: { value: CourtType; label: string }[] = [
  { value: 'futbol5', label: 'Fútbol 5' },
  { value: 'futbol7', label: 'Fútbol 7' },
  { value: 'padel', label: 'Pádel' },
]

export const COURT_TYPE_LABELS: Record<CourtType, string> = {
  futbol5: 'Fútbol 5',
  futbol7: 'Fútbol 7',
  padel: 'Pádel',
}

export const FIRST_HOUR = 14
export const LAST_HOUR = 23
export const HOURS = Array.from({ length: LAST_HOUR - FIRST_HOUR }, (_, index) => FIRST_HOUR + index)

export const PAYMENT_OPTIONS: { value: PaymentOption; label: string; description: string }[] = [
  {
    value: 'sin-sena',
    label: 'Sin seña',
    description: 'El turno queda pendiente hasta que se abone en la cancha.',
  },
  {
    value: 'sena',
    label: 'Seña (50%)',
    description: 'Con la seña el turno queda confirmado.',
  },
  {
    value: 'pago-total',
    label: 'Pago total',
    description: 'Turno confirmado con el pago completo.',
  },
]

export const STATUS_LABELS: Record<ReservationStatus, string> = {
  confirmada: 'Confirmada',
  pendiente: 'Pendiente',
  suspendida: 'Suspendida por lluvia',
}

export const STATUS_STYLES: Record<ReservationStatus, string> = {
  confirmada: 'border-primary/30 bg-primary/10 text-primary',
  pendiente: 'border-amber-300 bg-amber-100 text-amber-900',
  suspendida: 'border-sky-300 bg-sky-100 text-sky-900',
}

export const RAIN_WARNING = 'Día suspendido por lluvia - No se juega'
export const RAIN_MODE_LABEL = 'Modo Lluvia / Suspendido por mal tiempo'
export const RAIN_DAY_CLASS = 'bg-sky-100 font-semibold text-sky-900'

export function getCourtLabel(courtId: string): string {
  const court = COURTS.find((item) => item.id === courtId)
  return court ? `${COURT_TYPE_LABELS[court.type]} · ${court.name}` : 'Cancha desconocida'
}
