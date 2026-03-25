'use client'

import { useState } from 'react'
import HeroSection from '@/components/HeroSection'
import BrutalRealityEngine from '@/components/BrutalRealityEngine'
import ArchiveOfEvidence from '@/components/ArchiveOfEvidence'
import BoundariesOfEngagement from '@/components/BoundariesOfEngagement'
import IntentRouter from '@/components/IntentRouter'

export default function App() {
  const [showForm, setShowForm] = useState(false)

  const scrollToForm = () => {
    setShowForm(true)
    setTimeout(() => {
      document.getElementById('intent-router')?.scrollIntoView({ 
        behavior: 'smooth' 
      })
    }, 100)
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <HeroSection onCTAClick={scrollToForm} />
      <BrutalRealityEngine />
      <ArchiveOfEvidence />
      <BoundariesOfEngagement />
      {showForm && <IntentRouter />}
    </main>
  )
}