import { SpeedInsights } from '@vercel/speed-insights/react'
import UtilityBar from './components/UtilityBar.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Problem from './components/Problem.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Benefits from './components/Benefits.jsx'
import BeforeAfter from './components/BeforeAfter.jsx'
import Stats from './components/Stats.jsx'
import Testimonials from './components/Testimonials.jsx'
import Offer from './components/Offer.jsx'
import Guarantee from './components/Guarantee.jsx'
import FAQ from './components/FAQ.jsx'
import Shipping from './components/Shipping.jsx'
import FinalCTA from './components/FinalCTA.jsx'
import Footer from './components/Footer.jsx'
import StickyAddToCart from './components/StickyAddToCart.jsx'

export default function App() {
  return (
    <>
      <UtilityBar />
      <Navbar />

      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Benefits />
        <BeforeAfter />
        <Stats />
        <Testimonials />
        <Offer />
        <Guarantee />
        <FAQ />
        <Shipping />
        <FinalCTA />
      </main>

      <Footer />
      <StickyAddToCart />
      <SpeedInsights />
    </>
  )
}
