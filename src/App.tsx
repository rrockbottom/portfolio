import { useState } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { WhatsAppFloat } from './components/layout/WhatsAppFloat'
import { Hero } from './components/sections/Hero'
import { Marquee } from './components/sections/Marquee'
import { About } from './components/sections/About'
import { Services } from './components/sections/Services'
import { Work } from './components/sections/Work'
import { Process } from './components/sections/Process'
import { Pricing } from './components/sections/Pricing'
import { WhyUs } from './components/sections/WhyUs'
import { Testimonials } from './components/sections/Testimonials'
import { Faq } from './components/sections/Faq'
import { Contact } from './components/sections/Contact'
import { scrollToId } from './lib/utils'

function App() {
  const [quoteRequest, setQuoteRequest] = useState<{ service: string; nonce: number } | null>(null)

  const requestQuote = (service = '') => {
    setQuoteRequest({ service, nonce: Date.now() })
    scrollToId('contact')
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-[13px] focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <div className="grain" aria-hidden="true" />

      <Navbar />

      <main id="main" tabIndex={-1}>
        <Hero onStartProject={() => requestQuote()} />
        <Marquee />
        <About />
        <Services onQuote={requestQuote} />
        <Work />
        <Process />
        <Pricing onQuote={requestQuote} />
        <WhyUs />
        <Testimonials />
        <Faq />
        <Contact quoteRequest={quoteRequest} />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  )
}

export default App
