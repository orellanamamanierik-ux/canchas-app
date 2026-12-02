'use client'

import { useSyncExternalStore } from 'react'
import { AdminView } from '@/components/booking/admin/admin-view'
import { ClientBookingView } from '@/components/booking/client/client-booking-view'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const subscribeToNothing = () => () => {}

export function BookingApp() {
  // Dates depend on the browser's timezone, so render only after hydration to avoid markup mismatches.
  const isMounted = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  )

  if (!isMounted) {
    return <div aria-busy="true" className="min-h-[60vh]" />
  }

  return (
    <Tabs defaultValue="reservar" className="gap-6">
      <TabsList>
        <TabsTrigger value="reservar">Reservar turno</TabsTrigger>
        <TabsTrigger value="admin">Panel de administrador</TabsTrigger>
      </TabsList>
      <TabsContent value="reservar">
        <ClientBookingView />
      </TabsContent>
      <TabsContent value="admin">
        <AdminView />
      </TabsContent>
    </Tabs>
  )
}
