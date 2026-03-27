'use client'

import { useEffect, useState } from 'react'

const HeroSection = ({ onCTAClick }) => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative h-screen w-full bg-[#0a0a0a] flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Subtle background effect - pure CSS */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-px bg-white"></div>
        <div className="absolute top-1/3 left-0 w-full h-px bg-white"></div>
        <div className="absolute top-2/3 left-0 w-full h-px bg-white"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-white"></div>
      </div>

      {/* Content */}
      <div className={`relative z-10 max-w-5xl mx-auto text-center transition-all duration-1000 ${
        mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl lg:text-8xl font-bold text-[#f5f5f5] leading-tight mb-8">
          Your 750 GMAT Will Not Save You.
        </h1>
        
        <p className="font-mono text-sm md:text-base text-[#f5f5f5] opacity-70 max-w-2xl mx-auto mb-16 tracking-wide">
          Elite programs reject structurally weak applications regardless of test scores.
        </p>
      </div>

      {/* CTA Button - Fixed near bottom */}
      <div className={`absolute bottom-20 left-1/2 -translate-x-1/2 z-20 transition-all duration-1000 delay-300 ${
        mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        <button 
          onClick={onCTAClick}
          className="btn-brutal uppercase group relative overflow-hidden"
        >
          <span className="relative z-10">Schedule Consultation</span>
        </button>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-white opacity-20"></div>
    </section>
  )
}

export default HeroSection