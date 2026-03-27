'use client'

import { useEffect, useState, useRef } from 'react'

const HeroSection = ({ onCTAClick }) => {
  const [mounted, setMounted] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const heroRef = useRef(null)

  useEffect(() => {
    setMounted(true)
    
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Parallax effect
  const parallaxY = scrollY * 0.5

  return (
    <section 
      ref={heroRef}
      className="relative h-screen w-full bg-[#000000] flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      {/* Animated background grid with magenta */}
      <div className="absolute inset-0 opacity-5" style={{ transform: `translateY(${parallaxY}px)` }}>
        <div className="absolute top-0 left-0 w-full h-px bg-[#d946ef] animate-float"></div>
        <div className="absolute top-1/3 left-0 w-full h-px bg-[#d946ef] animate-float-delayed"></div>
        <div className="absolute top-2/3 left-0 w-full h-px bg-[#d946ef] animate-float"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-[#d946ef] animate-float-delayed"></div>
        
        {/* Vertical lines */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-[#d946ef] opacity-50"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-[#d946ef] opacity-50"></div>
      </div>

      {/* Floating accent elements - magenta */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-[#d946ef] opacity-30 animate-float magenta-glow"></div>
      <div className="absolute top-40 right-20 w-3 h-3 border border-[#d946ef] opacity-30 animate-float-delayed"></div>
      <div className="absolute bottom-40 left-20 w-2 h-2 bg-[#d946ef] opacity-30 animate-float"></div>

      {/* Content */}
      <div className={`relative z-10 max-w-5xl mx-auto text-center transition-all duration-1000 ${
        mounted ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'
      }`}>
        <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-8">
          Your <span className="text-[#d946ef]">750 GMAT</span> Will Not Save You.
        </h1>
        
        <p className="font-mono text-sm md:text-base text-[#ffffff] opacity-70 max-w-2xl mx-auto mb-16 tracking-wide">
          Elite programs reject structurally weak applications regardless of test scores.
        </p>
      </div>

      {/* CTA Button with enhanced animation */}
      <div className={`absolute bottom-20 left-1/2 -translate-x-1/2 z-20 transition-all duration-1000 delay-300 ${
        mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        <button 
          onClick={onCTAClick}
          className="btn-brutal uppercase group relative"
        >
          <span className="relative z-10">Schedule Consultation</span>
        </button>
        
        {/* Pulsing indicator - magenta */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
          <div className="w-1 h-1 bg-[#d946ef] opacity-70 animate-pulse"></div>
          <div className="w-1 h-1 bg-[#d946ef] opacity-70 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-1 h-1 bg-[#d946ef] opacity-70 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>

      {/* Bottom border - magenta */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-[#d946ef] opacity-30"></div>
    </section>
  )
}

export default HeroSection