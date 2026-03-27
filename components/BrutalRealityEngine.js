'use client'

import { useEffect, useRef, useState } from 'react'

const BrutalRealityEngine = () => {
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

  const realities = [
    {
      title: "Test Scores Are Entry Fees, Not Qualifications",
      metric: "750 GMAT",
      finding: "92% of rejected applicants had above-median test scores for their target programs.",
      implication: "High scores grant access to consideration. They do not grant admission."
    },
    {
      title: "Career Progression Trumps Brand Names",
      metric: "FAANG Experience",
      finding: "67% of FAANG candidates were rejected from M7 programs due to lateral career movement.",
      implication: "Prestigious employers without vertical growth signal stagnation."
    },
    {
      title: "Generic Narratives Fail at Scale",
      metric: "5,000+ Applications",
      finding: "AdComs spend 6-8 minutes per application. Pattern recognition eliminates generic stories instantly.",
      implication: "If your story feels familiar, it's invisible."
    },
    {
      title: "Self-Directed Applications Have 11% Success Rate",
      metric: "M7 Acceptance Rate",
      finding: "Candidates without professional guidance average 1 in 9 success. Structural defects compound.",
      implication: "You don't know what you don't know."
    }
  ]

  return (
    <section 
      ref={sectionRef}
      className="w-full bg-[#000000] py-32 px-6 border-t border-[#d946ef] border-opacity-20 relative"
    >
      {/* Background accent - magenta */}
      <div className="absolute top-0 left-0 w-full h-px gradient-accent"></div>
      
      <div className="max-w-7xl mx-auto">
        <h2 className={`font-['Playfair_Display'] text-4xl md:text-6xl font-bold text-white mb-20 text-left slide-up ${
          isVisible ? 'visible' : ''
        }`}>
          <span className="text-[#d946ef]">Brutal</span> Reality Engine
        </h2>

        {/* Enhanced Bento Grid with hover effects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {realities.map((reality, idx) => (
            <div 
              key={idx}
              className={`
                p-10 md:p-14 border border-white border-opacity-10 card-lift
                ${idx === 0 ? 'md:col-span-2' : ''}
                ${idx === 3 ? 'md:col-span-2 bg-[#0a0a0a]' : 'bg-[#000000]'}
                slide-up stagger-${idx + 1}
                ${isVisible ? 'visible' : ''}
                relative overflow-hidden group
              `}
            >
              {/* Hover gradient accent - magenta */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d946ef] to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-500 -translate-x-full group-hover:translate-x-full" style={{ transition: 'transform 1s ease' }}></div>
              
              <div className="relative z-10">
                <div className="font-mono text-xs text-[#d946ef] opacity-70 mb-6 tracking-widest">
                  DATA POINT {String(idx + 1).padStart(2, '0')}
                </div>
                
                <h3 className="font-['Playfair_Display'] text-2xl md:text-3xl font-bold text-white mb-8">
                  {reality.title}
                </h3>
                
                <div className="mb-6 pb-6 border-b border-[#d946ef] border-opacity-20">
                  <span className="font-mono text-sm text-white opacity-70">METRIC: </span>
                  <span className="font-mono text-sm text-[#d946ef] font-bold">{reality.metric}</span>
                </div>
                
                <p className="font-mono text-sm text-white opacity-80 mb-6 leading-relaxed">
                  {reality.finding}
                </p>
                
                <p className="font-mono text-xs text-white opacity-60 leading-relaxed italic">
                  → {reality.implication}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BrutalRealityEngine