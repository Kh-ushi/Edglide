'use client'

import HeroSection from '@/components/HeroSection'
import BrutalRealityEngine from '@/components/BrutalRealityEngine'
import ArchiveOfEvidence from '@/components/ArchiveOfEvidence'
import VideoTestimonials from '@/components/VideoTestimonials'
import BoundariesOfEngagement from '@/components/BoundariesOfEngagement'
import CalendlySection from '@/components/CalendlySection'
import CTASection from '@/components/CTASection'

export default function App() {
  const scrollToCalendly = () => {
    document.getElementById('book-consultation')?.scrollIntoView({ 
      behavior: 'smooth' 
    })
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      <HeroSection onCTAClick={scrollToCalendly} />
      <BrutalRealityEngine />
      <CTASection onCTAClick={scrollToCalendly} position="reality" />
      <ArchiveOfEvidence />
      <CTASection onCTAClick={scrollToCalendly} position="evidence" />
      <VideoTestimonials />
      <CTASection onCTAClick={scrollToCalendly} position="testimonials" />
      <BoundariesOfEngagement />
      <CTASection onCTAClick={scrollToCalendly} position="final" />
      <CalendlySection />
    </main>
  )
}