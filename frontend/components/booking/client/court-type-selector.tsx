import { Button } from '@/components/ui/button'
import { COURT_TYPE_OPTIONS } from '@/lib/booking/config'
import type { CourtType } from '@/lib/booking/types'

interface CourtTypeSelectorProps {
  value: CourtType
  onChange: (courtType: CourtType) => void
}

export function CourtTypeSelector({ value, onChange }: CourtTypeSelectorProps) {
  return (
    <div role="group" aria-label="Tipo de cancha" className="grid grid-cols-3 gap-2">
      {COURT_TYPE_OPTIONS.map((option) => {
        const isSelected = option.value === value
        return (
          <Button
            key={option.value}
            type="button"
            variant={isSelected ? 'default' : 'outline'}
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
            className="h-auto py-2.5"
          >
            {option.label}
          </Button>
        )
      })}
    </div>
  )
}
