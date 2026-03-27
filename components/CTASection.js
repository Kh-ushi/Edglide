'use client'

import { useEffect, useRef, useState } from 'react'

const CTASection = ({ onCTAClick, position }) => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const content = {
    reality: {
      title: "See the Evidence Yourself",
      subtitle: "Book a consultation to understand how we transform applications.",
      accent: "DATA-DRIVEN APPROACH"
    },
    evidence: {
      title: "Your Story Deserves This Level of Craft",
      subtitle: "Let's discuss how we can elevate your application.",
      accent: "PROVEN METHODOLOGY"
    },
    testimonials: {
      title: "Join Our Success Stories",
      subtitle: "Schedule a diagnostic consultation to begin your transformation.",
      accent: "VERIFIED RESULTS"
    },
    final: {
      title: "Ready to Transform Your Application?",
      subtitle: "Book your consultation now. Limited slots available.",
      accent: "ACT NOW"
    }
  }

  return (
    <section 
      ref={sectionRef}
      className="w-full bg-[#000000] py-24 px-6 border-t border-[#d946ef] border-opacity-20 relative overflow-hidden"
    >
      {/* Decorative elements - magenta */}
      <div className="absolute top-0 left-0 w-full h-px gradient-accent"></div>
      <div className="absolute top-10 right-10 w-20 h-20 border border-[#d946ef] opacity-10 animate-float"></div>
      <div className="absolute bottom-10 left-10 w-16 h-16 border border-[#d946ef] opacity-10 animate-float-delayed"></div>
      
      <div className={`max-w-4xl mx-auto text-center scale-in ${
        isVisible ? 'visible' : ''
      }`}>
        <div className="font-mono text-xs text-[#d946ef] opacity-70 mb-6 tracking-widest">
          {content[position].accent}
        </div>
        
        <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl font-bold text-white mb-6">
          {content[position].title}
        </h2>
        
        <p className="font-mono text-sm md:text-base text-white opacity-70 mb-12 max-w-2xl mx-auto leading-relaxed">
          {content[position].subtitle}
        </p>

        <button 
          onClick={onCTAClick}
          className="btn-brutal uppercase inline-block"
        >
          Schedule Consultation
        </button>
        
        {/* Decorative line - magenta */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="w-12 h-px bg-[#d946ef] opacity-30"></div>
          <div className="w-2 h-2 border border-[#d946ef] opacity-30"></div>
          <div className="w-12 h-px bg-[#d946ef] opacity-30"></div>
        </div>
      </div>
    </section>
  )
}

export default CTASection