'use client'

import { useEffect, useRef, useState } from 'react'

const CalendlySection = () => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [calendlyLoaded, setCalendlyLoaded] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !calendlyLoaded) {
          loadCalendly()
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [calendlyLoaded])

  const loadCalendly = () => {
    if (typeof window !== 'undefined' && window.Calendly) {
      window.Calendly.initInlineWidget({
        url: 'https://calendly.com/d/demo/15min',
        parentElement: document.getElementById('calendly-embed'),
        prefill: {},
        utm: {}
      })
      setCalendlyLoaded(true)
    }
  }

  return (
    <section 
      id="book-consultation"
      ref={sectionRef}
      className="w-full bg-[#0a0a0a] py-24 px-6 border-t border-[#d946ef] border-opacity-20"
    >
      <div className="max-w-5xl mx-auto">
        <div className={`mb-12 text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white mb-6">
            Book Your <span className="text-[#d946ef]">Consultation</span>
          </h2>
          <p className="font-mono text-sm text-white opacity-60 max-w-2xl mx-auto">
            Schedule a diagnostic consultation to discuss your profile and application strategy.
          </p>
        </div>

        {/* Calendly Embed */}
        <div 
          className={`transition-all duration-700 delay-300 border-2 border-[#d946ef] border-opacity-20 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div 
            id="calendly-embed" 
            className="bg-white min-h-[700px]"
            style={{ height: '700px' }}
          >
            {!calendlyLoaded && (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="w-8 h-8 border-2 border-[#d946ef] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="font-mono text-sm text-[#0a0a0a]">Loading calendar...</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CalendlySection