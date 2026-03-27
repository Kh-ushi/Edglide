'use client'

import { useEffect, useRef, useState } from 'react'

const ArchiveOfEvidence = () => {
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

  const cases = [
    {
      id: "CASE-2024-047",
      base: "Indian Male, Tech, 3 YOE",
      metric: "760 GMAT, 3.8 GPA",
      flaw: "Zero leadership demonstration. Generic 'want to transition to consulting' narrative.",
      intervention: "Restructured profile around quantified impact metrics. Built alternative leadership evidence through community work. Rewrote career story as systems-thinking evolution.",
      outcome: "Wharton (Matriculated), Kellogg, Columbia"
    },
    {
      id: "CASE-2024-112",
      base: "Indian Female, Consulting, 5 YOE",
      metric: "740 GMAT, 3.6 GPA",
      flaw: "Over-represented background. No differentiation from 2,000+ similar applicants.",
      intervention: "Identified non-obvious spike: healthcare policy work during pandemic. Anchored entire narrative on unique intersection of consulting + health equity.",
      outcome: "Harvard (Matriculated), Stanford Waitlist → Admit"
    },
    {
      id: "CASE-2023-203",
      base: "International, Finance, 6 YOE",
      metric: "730 GMAT, 3.4 GPA",
      flaw: "Weak undergraduate performance. Unclear post-MBA goals.",
      intervention: "Addressed GPA with additional coursework + strong quant signal. Created hyper-specific post-MBA roadmap with named firms and practice areas.",
      outcome: "Booth, Yale SOM (Matriculated)"
    },
    {
      id: "CASE-2024-156",
      base: "US Domestic, Non-Profit, 4 YOE",
      metric: "710 GMAT, 3.9 GPA",
      flaw: "Low salary raised 'commitment to business' concerns. Vague impact claims.",
      intervention: "Quantified non-profit impact using business metrics ($2.1M raised, 40% efficiency gain). Positioned as mission-driven operator, not idealist.",
      outcome: "Kellogg (Matriculated), Tuck, Fuqua"
    }
  ]

  return (
    <section 
      ref={sectionRef}
      className="w-full bg-[#1a1a1a] py-24 px-6 border-t border-white border-opacity-20"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className={`font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4 text-left transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Archive of Evidence
        </h2>
        
        <p className={`font-mono text-sm text-[#f5f5f5] opacity-60 mb-16 text-left transition-all duration-700 delay-150 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Anonymized case reports from the 2023-2024 admissions cycle.
        </p>

        {/* Case Stack */}
        <div className="space-y-0">
          {cases.map((case_item, idx) => (
            <div 
              key={idx}
              className={`border border-white border-opacity-20 bg-[#0a0a0a] p-8 md:p-12 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${(idx + 2) * 100}ms` }}
            >
              {/* Case Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-6 border-b border-white border-opacity-10">
                <div className="font-mono text-xs text-white font-bold tracking-widest mb-2 md:mb-0">
                  {case_item.id}
                </div>
                <div className="font-mono text-xs text-[#f5f5f5] opacity-50">
                  CLASSIFICATION: STRUCTURAL REHABILITATION
                </div>
              </div>

              {/* Case Details - Report Format */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <div className="font-mono text-xs text-[#f5f5f5] opacity-50 mb-2">STUDENT BASE</div>
                  <div className="font-mono text-sm text-[#f5f5f5]">{case_item.base}</div>
                </div>
                <div>
                  <div className="font-mono text-xs text-[#f5f5f5] opacity-50 mb-2">METRICS</div>
                  <div className="font-mono text-sm text-[#f5f5f5]">{case_item.metric}</div>
                </div>
              </div>

              <div className="mb-6">
                <div className="font-mono text-xs text-[#f5f5f5] opacity-50 mb-2">STRUCTURAL FLAW</div>
                <div className="font-mono text-sm text-[#f5f5f5] leading-relaxed">{case_item.flaw}</div>
              </div>

              <div className="mb-6 p-6 bg-[#1a1a1a] border-l-2 border-white">
                <div className="font-mono text-xs text-[#f5f5f5] opacity-50 mb-2">EDGLIDE INTERVENTION</div>
                <div className="font-mono text-sm text-[#f5f5f5] leading-relaxed">{case_item.intervention}</div>
              </div>

              <div>
                <div className="font-mono text-xs text-[#f5f5f5] opacity-50 mb-2">OUTCOME</div>
                <div className="font-mono text-sm text-white font-bold">{case_item.outcome}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ArchiveOfEvidence