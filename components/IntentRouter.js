'use client'

import { useState, useEffect } from 'react'

const IntentRouter = () => {
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState({
    gmat: null,
    experience: null,
    intent: null
  })
  const [isQualified, setIsQualified] = useState(null)
  const [calendlyLoaded, setCalendlyLoaded] = useState(false)

  // Questions
  const questions = {
    1: {
      question: "What is your GMAT score range?",
      options: [
        { label: "Under 650", value: "under_650" },
        { label: "650–700", value: "650_700" },
        { label: "710+", value: "710_plus" },
        { label: "Not yet taken", value: "not_taken" }
      ]
    },
    2: {
      question: "Years of professional experience?",
      options: [
        { label: "0–3 years", value: "0_3" },
        { label: "4–5 years", value: "4_5" },
        { label: "6–7 years", value: "6_7" },
        { label: "8+ years", value: "8_plus" }
      ]
    },
    3: {
      question: "What is your current intent?",
      options: [
        { label: "Exploring options", value: "exploring" },
        { label: "Actively applying (₹1.5L+ budget)", value: "serious" }
      ]
    }
  }

  const handleAnswer = (questionKey, value) => {
    const newAnswers = { ...answers, [questionKey]: value }
    setAnswers(newAnswers)

    // Move to next step or evaluate
    if (step < 3) {
      setStep(step + 1)
    } else {
      evaluateQualification(newAnswers)
    }
  }

  const evaluateQualification = (finalAnswers) => {
    // Qualification logic:
    // GMAT: 710+ OR equivalent
    // Experience: 4+ years (4_5, 6_7, 8_plus)
    // Intent: serious
    
    const hasGoodGMAT = finalAnswers.gmat === '710_plus'
    const hasExperience = ['4_5', '6_7', '8_plus'].includes(finalAnswers.experience)
    const isSerious = finalAnswers.intent === 'serious'

    const qualified = hasGoodGMAT && hasExperience && isSerious
    setIsQualified(qualified)

    // Load Calendly only if qualified
    if (qualified) {
      loadCalendly()
    }
  }

  const loadCalendly = () => {
    if (typeof window !== 'undefined' && window.Calendly) {
      window.Calendly.initInlineWidget({
        url: 'https://calendly.com/edglide-consult/30min',
        parentElement: document.getElementById('calendly-embed'),
        prefill: {},
        utm: {}
      })
      setCalendlyLoaded(true)
    }
  }

  const resetForm = () => {
    setStep(1)
    setAnswers({ gmat: null, experience: null, intent: null })
    setIsQualified(null)
    setCalendlyLoaded(false)
  }

  const getCurrentQuestionKey = () => {
    if (step === 1) return 'gmat'
    if (step === 2) return 'experience'
    if (step === 3) return 'intent'
  }

  return (
    <section id="intent-router" className="w-full bg-[#1a1a1a] py-24 px-6 border-t border-white border-opacity-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-16 text-left">
          Zero-Party Data Intent Router
        </h2>

        {/* Question Flow */}
        {isQualified === null && (
          <div className="min-h-[400px]">
            {/* Progress */}
            <div className="flex items-center gap-2 mb-12">
              {[1, 2, 3].map((num) => (
                <div key={num} className="flex items-center">
                  <div className={`w-8 h-8 border border-white flex items-center justify-center font-mono text-xs ${
                    num === step ? 'bg-white text-[#0a0a0a]' : 
                    num < step ? 'bg-[#0a0a0a] text-white opacity-50' : 
                    'bg-[#0a0a0a] text-white opacity-30'
                  }`}>
                    {num}
                  </div>
                  {num < 3 && <div className="w-12 h-px bg-white opacity-20"></div>}
                </div>
              ))}
            </div>

            {/* Current Question */}
            <div className="mb-12">
              <p className="font-mono text-xs text-[#f5f5f5] opacity-50 mb-4">QUESTION {step} OF 3</p>
              <h3 className="font-['Playfair_Display'] text-2xl md:text-3xl font-bold text-[#f5f5f5] mb-8">
                {questions[step].question}
              </h3>

              {/* Options */}
              <div className="space-y-0">
                {questions[step].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(getCurrentQuestionKey(), option.value)}
                    className="w-full text-left p-6 border border-white border-opacity-20 bg-[#0a0a0a] hover:bg-white hover:text-[#0a0a0a] transition-none font-mono text-sm"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Back Button */}
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="font-mono text-xs text-[#f5f5f5] opacity-60 hover:opacity-100 transition-none"
              >
                ← Back
              </button>
            )}
          </div>
        )}

        {/* Qualified - Show Calendly */}
        {isQualified === true && (
          <div>
            <div className="mb-8 p-8 border border-white border-opacity-20 bg-[#0a0a0a]">
              <p className="font-mono text-sm text-[#f5f5f5] mb-4">
                Your profile meets our engagement criteria.
              </p>
              <p className="font-mono text-xs text-[#f5f5f5] opacity-60">
                Schedule a diagnostic consultation below. This is not a sales call.
              </p>
            </div>

            {/* Calendly Embed */}
            <div 
              id="calendly-embed" 
              className="bg-white min-h-[700px]"
              style={{ height: '700px' }}
            >
              {!calendlyLoaded && (
                <div className="flex items-center justify-center h-full">
                  <p className="font-mono text-sm text-[#0a0a0a]">Loading calendar...</p>
                </div>
              )}
            </div>

            <button
              onClick={resetForm}
              className="mt-6 font-mono text-xs text-[#f5f5f5] opacity-60 hover:opacity-100 transition-none"
            >
              ← Start over
            </button>
          </div>
        )}

        {/* Not Qualified */}
        {isQualified === false && (
          <div className="min-h-[400px]">
            <div className="p-12 border border-white border-opacity-20 bg-[#0a0a0a] text-center">
              <h3 className="font-['Playfair_Display'] text-2xl md:text-3xl font-bold text-[#f5f5f5] mb-6">
                This program may not be the right fit at this stage.
              </h3>
              
              <p className="font-mono text-sm text-[#f5f5f5] opacity-70 mb-8 max-w-2xl mx-auto leading-relaxed">
                Our methodology is optimized for candidates with established professional trajectories and competitive baseline metrics. We recommend strengthening your profile fundamentals before engaging premium consulting services.
              </p>

              <div className="pt-8 border-t border-white border-opacity-10">
                <p className="font-mono text-xs text-[#f5f5f5] opacity-50 mb-4">RECOMMENDED ACTIONS</p>
                <ul className="font-mono text-sm text-[#f5f5f5] opacity-60 space-y-2 text-left max-w-md mx-auto">
                  <li>→ Achieve 710+ GMAT/equivalent GRE</li>
                  <li>→ Build 4+ years substantive work experience</li>
                  <li>→ Secure budget alignment (₹1.5L+ for consulting)</li>
                </ul>
              </div>

              <button
                onClick={resetForm}
                className="mt-12 btn-brutal"
              >
                Restart Assessment
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default IntentRouter