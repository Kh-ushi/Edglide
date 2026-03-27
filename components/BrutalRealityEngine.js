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
      className="w-full bg-[#0a0a0a] py-24 px-6 border-t border-white border-opacity-20"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className={`font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-16 text-left transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Brutal Reality Engine
        </h2>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {realities.map((reality, idx) => (
            <div 
              key={idx}
              className={`
                p-8 md:p-12 border border-white border-opacity-20
                ${idx === 0 ? 'md:col-span-2' : ''}
                ${idx === 3 ? 'md:col-span-2 bg-[#1a1a1a]' : 'bg-[#0a0a0a]'}
                transition-all duration-700
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
              `}
              style={{ transitionDelay: `${(idx + 1) * 150}ms` }}
            >
              <div className="font-mono text-xs text-[#f5f5f5] opacity-50 mb-4 tracking-widest">
                DATA POINT {String(idx + 1).padStart(2, '0')}
              </div>
              
              <h3 className="font-['Playfair_Display'] text-2xl md:text-3xl font-bold text-[#f5f5f5] mb-6">
                {reality.title}
              </h3>
              
              <div className="mb-4 pb-4 border-b border-white border-opacity-10">
                <span className="font-mono text-sm text-[#f5f5f5] opacity-70">METRIC: </span>
                <span className="font-mono text-sm text-white font-bold">{reality.metric}</span>
              </div>
              
              <p className="font-mono text-sm text-[#f5f5f5] opacity-80 mb-4 leading-relaxed">
                {reality.finding}
              </p>
              
              <p className="font-mono text-xs text-[#f5f5f5] opacity-60 leading-relaxed italic">
                → {reality.implication}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BrutalRealityEngine