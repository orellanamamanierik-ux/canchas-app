import { Calendar } from '@/components/ui/calendar'
import { RAIN_DAY_CLASS } from '@/lib/booking/config'
import { fromISODate, toISODate } from '@/lib/booking/dates'

interface DateCalendarProps {
  selectedDate: string
  rainDates: string[]
  minDate?: string
  onSelect: (date: string) => void
}

export function DateCalendar({ selectedDate, rainDates, minDate, onSelect }: DateCalendarProps) {
  return (
    <Calendar
      mode="single"
      selected={fromISODate(selectedDate)}
      onSelect={(date) => {
        if (date) onSelect(toISODate(date))
      }}
      disabled={minDate ? { before: fromISODate(minDate) } : undefined}
      modifiers={{ rain: rainDates.map(fromISODate) }}
      modifiersClassNames={{ rain: RAIN_DAY_CLASS }}
      className="mx-auto"
    />
  )
}
