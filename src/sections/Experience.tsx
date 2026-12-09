import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { photos, type Photo as PhotoType } from '../config/photos'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'

const moments: { title: string; text: string; photo: PhotoType }[] = [
  {
    title: 'Lazer para toda a família',
    text: 'Espaço de sobra para as crianças brincarem e os adultos descansarem, cada um no seu ritmo.',
    photo: photos.experienciaFamilia,
  },
  {
    title: 'Momentos com amigos',
    text: 'Churrasco no espaço gourmet, conversa na beira da piscina e a noite que não tem hora para acabar.',
    photo: photos.experienciaAmigos,
  },
  {
    title: 'Contato com a natureza',
    text: 'Árvores frutíferas, área externa ampla e o silêncio que só o litoral sul ainda guarda.',
    photo: photos.experienciaNatureza,
  },
  {
    title: 'Liberdade no canal',
    text: 'Pesca na plataforma, lancha e jet ski saindo da porta de casa.',
    photo: photos.experienciaCanal,
  },
]

function MomentImage({ index, photo, onActive }: { index: number; photo: PhotoType; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' })
  useEffect(() => {
    if (inView) onActive(index)
  }, [inView, index, onActive])
  return (
    <div ref={ref}>
      <Photo photo={photo} parallax={6} className="aspect-[4/5] w-full rounded-[2px] lg:aspect-[5/6]" sizes="(min-width:1024px) 55vw, 100vw" />
    </div>
  )
}

export function Experience() {
  const [active, setActive] = useState(0)

  return (
    <section id="experiencia" className="scroll-mt-16 bg-linho py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 className="h-display max-w-[18ch] text-[36px] text-mata sm:text-[52px] lg:text-[64px]">
            Mais do que uma hospedagem. Um lugar para viver experiências.
          </h2>
        </Reveal>

        {/* Desktop: texto fixo à esquerda, imagens rolando à direita */}
        <div className="mt-20 hidden gap-16 lg:grid lg:grid-cols-[0.8fr_1.2fr]">
          <div className="sticky top-32 h-fit">
            <ol className="space-y-10">
              {moments.map((m, i) => (
                <li key={m.title} className="relative pl-8">
                  <motion.span
                    aria-hidden
                    className="absolute top-2 left-0 h-[calc(100%-0.25rem)] w-px origin-top bg-ouro"
                    animate={{ scaleY: active === i ? 1 : 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.div animate={{ opacity: active === i ? 1 : 0.35 }} transition={{ duration: 0.5 }}>
                    <h3 className="h-display text-[30px] text-mata">{m.title}</h3>
                    <p className="texto mt-3 max-w-[38ch] text-[17px] leading-relaxed text-musgo">{m.text}</p>
                  </motion.div>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-[14vh]">
            {moments.map((m, i) => (
              <MomentImage key={m.title} index={i} photo={m.photo} onActive={setActive} />
            ))}
          </div>
        </div>

        {/* Mobile e tablet: imagem e texto empilhados */}
        <div className="mt-14 space-y-16 lg:hidden">
          {moments.map((m) => (
            <Reveal key={m.title}>
              <Photo photo={m.photo} className="aspect-[4/5] w-full sm:aspect-[16/10]" parallax={5} />
              <h3 className="h-display mt-6 text-[28px] text-mata">{m.title}</h3>
              <p className="texto mt-2 max-w-[44ch] text-[16px] leading-relaxed text-musgo">{m.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
