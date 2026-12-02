import { Trophy } from 'lucide-react'

export function SiteHeader() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-6">
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Trophy aria-hidden="true" className="size-5" />
        </span>
        <div>
          <p className="text-base leading-tight font-semibold">Canchas Reservas</p>
          <p className="text-sm text-muted-foreground">Fútbol 5 · Fútbol 7 · Pádel</p>
        </div>
      </div>
    </header>
  )
}
