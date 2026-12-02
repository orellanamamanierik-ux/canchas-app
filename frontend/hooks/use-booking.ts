'use client'

import { useCallback } from 'react'
import useSWR, { useSWRConfig } from 'swr'
import { toISODate } from '@/lib/booking/dates'
import { getSlotError } from '@/lib/booking/rules'
import { createSeedState } from '@/lib/booking/seed'
import type { BookingState, ReservationInput } from '@/lib/booking/types'

const BOOKING_STORE_KEY = 'booking-store'
const initialState = createSeedState(toISODate(new Date()))

export function useBooking() {
  const { mutate } = useSWRConfig()
  const { data: state = initialState } = useSWR<BookingState>(BOOKING_STORE_KEY, null, {
    fallbackData: initialState,
    revalidateOnFocus: false,
  })

  const update = useCallback(
    (updater: (current: BookingState) => BookingState) => {
      void mutate<BookingState>(BOOKING_STORE_KEY, (current) => updater(current ?? initialState), {
        revalidate: false,
      })
    },
    [mutate],
  )

  const saveReservation = useCallback(
    (input: ReservationInput, reservationId?: string): string | null => {
      const error = getSlotError(state, input, reservationId)
      if (error) return error

      update((current) => ({
        ...current,
        reservations: reservationId
          ? current.reservations.map((reservation) =>
              reservation.id === reservationId ? { ...input, id: reservation.id } : reservation,
            )
          : [...current.reservations, { ...input, id: crypto.randomUUID() }],
      }))
      return null
    },
    [state, update],
  )

  const cancelReservation = useCallback(
    (reservationId: string) => {
      update((current) => ({
        ...current,
        reservations: current.reservations.filter((reservation) => reservation.id !== reservationId),
      }))
    },
    [update],
  )

  const setRainDay = useCallback(
    (date: string, isRainy: boolean) => {
      update((current) => ({
        ...current,
        rainDates: isRainy
          ? [...new Set([...current.rainDates, date])]
          : current.rainDates.filter((rainDate) => rainDate !== date),
      }))
    },
    [update],
  )

  return { state, saveReservation, cancelReservation, setRainDay }
}
