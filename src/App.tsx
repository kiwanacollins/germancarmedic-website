import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandBar from './components/BrandBar'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import AppPreview from './components/AppPreview'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandBar />
        <HowItWorks />
        <Features />
        <AppPreview />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}

export default App
