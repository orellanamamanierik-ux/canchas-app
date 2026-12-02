import { CloudRain } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { RAIN_WARNING } from '@/lib/booking/config'

export function RainNotice() {
  return (
    <Alert role="alert" className="border-sky-300 bg-sky-50 text-sky-950">
      <CloudRain aria-hidden="true" />
      <AlertTitle>{RAIN_WARNING}</AlertTitle>
      <AlertDescription>Todos los horarios de este día están bloqueados por las condiciones climáticas.</AlertDescription>
    </Alert>
  )
}
