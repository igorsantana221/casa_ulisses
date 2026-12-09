import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav, whatsappUrl } from '../../config/site'
import { useScrolled } from '../../lib/useScrolled'
import { Logo } from './Logo'

export function Header() {
  const scrolled = useScrolled(60)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled && !open

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ${
          solid ? 'bg-linho/85 text-mata shadow-[0_1px_0_rgba(30,58,47,.08)] backdrop-blur-md' : 'text-linho'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20">
          <a href="#inicio" aria-label="Casa Ulisses, voltar ao início" className="relative z-10">
            <Logo />
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="group relative text-[14px] tracking-wide opacity-85 transition-opacity hover:opacity-100">
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-ouro transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            ))}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors duration-300 ${
                solid ? 'bg-mata text-linho hover:bg-mata-escuro' : 'bg-linho/15 text-linho ring-1 ring-linho/40 backdrop-blur hover:bg-linho/25'
              }`}
            >
              Reservar
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="relative z-10 -mr-2 p-2 lg:hidden"
          >
            {open ? <X className="h-6 w-6 text-linho" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-0 z-40 flex flex-col bg-mata-escuro px-6 pt-28 pb-10 text-linho lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Menu" className="flex flex-col gap-1">
              {nav.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="h-display border-b border-linho/10 py-4 text-[34px]"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <motion.a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-auto rounded-full bg-ouro py-4 text-center font-medium text-mata-escuro"
            >
              Consultar disponibilidade
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
