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
  }, [])

  const content = {
    mid: {
      title: "See How We Transform Applications",
      subtitle: "Schedule a diagnostic consultation to discuss your profile."
    },
    end: {
      title: "Ready to Build Your Competitive Edge?",
      subtitle: "Book a consultation to begin your application transformation."
    }
  }

  return (
    <section 
      ref={sectionRef}
      className="w-full bg-[#0a0a0a] py-24 px-6 border-t border-white border-opacity-20"
    >
      <div className={`max-w-4xl mx-auto text-center transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-[#f5f5f5] mb-6">
          {content[position].title}
        </h2>
        
        <p className="font-mono text-sm md:text-base text-[#f5f5f5] opacity-70 mb-12 max-w-2xl mx-auto">
          {content[position].subtitle}
        </p>

        <button 
          onClick={onCTAClick}
          className="btn-brutal uppercase inline-block"
        >
          Schedule Consultation
        </button>
      </div>
    </section>
  )
}

export default CTASection