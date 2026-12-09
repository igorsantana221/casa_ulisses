import { photos, type Photo as PhotoType } from '../config/photos'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'

const day: { time: string; title: string; text: string; photo: PhotoType }[] = [
  {
    time: 'Manhã',
    title: 'Primeiro mergulho do dia',
    text: 'A piscina recebe o sol cedo. O café pode ser na borda, com a casa ainda em silêncio.',
    photo: photos.piscina,
  },
  {
    time: 'Tarde',
    title: 'A mesa nunca fica vazia',
    text: 'O espaço gourmet completo é onde o almoço vira encontro e o encontro vira tarde inteira.',
    photo: photos.gourmet,
  },
  {
    time: 'Fim de tarde',
    title: 'Tempo de não ter pressa',
    text: 'A área externa ampla convida a ficar. Uma conversa leva à outra enquanto o dia vai embora.',
    photo: photos.convivencia,
  },
]

export function Gourmet() {
  return (
    <section aria-labelledby="gourmet-titulo" className="bg-linho py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="gourmet-titulo" className="h-display text-[38px] text-mata sm:text-[56px] lg:text-[72px]">
            Os melhores momentos acontecem aqui.
          </h2>
          <p className="texto mx-auto mt-6 max-w-[46ch] text-[17px] leading-relaxed text-musgo">
            Piscina, espaço gourmet e área de convivência: tudo para passar o dia inteiro na casa, sem precisar sair.
          </p>
        </Reveal>

        <div className="mt-20 space-y-24 sm:space-y-32">
          {day.map((m, i) => {
            const flip = i % 2 === 1
            return (
              <article key={m.time} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <Reveal className={`lg:col-span-7 ${flip ? 'lg:order-2 lg:col-start-6' : ''}`}>
                  <Photo
                    photo={m.photo}
                    parallax={7}
                    className={i === 1 ? 'aspect-[4/5] sm:aspect-[4/3]' : 'aspect-[4/3] sm:aspect-[3/2]'}
                    sizes="(min-width:1024px) 58vw, 100vw"
                  />
                </Reveal>
                <Reveal delay={0.12} className={`lg:col-span-4 ${flip ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-9'}`}>
                  <p className="flex items-center gap-3 text-[14px] text-madeira">
                    <span className="h-px w-6 bg-ouro" aria-hidden />
                    {m.time}
                  </p>
                  <h3 className="h-display mt-4 text-[30px] text-mata sm:text-[36px]">{m.title}</h3>
                  <p className="texto mt-4 max-w-[36ch] text-[17px] leading-relaxed text-musgo">{m.text}</p>
                </Reveal>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
