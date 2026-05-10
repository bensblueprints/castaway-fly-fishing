import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function VideoSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.video-content', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        opacity: 0, y: 40, duration: 1, ease: 'power3.out'
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="video" ref={sectionRef} className="relative py-24 md:py-32 bg-navy-900 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber/30 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-6">
        <div className="video-content text-center mb-12">
          <p className="font-ui text-xs uppercase tracking-widest text-amber mb-4">See It In Action</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-6">
            Experience the Castaway Difference
          </h2>
          <p className="font-body text-cream/60 text-lg max-w-2xl mx-auto">
            Watch what a day on the water with Castaway Fly Fishing looks like. 
            From the first cast to the last fish, we make every trip memorable.
          </p>
        </div>

        <div className="relative aspect-video bg-navy-800 border border-cream/10 overflow-hidden">
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/hMmIpMPY24Y?start=19"
            title="Castaway Fly Fishing"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
