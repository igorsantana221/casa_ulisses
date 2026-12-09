import { MotionConfig } from 'framer-motion'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp'
import { Hero } from './sections/Hero'
import { Experience } from './sections/Experience'
import { Structure } from './sections/Structure'
import { Gourmet } from './sections/Gourmet'
import { Canal } from './sections/Canal'
import { Orchard } from './sections/Orchard'
import { Gallery } from './sections/Gallery'
import { Location } from './sections/Location'
import { Booking } from './sections/Booking'

export default function App() {
  return (
    // reducedMotion="user": respeita a preferência de movimento reduzido do sistema
    <MotionConfig reducedMotion="user">
      <a href="#experiencia" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-linho focus:px-4 focus:py-2 focus:text-mata">
        Pular para o conteúdo
      </a>
      <Header />
      <main>
        <Hero />
        <Experience />
        <Structure />
        <Gourmet />
        <Canal />
        <Orchard />
        <Gallery />
        <Location />
        <Booking />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </MotionConfig>
  )
}
