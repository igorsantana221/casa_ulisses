import { motion } from 'framer-motion'
import { Bath, BedDouble, Car, ChefHat, Trees, Waves, type LucideIcon } from 'lucide-react'
import { Counter } from '../components/ui/Counter'
import { Reveal } from '../components/ui/Reveal'

type Item = { icon: LucideIcon; number?: number; prefix?: string; title: string; detail: string }

const items: Item[] = [
  { icon: BedDouble, number: 5, title: 'quartos', detail: 'Para famílias e grupos se acomodarem com conforto.' },
  { icon: Bath, number: 5, title: 'banheiros', detail: 'Praticidade para o grupo todo, sem fila pela manhã.' },
  { icon: Waves, title: 'Piscina', detail: 'O centro dos dias de sol na casa.' },
  { icon: ChefHat, title: 'Espaço gourmet', detail: 'Completo, para cozinhar e reunir todo mundo.' },
  { icon: Car, number: 10, prefix: 'até', title: 'carros na garagem', detail: 'Cabe o grupo inteiro, sem preocupação.' },
  { icon: Trees, number: 40, prefix: 'cerca de', title: 'árvores frutíferas', detail: 'Um pomar plantado dentro da propriedade.' },
]

export function Structure() {
  return (
    <section id="estrutura" className="scroll-mt-16 bg-areia-clara py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <h2 className="h-display max-w-[16ch] text-[36px] text-mata sm:text-[52px]">Espaço para todos, conforto em cada detalhe.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="texto max-w-[40ch] text-[17px] leading-relaxed text-musgo">
              Uma casa pensada para receber famílias e grupos que querem aproveitar juntos, sem abrir mão de espaço.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-1 border-t border-mata/15 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative border-b border-mata/15 px-1 py-10 sm:px-8 sm:[&:nth-child(odd)]:border-r lg:[&:nth-child(odd)]:border-r-0 lg:[&:not(:nth-child(3n))]:border-r"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-linho transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100" aria-hidden />
                <div className="relative">
                  <Icon className="h-7 w-7 text-ouro transition-transform duration-500 group-hover:-translate-y-0.5" strokeWidth={1.3} aria-hidden />
                  <p className="mt-8 flex items-baseline gap-3 text-mata">
                    {item.number !== undefined ? (
                      <>
                        {item.prefix && <span className="text-[15px] text-musgo">{item.prefix}</span>}
                        <Counter to={item.number} className="h-display text-[64px] leading-none tabular-nums" />
                        <span className="h-display text-[26px]">{item.title}</span>
                      </>
                    ) : (
                      <span className="h-display text-[40px] leading-none">{item.title}</span>
                    )}
                  </p>
                  <p className="texto mt-4 max-w-[32ch] text-[15px] leading-relaxed text-musgo">{item.detail}</p>
                </div>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
