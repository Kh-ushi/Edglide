'use client'

import { useEffect, useRef, useState } from 'react'

const BoundariesOfEngagement = () => {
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

  return (
    <section 
      ref={sectionRef}
      className="w-full bg-[#000000] py-32 px-6 border-t border-[#d946ef] border-opacity-20"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className={`font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white mb-16 text-left transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Boundaries of <span className="text-[#d946ef]">Engagement</span>
        </h2>

        <div className={`space-y-12 text-left transition-all duration-700 delay-150 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div>
            <p className="font-mono text-base md:text-lg text-white leading-relaxed mb-8">
              We work with candidates who demonstrate quantifiable professional achievement and genuine commitment to the application process.
            </p>
          </div>

          <div className="border-l-2 border-[#d946ef] pl-8 space-y-6">
            <div>
              <div className="font-mono text-xs text-[#d946ef] opacity-70 mb-2">CRITERION 01</div>
              <div className="font-mono text-sm text-white">Quantifiable professional achievement (not tenure)</div>
            </div>
            <div>
              <div className="font-mono text-xs text-[#d946ef] opacity-70 mb-2">CRITERION 02</div>
              <div className="font-mono text-sm text-white">Competitive test scores (710+ GMAT or equivalent)</div>
            </div>
            <div>
              <div className="font-mono text-xs text-[#d946ef] opacity-70 mb-2">CRITERION 03</div>
              <div className="font-mono text-sm text-white">Genuine commitment to the application process</div>
            </div>
          </div>

          <div className="pt-12 border-t border-[#d946ef] border-opacity-20">
            <p className="font-mono text-3xl md:text-4xl text-[#d946ef] font-bold mb-4">
              ₹1.8 Lakhs
            </p>
            <p className="font-mono text-sm text-white opacity-60">
              Minimum engagement. Comprehensive support through entire application cycle.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BoundariesOfEngagement