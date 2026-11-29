export type ClockZone = 'Asia/Manila' | 'Europe/Helsinki'

/** 24h "HH:MM" in the given zone. */
export function formatClock(date: Date, timeZone: ClockZone): string {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone }).format(date)
}
