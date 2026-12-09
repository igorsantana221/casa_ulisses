import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ImageIcon } from 'lucide-react'
import type { Photo as PhotoType, Tone } from '../../config/photos'

/**
 * Imagem da propriedade.
 * - Com `src`: renderiza <picture> (AVIF opcional + WebP/JPG) com lazy loading.
 * - Sem `src`: mostra uma imagem temporária na cor da cena, claramente identificada.
 * - `parallax`: deslocamento (em %) aplicado conforme a rolagem.
 */

const tones: Record<Tone, string> = {
  entardecer:
    'radial-gradient(120% 70% at 70% 38%, #e9c99a 0%, rgba(233,201,154,0) 55%), linear-gradient(180deg, #c9b79a 0%, #a99772 34%, #5d6b55 52%, #2f4a3d 66%, #1d3a3a 82%, #14302f 100%)',
  agua:
    'radial-gradient(90% 60% at 30% 30%, rgba(255,255,255,.35) 0%, rgba(255,255,255,0) 60%), linear-gradient(160deg, #a9cfc8 0%, #6fa6a1 40%, #3e7a78 75%, #2b5c5c 100%)',
  mata:
    'radial-gradient(80% 70% at 75% 20%, rgba(214,222,170,.45) 0%, rgba(214,222,170,0) 60%), linear-gradient(170deg, #7d936b 0%, #4c6a4e 45%, #2c4a37 80%, #1e3a2f 100%)',
  areia:
    'radial-gradient(90% 80% at 25% 20%, rgba(255,255,255,.55) 0%, rgba(255,255,255,0) 60%), linear-gradient(165deg, #efe6d4 0%, #ddcfb4 50%, #c2ad8a 100%)',
  madeira:
    'radial-gradient(70% 60% at 70% 30%, rgba(240,200,140,.45) 0%, rgba(240,200,140,0) 60%), linear-gradient(165deg, #b08a66 0%, #8a6747 45%, #5e4430 100%)',
  canal:
    'linear-gradient(180deg, #b9c4b4 0%, #8fa197 30%, #4f6e66 48%, #2a4c4a 49%, #24443f 70%, #162e2b 100%)',
}

const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.22'/%3E%3C/svg%3E\")"

type Props = {
  photo: PhotoType
  className?: string
  parallax?: number
  priority?: boolean
  showLabel?: boolean
  sizes?: string
  /** 'contain' mostra a foto inteira (usado na galeria ampliada) */
  fit?: 'cover' | 'contain'
}

export function Photo({ photo, className = '', parallax = 0, priority = false, showLabel = true, sizes = '100vw', fit = 'cover' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`])
  const moving = parallax > 0 && !reduce

  return (
    <div ref={ref} className={`relative overflow-hidden ${fit === 'contain' && photo.src ? '' : 'bg-areia'} ${className}`}>
      <motion.div
        className="absolute inset-0"
        style={moving ? { y, scale: 1 + (parallax * 2) / 100 } : undefined}
      >
        {photo.src ? (
          <picture>
            {photo.avif && <source srcSet={photo.avif} type="image/avif" />}
            <img
              src={photo.src}
              alt={photo.alt}
              sizes={sizes}
              loading={priority ? 'eager' : 'lazy'}
              decoding={priority ? 'sync' : 'async'}
              fetchPriority={priority ? 'high' : 'auto'}
              className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
            />
          </picture>
        ) : (
          <div
            role="img"
            aria-label={`${photo.alt} (foto temporária)`}
            className="relative h-full w-full"
            style={{ backgroundImage: tones[photo.tone] }}
          >
            <span className="absolute inset-0 opacity-70 mix-blend-overlay" style={{ backgroundImage: grain }} aria-hidden />
          </div>
        )}
      </motion.div>

      {!photo.src && showLabel && (
        <span className="pointer-events-none absolute bottom-3 left-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-1 text-[11px] leading-none text-white/85 backdrop-blur-sm">
          <ImageIcon className="h-3 w-3 shrink-0" aria-hidden />
          <span className="truncate">Foto temporária: {photo.alt.toLowerCase()}</span>
        </span>
      )}
    </div>
  )
}
