import { useEffect } from 'react'
import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import Services from '../components/Services'
import Why from '../components/Why'
import Fleet from '../components/Fleet'
import Process from '../components/Process'
import Routes from '../components/Routes'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import CloudDivider from '../components/CloudDivider'

export default function HomePage() {
  useEffect(() => {
    document.title = 'OKI WAY Logistics | Transport Aerian Moldova · China · Europa'
  }, [])

  return (
    <>
      <Hero />
      <Ticker />
      <Services />
      <CloudDivider bgColor="#ffffff" fill="var(--cream)" />
      <Why />
      <CloudDivider bgColor="var(--cream)" fill="var(--cream)" flip />
      <Fleet />
      <CloudDivider bgColor="var(--cream)" fill="#ffffff" />
      <Process />
      <CloudDivider bgColor="#ffffff" fill="var(--cream)" />
      <Routes />
      <CloudDivider bgColor="var(--cream)" fill="#ffffff" />
      <Testimonials />
      <CloudDivider bgColor="#ffffff" fill="var(--cream)" />
      <Contact />
      <CloudDivider bgColor="var(--cream)" fill="var(--cream)" fillTo="#0C4A6E" />
      <Footer />
    </>
  )
}
