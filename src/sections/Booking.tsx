import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { photos } from '../config/photos'
import { site } from '../config/site'
import { requestAvailability } from '../lib/booking'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'
import { WhatsAppIcon } from '../components/ui/WhatsAppButton'

const field =
  'w-full rounded-none border-0 border-b border-linho/30 bg-transparent px-0 py-3 text-[16px] text-linho placeholder:text-linho/40 focus:border-ouro focus:ring-0 focus:outline-none [color-scheme:dark]'

export function Booking() {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    requestAvailability({ checkIn, checkOut, guests: guests ? Number(guests) : undefined })
  }

  return (
    <section id="reservas" className="relative scroll-mt-16 overflow-hidden bg-mata-escuro text-linho">
      <div className="absolute inset-0">
        <Photo photo={photos.hero} parallax={12} className="h-full w-full" showLabel={false} />
        <div className="absolute inset-0 bg-mata-escuro/75" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36 lg:py-44">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="h-display max-w-[15ch] text-[42px] sm:text-[64px] lg:text-[80px]">
                Seu próximo momento inesquecível começa aqui.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="texto mt-6 max-w-[46ch] text-[17px] leading-relaxed text-areia/85 sm:text-[19px]">
                Consulte as datas disponíveis e venha aproveitar tudo o que a Casa Ulisses tem para oferecer.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="lg:col-span-5">
            <form onSubmit={submit} className="bg-mata/60 p-6 ring-1 ring-linho/15 backdrop-blur-md sm:p-8">
              <p className="text-[14px] text-areia/80">Se já tiver as datas, preencha. É opcional.</p>
              <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2">
                <label className="block">
                  <span className="text-[13px] text-areia/70">Chegada</span>
                  <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={field} />
                </label>
                <label className="block">
                  <span className="text-[13px] text-areia/70">Saída</span>
                  <input type="date" value={checkOut} min={checkIn || undefined} onChange={(e) => setCheckOut(e.target.value)} className={field} />
                </label>
                <label className="col-span-2 block">
                  <span className="text-[13px] text-areia/70">Hóspedes</span>
                  <input type="number" min={1} inputMode="numeric" placeholder="Quantas pessoas?" value={guests} onChange={(e) => setGuests(e.target.value)} className={field} />
                </label>
              </div>
              <button
                type="submit"
                className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ouro px-6 py-4 text-[15px] font-medium text-mata-escuro transition-colors hover:bg-[#c8a96d]"
              >
                <WhatsAppIcon />
                Consultar disponibilidade pelo WhatsApp
              </button>
              <p className="mt-4 text-center text-[13px] text-areia/60">Você será direcionado para uma conversa no WhatsApp.</p>

              <div className="mt-7 border-t border-linho/15 pt-6">
                <p className="text-center text-[14px] text-areia/80">Prefere reservar por uma plataforma?</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {[
                    { label: 'Booking.com', href: site.bookingUrl },
                    { label: 'Airbnb', href: site.airbnbUrl },
                  ].map((p) => (
                    <a
                      key={p.label}
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Reservar pelo ${p.label} (abre em nova aba)`}
                      className="group inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-3.5 text-[15px] font-medium text-linho ring-1 ring-linho/35 transition-colors hover:bg-linho hover:text-mata"
                    >
                      {p.label}
                      <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </a>
                  ))}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
