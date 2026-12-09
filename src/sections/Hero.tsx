import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { site, whatsappUrl } from '../config/site'
import { HeroVideo } from '../components/ui/HeroVideo'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const line = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, delay, ease },
  })

  return (
    <section ref={ref} id="inicio" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-mata-escuro text-linho">
      <motion.div
        className="absolute inset-0"
        style={reduce ? undefined : { y: imgY }}
        initial={{ scale: reduce ? 1 : 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease }}
      >
        <HeroVideo />
      </motion.div>

      {/* véu para legibilidade */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,38,30,.55)_0%,rgba(18,38,30,.1)_26%,rgba(18,38,30,.3)_55%,rgba(18,38,30,.88)_100%)]" />
      <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(18,38,30,.72)_0%,rgba(18,38,30,.35)_45%,rgba(18,38,30,.05)_75%)] sm:block" />
      <div className="absolute inset-0 bg-mata-escuro/45 sm:hidden" />

      <motion.div
        style={reduce ? undefined : { y: textY, opacity: fade }}
        className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pt-28 pb-20 sm:px-8 sm:pb-24 lg:pb-28"
      >
        <motion.p {...line(0.5)} className="mb-5 flex items-center gap-3 text-[14px] text-areia/90">
          <span className="h-px w-8 bg-ouro" aria-hidden />
          Cananéia, litoral sul de São Paulo
        </motion.p>

        <h1 className="h-display max-w-[14ch] text-[44px] sm:text-[64px] lg:text-[88px]">
          <motion.span {...line(0.65)} className="block">Seu refúgio particular</motion.span>
          <motion.span {...line(0.8)} className="block text-areia">entre o conforto e a natureza.</motion.span>
        </h1>

        <motion.p {...line(1.0)} className="texto mt-6 max-w-[52ch] text-[16px] leading-relaxed text-linho/85 sm:text-[18px]">
          Uma experiência exclusiva em Cananéia. Piscina, espaço gourmet, natureza e acesso direto ao canal para viver
          momentos inesquecíveis.
        </motion.p>

        <motion.div {...line(1.15)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#experiencia"
            className="inline-flex items-center justify-center rounded-full bg-linho px-7 py-4 text-[15px] font-medium text-mata transition-colors hover:bg-white"
          >
            Conheça a Casa
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full px-7 py-4 text-[15px] font-medium text-linho ring-1 ring-linho/50 backdrop-blur-sm transition-colors hover:bg-linho/10"
          >
            Consultar disponibilidade
          </a>
        </motion.div>

        <motion.div {...line(1.3)} className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 text-[14px] text-linho/75">
          <span className="mr-1 w-full sm:w-auto">Reserve também pelo</span>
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
              className="group inline-flex items-center gap-1 rounded-full bg-linho/10 px-3.5 py-2 font-medium text-linho ring-1 ring-linho/25 backdrop-blur-sm transition-colors hover:bg-linho hover:text-mata"
            >
              {p.label}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* indicação de scroll */}
      <motion.a
        href="#experiencia"
        aria-label="Rolar para conhecer a casa"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] tracking-[0.2em] text-linho/70 sm:flex"
      >
        <span className="relative block h-10 w-px overflow-hidden bg-linho/25">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-ouro"
            animate={reduce ? undefined : { y: ['-100%', '260%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  )
}
