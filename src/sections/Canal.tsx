import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Anchor, Fish, Sailboat, Waves } from 'lucide-react'
import { photos } from '../config/photos'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'

const access = [
  { icon: Fish, title: 'Plataforma de pesca', text: 'Exclusiva, para pescar com calma a qualquer hora do dia.' },
  { icon: Waves, title: 'Acesso direto ao canal', text: 'O condomínio fica às margens do canal.' },
  { icon: Sailboat, title: 'Descida para lanchas', text: 'Rampa para colocar a embarcação na água.' },
  { icon: Anchor, title: 'Acesso para jet skis', text: 'Acesso para sair e voltar do passeio pelo canal.' },
]

/** Linha d'água: uma onda que se desenha conforme a rolagem. */
function Waterline() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 80, damping: 25 })
  const full = useTransform(scrollYProgress, () => 1)
  const wave = 'M0 20 ' + Array.from({ length: 12 }, (_, i) => `Q ${i * 100 + 25} ${i % 2 ? 34 : 6} ${i * 100 + 50} 20 T ${i * 100 + 100} 20`).join(' ')

  return (
    <div ref={ref} className="pointer-events-none absolute inset-x-0 top-0 -translate-y-1/2" aria-hidden>
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="h-8 w-full">
        <path d={wave} fill="none" stroke="rgba(231,221,203,.15)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <motion.path
          d={wave}
          fill="none"
          stroke="var(--color-ouro)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: reduce ? full : draw }}
        />
      </svg>
    </div>
  )
}

export function Canal() {
  const heroRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start end', 'end start'] })
  const clip = useTransform(scrollYProgress, [0, 0.35], ['inset(8% 6% 8% 6% round 4px)', 'inset(0% 0% 0% 0% round 0px)'])

  return (
    <section id="canal" className="scroll-mt-16 bg-mata-escuro text-linho">
      {/* Imagem que se abre até ocupar a tela */}
      <div ref={heroRef} className="relative h-[92svh] min-h-[560px]">
        <motion.div className="absolute inset-0" style={reduce ? undefined : { clipPath: clip }}>
          <Photo photo={photos.canal} parallax={10} className="h-full w-full" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,38,30,0)_35%,rgba(18,38,30,.9)_100%)]" />
        </motion.div>
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16 sm:px-8 sm:pb-24">
          <Reveal>
            <h2 className="h-display max-w-[15ch] text-[42px] sm:text-[64px] lg:text-[84px]">
              Seu próximo destino pode começar dentro d'água.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="texto mt-6 max-w-[44ch] text-[17px] leading-relaxed text-areia/85 sm:text-[19px]">
              Para quem ama pescar, navegar e aproveitar a natureza, a experiência começa na porta de casa.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Da casa para a água */}
      <div className="relative mx-auto max-w-7xl px-5 pt-24 pb-24 sm:px-8 sm:pt-32">
        <Waterline />
        <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {access.map((a, i) => {
            const Icon = a.icon
            return (
              <motion.li
                key={a.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full ring-1 ring-ouro/50">
                    <Icon className="h-6 w-6 text-ouro" strokeWidth={1.3} aria-hidden />
                  </span>
                  <h3 className="h-display mt-6 text-[26px]">{a.title}</h3>
                  <p className="texto mt-3 max-w-[30ch] text-[15px] leading-relaxed text-areia/70">{a.text}</p>
              </motion.li>
            )
          })}
        </ul>
      </div>

      {/* Duas imagens em alturas diferentes */}
      <div className="mx-auto grid max-w-7xl gap-6 px-5 pb-28 sm:grid-cols-12 sm:px-8 sm:pb-36">
        <Reveal className="sm:col-span-7">
          <Photo photo={photos.plataforma} parallax={8} className="aspect-[4/3]" sizes="(min-width:640px) 58vw, 100vw" />
        </Reveal>
        <Reveal delay={0.15} className="sm:col-span-5 sm:mt-32">
          <Photo photo={photos.descida} parallax={8} className="aspect-[4/5]" sizes="(min-width:640px) 42vw, 100vw" />
          <div className="mt-10">
            <p className="texto max-w-[34ch] text-[17px] leading-relaxed text-areia/85">
              Traga sua lancha ou seu jet ski. Aqui, o canal faz parte da estadia.
            </p>
            <WhatsAppButton variant="ouro" label="Consultar datas" className="mt-6" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
