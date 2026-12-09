import { MapPin } from 'lucide-react'
import { site } from '../config/site'
import { Reveal } from '../components/ui/Reveal'

export function Location() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=12&output=embed`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`

  return (
    <section id="localizacao" className="scroll-mt-16 bg-linho py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="h-display max-w-[13ch] text-[38px] text-mata sm:text-[54px]">Descubra o prazer de desacelerar.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="texto mt-6 max-w-[42ch] text-[17px] leading-relaxed text-musgo">
              Cananéia, no litoral sul de São Paulo, é uma das cidades mais antigas do Brasil. Cercada pelo Lagamar, com
              mangues, ilhas e águas calmas, é o lugar certo para trocar a pressa pelo ritmo da maré.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-10 border-t border-mata/15">
              {site.access.map((a) => (
                <div key={a.label} className="flex flex-col gap-1 border-b border-mata/15 py-4 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="text-[14px] text-musgo">{a.label}</dt>
                  <dd className={`text-[15px] sm:text-right ${a.value ? 'text-mata' : 'text-musgo/60 italic'}`}>
                    {a.value || 'A preencher'}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="relative h-[420px] overflow-hidden bg-areia bg-[radial-gradient(circle_at_50%_45%,#d9cdb5_0,#e7ddcb_60%)] sm:h-[520px] lg:h-full lg:min-h-[560px]">
            <iframe
              title={`Mapa: ${site.mapQuery}`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 [filter:grayscale(.55)_sepia(.18)_contrast(.95)]"
            />
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-linho px-4 py-2.5 text-[14px] text-mata shadow-[0_6px_20px_-8px_rgba(18,38,30,.5)] transition-colors hover:bg-white"
            >
              <MapPin className="h-4 w-4 text-ouro" aria-hidden />
              Abrir no Google Maps
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
