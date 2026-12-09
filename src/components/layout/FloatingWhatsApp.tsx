import { AnimatePresence, motion } from 'framer-motion'
import { whatsappUrl } from '../../config/site'
import { useScrolled } from '../../lib/useScrolled'
import { WhatsAppIcon } from '../ui/WhatsAppButton'

/** Botão fixo de WhatsApp, aparece depois que o visitante passa da primeira dobra. */
export function FloatingWhatsApp() {
  const show = useScrolled(typeof window !== 'undefined' ? window.innerHeight * 0.8 : 600)
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Consultar disponibilidade pelo WhatsApp"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-mata text-linho shadow-[0_10px_30px_-8px_rgba(18,38,30,.55)] ring-1 ring-ouro/40 transition-colors hover:bg-mata-escuro sm:right-6 sm:bottom-6"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
