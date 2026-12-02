import { addDays } from './dates'
import type { BookingState } from './types'

export function createSeedState(today: string): BookingState {
  const tomorrow = addDays(today, 1)
  const rainyDay = addDays(today, 2)

  return {
    rainDates: [rainyDay],
    reservations: [
      {
        id: 'seed-1',
        courtId: 'f5-1',
        date: today,
        hour: 15,
        clientName: 'Juan Pérez',
        phone: '+54 11 5555-1234',
        payment: 'sena',
      },
      {
        id: 'seed-2',
        courtId: 'f7-1',
        date: today,
        hour: 18,
        clientName: 'Halcones FC',
        phone: '+54 11 5555-9876',
        payment: 'pago-total',
      },
      {
        id: 'seed-3',
        courtId: 'pd-1',
        date: tomorrow,
        hour: 19,
        clientName: 'Laura Gómez',
        phone: '+54 11 5555-4455',
        payment: 'sin-sena',
      },
      {
        id: 'seed-4',
        courtId: 'f5-2',
        date: rainyDay,
        hour: 20,
        clientName: 'Martín Ruiz',
        phone: '+54 11 5555-2020',
        payment: 'sena',
      },
    ],
  }
}
