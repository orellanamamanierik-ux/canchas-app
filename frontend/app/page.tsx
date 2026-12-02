import { BookingApp } from '@/components/booking/booking-app'
import { SiteHeader } from '@/components/booking/site-header'

export default function Page() {
  return (
    <div className="min-h-screen bg-muted/40">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <BookingApp />
      </main>
    </div>
  )
}
