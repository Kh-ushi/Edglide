'use client'

import HeroSection from '@/components/HeroSection'
import BrutalRealityEngine from '@/components/BrutalRealityEngine'
import ArchiveOfEvidence from '@/components/ArchiveOfEvidence'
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
    <main className="min-h-screen bg-[#0a0a0a]">
      <HeroSection onCTAClick={scrollToCalendly} />
      <BrutalRealityEngine />
      <CTASection onCTAClick={scrollToCalendly} position="mid" />
      <ArchiveOfEvidence />
      <BoundariesOfEngagement />
      <CTASection onCTAClick={scrollToCalendly} position="end" />
      <CalendlySection />
    </main>
  )
}