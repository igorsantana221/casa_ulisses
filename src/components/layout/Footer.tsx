import { MapPin } from 'lucide-react'
import { instagramUrl, nav, site, whatsappUrl } from '../../config/site'
import { WhatsAppIcon } from '../ui/WhatsAppButton'
import { Logo } from './Logo'

const phone = (n: string) => {
  const m = n.match(/^55(\d{2})(\d{4,5})(\d{4})$/)
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : n
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="bg-mata text-linho">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 flex items-center gap-2 text-[15px] text-areia/75">
              <MapPin className="h-4 w-4 text-ouro" aria-hidden />
              {site.city} - {site.state}
            </p>
          </div>

          <nav aria-label="Rodapé" className="md:col-span-3">
            <p className="text-[13px] text-areia/50">Navegação</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-[15px] text-areia/85 transition-colors hover:text-ouro">{n.label}</a>
                </li>
              ))}
              <li><a href="#reservas" className="text-[15px] text-areia/85 transition-colors hover:text-ouro">Reservas</a></li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-[13px] text-areia/50">Contato</p>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-[15px] text-areia/85 transition-colors hover:text-ouro">
                  <WhatsAppIcon className="h-4 w-4" /> {phone(site.whatsappNumber)}
                </a>
              </li>
              <li>
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-[15px] text-areia/85 transition-colors hover:text-ouro">
                  <InstagramIcon /> @{site.instagram}
                </a>
              </li>
              <li className="flex gap-5 pt-1">
                <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="text-[15px] text-areia/85 transition-colors hover:text-ouro">Booking.com</a>
                <a href={site.airbnbUrl} target="_blank" rel="noopener noreferrer" className="text-[15px] text-areia/85 transition-colors hover:text-ouro">Airbnb</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-linho/10 pt-6 text-[13px] text-areia/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Casa Ulisses. Todos os direitos reservados.</p>
          <p>Aluguel de temporada em Cananéia, litoral sul de São Paulo</p>
        </div>
      </div>
    </footer>
  )
}
