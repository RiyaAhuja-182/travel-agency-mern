import HeroSection from './components/HeroSection'
import ServicesSection from './components/ServicesSection'
import DestinationsSection from './components/DestinationsSection'
import ContactSection from './components/ContactSection'

const Home = () => {
  return (
    <main className="bg-white">
      <HeroSection />
      <ServicesSection />
      <DestinationsSection />
      <ContactSection />
    </main>
  )
}

export default Home
