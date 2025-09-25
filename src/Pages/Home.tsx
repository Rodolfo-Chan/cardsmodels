import { useEffect } from 'react'
import HeroSection from '../components/HeroSection'
import BrandGrid from '../components/BrandGrid'
import Promotions from '../components/Promotions'
import Testimonials from '../components/Testimonials'

export default function Home() {
  useEffect(() => {
    document.title = 'AutoMarket - Inicio'
  }, [])

  return (
    <div>
      <HeroSection />
      <BrandGrid />
      <Promotions />
      <Testimonials />
    </div>
  )
}