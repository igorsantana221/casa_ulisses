import { site, whatsappUrl } from '../config/site'

/**
 * Ponto único de integração de reservas.
 * Hoje a consulta é feita pelo WhatsApp. No futuro, troque a implementação de
 * `requestAvailability` por uma chamada à API do sistema de reservas, sem mexer nos componentes.
 */
export type AvailabilityRequest = {
  checkIn?: string // AAAA-MM-DD
  checkOut?: string
  guests?: number
}

const fmt = (d: string) => d.split('-').reverse().join('/')

export function buildMessage(req: AvailabilityRequest = {}) {
  const extras: string[] = []
  if (req.checkIn) extras.push(`Chegada: ${fmt(req.checkIn)}`)
  if (req.checkOut) extras.push(`Saída: ${fmt(req.checkOut)}`)
  if (req.guests) extras.push(`Hóspedes: ${req.guests}`)
  return extras.length ? `${site.whatsappMessage}\n\n${extras.join('\n')}` : site.whatsappMessage
}

export function requestAvailability(req: AvailabilityRequest = {}) {
  window.open(whatsappUrl(buildMessage(req)), '_blank', 'noopener,noreferrer')
}
