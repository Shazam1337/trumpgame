import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import PresidentStyles from '@/components/PresidentStyles'
import AboutGame from '@/components/AboutGame'
import HowItWorks from '@/components/HowItWorks'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-950 via-blue-950 to-purple-950">
      <Navigation />
      <Hero />
      <PresidentStyles />
      <AboutGame />
      <HowItWorks />
      <FinalCTA />
      <Footer />
    </main>
  )
}

