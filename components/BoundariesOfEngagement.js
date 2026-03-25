'use client'

const BoundariesOfEngagement = () => {
  return (
    <section className="w-full bg-[#0a0a0a] py-32 px-6 border-t border-white border-opacity-20">
      <div className="max-w-4xl">
        <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-16 text-left">
          Boundaries of Engagement
        </h2>

        <div className="space-y-12 text-left">
          <div>
            <p className="font-mono text-base md:text-lg text-[#f5f5f5] leading-relaxed mb-8">
              We do not accept all candidates. This is not a volume business.
            </p>
            
            <p className="font-mono text-base md:text-lg text-[#f5f5f5] leading-relaxed mb-8">
              Our process requires significant intellectual and temporal investment. We work only with candidates who demonstrate:
            </p>
          </div>

          <div className="border-l-2 border-white pl-8 space-y-6">
            <div>
              <div className="font-mono text-xs text-[#f5f5f5] opacity-50 mb-2">CRITERION 01</div>
              <div className="font-mono text-sm text-[#f5f5f5]">Quantifiable professional achievement (not tenure)</div>
            </div>
            <div>
              <div className="font-mono text-xs text-[#f5f5f5] opacity-50 mb-2">CRITERION 02</div>
              <div className="font-mono text-sm text-[#f5f5f5]">Competitive test scores (710+ GMAT or equivalent)</div>
            </div>
            <div>
              <div className="font-mono text-xs text-[#f5f5f5] opacity-50 mb-2">CRITERION 03</div>
              <div className="font-mono text-sm text-[#f5f5f5]">Genuine commitment to the application process</div>
            </div>
          </div>

          <div className="pt-12 border-t border-white border-opacity-20">
            <p className="font-mono text-3xl md:text-4xl text-white font-bold mb-4">
              ₹1.8 Lakhs
            </p>
            <p className="font-mono text-sm text-[#f5f5f5] opacity-60">
              Minimum engagement. Comprehensive support through entire application cycle.
            </p>
          </div>

          <div className="pt-8">
            <p className="font-mono text-sm text-[#f5f5f5] opacity-70 leading-relaxed">
              If this pricing signals inaccessibility, this program is not aligned with your current stage. We recommend building professional capital before pursuing elite MBA programs.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BoundariesOfEngagement