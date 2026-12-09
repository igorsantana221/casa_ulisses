import { photos } from '../config/photos'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'
import { Counter } from '../components/ui/Counter'

export function Orchard() {
  return (
    <section aria-labelledby="pomar-titulo" className="overflow-hidden bg-linho py-24 sm:py-32 lg:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <Reveal>
            <Photo photo={photos.pomar} parallax={8} className="aspect-[4/5] w-full lg:w-[88%]" sizes="(min-width:1024px) 45vw, 100vw" />
          </Reveal>
          <Reveal delay={0.2} className="absolute -right-2 -bottom-10 w-[44%] ring-8 ring-linho sm:right-6 lg:-right-4 lg:-bottom-14">
            <Photo photo={photos.pomarDetalhe} className="aspect-square" showLabel={false} sizes="25vw" />
          </Reveal>
        </div>

        <div className="mt-10 lg:col-span-5 lg:col-start-8 lg:mt-0">
          <Reveal>
            <h2 id="pomar-titulo" className="h-display max-w-[14ch] text-[38px] text-mata sm:text-[54px]">
              Um pedacinho de natureza para chamar de seu.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="texto mt-6 max-w-[42ch] text-[17px] leading-relaxed text-musgo">
              Cerca de 40 árvores frutíferas foram plantadas na propriedade. Sombra, fruta colhida no pé e o
              verde ao redor garantindo calma e privacidade.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-12 flex items-end gap-5 border-t border-mata/15 pt-8">
            <Counter to={40} className="h-display text-[88px] leading-[0.8] text-mata tabular-nums" />
            <span className="max-w-[16ch] pb-1 text-[15px] leading-snug text-musgo">árvores frutíferas, aproximadamente</span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
