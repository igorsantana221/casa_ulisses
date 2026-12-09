import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { categories, gallery, type Category, type GalleryItem } from '../config/photos'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'

type Filter = 'Todas' | Category

const aspect: Record<GalleryItem['shape'], string> = {
  retrato: 'aspect-[3/4]',
  paisagem: 'aspect-[4/3]',
  panorama: 'aspect-[16/9]',
}

function Lightbox({ items, index, onClose, onGo }: { items: GalleryItem[]; index: number; onClose: () => void; onGo: (i: number) => void }) {
  const item = items[index]
  const prev = useCallback(() => onGo((index - 1 + items.length) % items.length), [index, items.length, onGo])
  const next = useCallback(() => onGo((index + 1) % items.length), [index, items.length, onGo])
  const [dir, setDir] = useState(1)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') { setDir(-1); prev() }
      if (e.key === 'ArrowRight') { setDir(1); next() }
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, prev, next])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Foto ${index + 1} de ${items.length}: ${item.alt}`}
      className="fixed inset-0 z-[60] flex flex-col bg-mata-escuro/95 text-linho backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="text-[14px] text-areia/80">
          {item.category} <span className="text-areia/40">/</span> {index + 1} de {items.length}
        </p>
        <button type="button" onClick={onClose} aria-label="Fechar galeria" className="-mr-2 rounded-full p-2 hover:bg-white/10">
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-20" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div
            key={index}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) { setDir(1); next() }
              if (info.offset.x > 80) { setDir(-1); prev() }
            }}
            className="w-full max-w-5xl cursor-grab active:cursor-grabbing"
          >
            <Photo photo={item} fit="contain" className={`h-[62svh] w-full sm:h-[72svh]`} sizes="90vw" />
            <p className="mt-4 text-center text-[15px] text-areia/85">{item.alt}</p>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => { setDir(-1); prev() }}
          aria-label="Foto anterior"
          className="absolute left-2 hidden rounded-full p-3 ring-1 ring-linho/25 transition-colors hover:bg-white/10 sm:left-6 sm:block"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => { setDir(1); next() }}
          aria-label="Próxima foto"
          className="absolute right-2 hidden rounded-full p-3 ring-1 ring-linho/25 transition-colors hover:bg-white/10 sm:right-6 sm:block"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </motion.div>
  )
}

export function Gallery() {
  const [filter, setFilter] = useState<Filter>('Todas')
  const [open, setOpen] = useState<number | null>(null)
  const items = useMemo(() => (filter === 'Todas' ? gallery : gallery.filter((g) => g.category === filter)), [filter])
  const filters: Filter[] = ['Todas', ...categories.filter((c) => gallery.some((g) => g.category === c))]

  return (
    <section id="galeria" className="scroll-mt-16 bg-areia-clara py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <h2 className="h-display text-[38px] text-mata sm:text-[54px]">Galeria</h2>
            <p className="texto mt-3 max-w-[40ch] text-[17px] leading-relaxed text-musgo">Conheça cada canto da Casa Ulisses.</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div role="tablist" aria-label="Filtrar fotos por categoria" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-[14px] transition-colors ${
                    filter === f ? 'text-linho' : 'text-mata hover:bg-mata/5'
                  }`}
                >
                  {filter === f && (
                    <motion.span layoutId="filtro-ativo" className="absolute inset-0 rounded-full bg-mata" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{f}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.ul layout className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.li
                layout
                key={`${item.category}-${item.alt}`}
                className="break-inside-avoid"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, margin: '0px 0px -5% 0px' }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`Ampliar foto: ${item.alt}`}
                  className="group block w-full overflow-hidden text-left"
                >
                  <div className="transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]">
                    <Photo photo={item} className={aspect[item.shape]} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
                  </div>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onGo={setOpen} />}
      </AnimatePresence>
    </section>
  )
}
