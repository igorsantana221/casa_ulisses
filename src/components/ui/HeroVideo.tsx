import { useEffect, useRef, useState } from 'react'
import { heroVideo } from '../../config/site'

/**
 * Vídeo de fundo da primeira dobra, pensado para não pesar no carregamento:
 * 1. A imagem (poster WebP, ~65–140 KB) aparece na hora e é o que o Google mede como LCP.
 * 2. O vídeo só começa a baixar depois que a página terminou de carregar.
 * 3. Celular e tablet recebem a versão 720p; telas grandes, a 1080p.
 * 4. Não carrega vídeo se o visitante pediu "reduzir movimento" ou "economia de dados" / rede 2G.
 * 5. Pausa quando sai da tela ou quando a aba fica em segundo plano.
 */

type NetInfo = { saveData?: boolean; effectiveType?: string }

function shouldSkipVideo() {
  if (typeof window === 'undefined') return true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  const conn = (navigator as Navigator & { connection?: NetInfo }).connection
  if (conn?.saveData) return true
  if (conn?.effectiveType && /(^|-)2g$/.test(conn.effectiveType)) return true
  return false
}

export function HeroVideo({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [src, setSrc] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)

  // Escolhe e carrega o vídeo só depois do carregamento da página
  useEffect(() => {
    if (!heroVideo.enabled || shouldSkipVideo()) return
    const pick = () => setSrc(window.matchMedia('(min-width: 1024px)').matches ? heroVideo.desktop : heroVideo.mobile)
    const start = () => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
      if (w.requestIdleCallback) w.requestIdleCallback(pick, { timeout: 1500 })
      else setTimeout(pick, 300)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [])

  // Pausa fora da tela e com a aba oculta
  useEffect(() => {
    const v = ref.current
    if (!v || !src) return
    let visible = true
    const sync = () => {
      if (visible && !document.hidden) v.play().catch(() => {})
      else v.pause()
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      sync()
    })
    io.observe(v)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [src])

  return (
    <div className={`relative h-full w-full overflow-hidden bg-mata-escuro ${className}`}>
      <picture>
        <source media="(max-width: 767px)" srcSet={heroVideo.posterMobile} />
        <img
          src={heroVideo.poster}
          alt={heroVideo.alt}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      {src && (
        <video
          ref={ref}
          src={src}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out ${
            playing ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  )
}
