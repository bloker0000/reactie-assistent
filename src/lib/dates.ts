import { addDays, addMonths, format, isValid, parseISO } from 'date-fns'
import { nl } from 'date-fns/locale'

// a day without a time travels as yyyy-mm-dd, so no timezone can move it to the day before
const ISO_DAY = 'yyyy-MM-dd'
const READABLE_DAY = 'd MMMM yyyy'
const DUTCH_TIME_ZONE = 'Europe/Amsterdam'

export function todayInNetherlands() {
  // en-CA happens to write dates as yyyy-mm-dd
  return new Intl.DateTimeFormat('en-CA', { timeZone: DUTCH_TIME_ZONE }).format(new Date())
}

export function addDaysToDay(day: string, days: number) {
  return format(addDays(parseISO(day), days), ISO_DAY)
}

export function addMonthsToDay(day: string, months: number) {
  return format(addMonths(parseISO(day), months), ISO_DAY)
}

export function formatDay(day: string) {
  const date = parseISO(day)
  if (!isValid(date)) return day
  return format(date, READABLE_DAY, { locale: nl })
}
