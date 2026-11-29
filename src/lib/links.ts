import { contact } from '../content/site.ts'
import { isTodo } from '../content/todo.ts'

/** Booking link, or the on-page contact section until Mark supplies one. */
export const bookingHref = isTodo(contact.bookingUrl) ? '#contact' : contact.bookingUrl
export const bookingIsExternal = !bookingHref.startsWith('#')
