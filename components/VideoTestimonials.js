'use client'

import { useEffect, useRef, useState } from 'react'

const VideoTestimonials = () => {
  const sectionRef = useRef(null)
  const videoRefs = useRef([])
  const [isVisible, setIsVisible] = useState(false)
  const [currentVideo, setCurrentVideo] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)

  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      program: "Harvard Business School, Class of 2024",
      role: "Tech Product Manager",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // Placeholder - replace with actual video
      quote: "EdGlide transformed my generic tech narrative into a compelling leadership story."
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      program: "Wharton MBA, Class of 2024",
      role: "Finance Professional",
      videoUrl: "https://www.w3schools.com/html/movie.mp4", // Placeholder - replace with actual video
      quote: "The strategic guidance was invaluable. Every detail mattered."
    },
    {
      id: 3,
      name: "Ananya Desai",
      program: "Stanford GSB, Class of 2024",
      role: "Social Impact Entrepreneur",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // Placeholder - replace with actual video
      quote: "They saw potential in my story that I didn't know existed."
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Start first video when section becomes visible
          if (!hasStarted && videoRefs.current[0]) {
            videoRefs.current[0].play().catch(e => console.log('Autoplay prevented:', e))
            setHasStarted(true)
          }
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
  }, [hasStarted])

  const handleVideoEnd = (index) => {
    const nextIndex = (index + 1) % testimonials.length
    setCurrentVideo(nextIndex)
    
    // Play next video
    if (videoRefs.current[nextIndex]) {
      videoRefs.current[nextIndex].play().catch(e => console.log('Playback error:', e))
    }
  }

  return (
    <section 
      ref={sectionRef}
      className="w-full bg-[#0a0a0a] py-32 px-6 border-t border-white border-opacity-20 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px gradient-accent"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className={`font-['Playfair_Display'] text-4xl md:text-6xl font-bold text-[#f5f5f5] mb-6 slide-up ${
            isVisible ? 'visible' : ''
          }`}>
            Voices of Success
          </h2>
          <p className={`font-mono text-sm text-[#f5f5f5] opacity-60 max-w-2xl mx-auto slide-up stagger-2 ${
            isVisible ? 'visible' : ''
          }`}>
            Hear from candidates who transformed their applications with EdGlide.
          </p>
        </div>

        {/* Video Grid - Premium Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-white border-opacity-20">
          {testimonials.map((testimonial, idx) => (
            <div 
              key={testimonial.id}
              className={`
                relative group overflow-hidden bg-[#1a1a1a] border-r border-white border-opacity-20 last:border-r-0
                scale-in stagger-${idx + 3}
                ${isVisible ? 'visible' : ''}
                ${currentVideo === idx ? 'md:col-span-3 row-span-2' : 'md:col-span-1'}
                transition-all duration-700 ease-in-out
              `}
            >
              {/* Video */}
              <div className={`relative ${
                currentVideo === idx ? 'aspect-video' : 'aspect-square md:aspect-video'
              } overflow-hidden`}>
                <video
                  ref={el => videoRefs.current[idx] = el}
                  className="w-full h-full object-cover"
                  muted
                  playsInline
                  loop={false}
                  onEnded={() => handleVideoEnd(idx)}
                  poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%231a1a1a' width='400' height='300'/%3E%3C/svg%3E"
                >
                  <source src={testimonial.videoUrl} type="video/mp4" />
                </video>
                
                {/* Play indicator for active video */}
                {currentVideo === idx && (
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black bg-opacity-50 px-3 py-2">
                    <div className="w-2 h-2 bg-white animate-pulse"></div>
                    <span className="font-mono text-xs text-white">PLAYING</span>
                  </div>
                )}
                
                {/* Overlay with info */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 ${
                  currentVideo !== idx ? 'opacity-100' : ''
                }`}>
                  <p className="font-mono text-xs text-white opacity-70 mb-2">{testimonial.role}</p>
                  <h3 className="font-['Playfair_Display'] text-xl text-white font-bold mb-2">
                    {testimonial.name}
                  </h3>
                  <p className="font-mono text-xs text-white opacity-60">{testimonial.program}</p>
                </div>
              </div>

              {/* Quote - Shows when video is featured */}
              {currentVideo === idx && (
                <div className="p-8 md:p-12 bg-[#0a0a0a] border-t border-white border-opacity-20">
                  <p className="font-mono text-base md:text-lg text-[#f5f5f5] italic leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="mt-6 flex items-center gap-4">
                    <div className="flex-1 h-px bg-white opacity-20"></div>
                    <div className="font-mono text-xs text-[#f5f5f5] opacity-50">
                      {testimonial.name} • {testimonial.program}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Video Navigation Dots */}
        <div className="flex justify-center items-center gap-3 mt-12">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentVideo(idx)
                if (videoRefs.current[idx]) {
                  videoRefs.current[idx].play().catch(e => console.log('Play error:', e))
                }
              }}
              className={`transition-all duration-300 ${
                currentVideo === idx 
                  ? 'w-12 h-1 bg-white' 
                  : 'w-8 h-1 bg-white opacity-30 hover:opacity-60'
              }`}
              aria-label={`Play video ${idx + 1}`}
            >
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VideoTestimonials