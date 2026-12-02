const DATE_LOCALE = 'es-AR'

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

export function toISODate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function fromISODate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function addDays(isoDate: string, days: number): string {
  const date = fromISODate(isoDate)
  date.setDate(date.getDate() + days)
  return toISODate(date)
}

export function formatLongDate(isoDate: string): string {
  return new Intl.DateTimeFormat(DATE_LOCALE, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(fromISODate(isoDate))
}

export function formatHourRange(hour: number): string {
  return `${pad(hour)}:00 - ${pad(hour + 1)}:00`
}
