import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-label', { opacity: 0, y: 30, duration: 1, delay: 0.2, ease: 'power3.out' })
      gsap.from('.hero-title', { opacity: 0, y: 50, duration: 1.2, delay: 0.5, ease: 'power3.out' })
      gsap.from('.hero-sub', { opacity: 0, y: 30, duration: 1, delay: 0.9, ease: 'power3.out' })
      gsap.from('.hero-btns', { opacity: 0, y: 30, duration: 1, delay: 1.2, ease: 'power3.out' })
      gsap.from('.hero-scroll', { opacity: 0, duration: 1.5, delay: 2, ease: 'power2.out' })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-dvh flex items-center justify-center overflow-hidden"
    >
      {/* Background image - REAL shop header photo */}
      <div className="absolute inset-0">
        <img
          src="/images/shop-header.jpg"
          alt="Castaway Fly Fishing Shop gear"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/80 via-navy-900/50 to-navy-900" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
        <img
          src="/images/logo.jpg"
          alt="Castaway Outfitters Company"
          className="hero-label w-48 md:w-64 mx-auto mb-8 rounded-lg shadow-2xl"
        />
        <p className="hero-label font-ui text-xs md:text-sm uppercase tracking-widest text-amber mb-4">
          Est. 1981 — Coeur d'Alene, Idaho
        </p>
        <h1 className="hero-title font-display text-4xl md:text-6xl lg:text-7xl font-bold text-cream leading-[0.95] text-shadow-lg mb-6">
          Castaway Fly<br />Fishing Shop
        </h1>
        <p className="hero-sub font-body text-lg md:text-xl text-cream/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          40 years of professional fishing experience. This outfitter offers anglers 
          many remarkable opportunities to fish local waterways with large native fish populations.
        </p>
        <div className="hero-btns flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#services"
            className="bg-castaway-red text-cream font-ui text-sm uppercase tracking-widest px-8 py-4 hover:bg-red-700 transition-all duration-300 hover:scale-105"
          >
            Book a Trip
          </a>
          <a
            href="#contact"
            className="border border-cream/30 text-cream font-ui text-sm uppercase tracking-widest px-8 py-4 hover:bg-cream/10 transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="flex items-center justify-center gap-2 pb-8 hero-scroll">
          <ChevronDown className="text-cream/50 animate-bounce" size={24} />
        </div>
        <div className="glass py-4 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-cream/70 font-ui text-xs uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <span className="text-amber">◆</span>
              1114 North 4th Street, Coeur d'Alene, ID
            </div>
            <div className="flex items-center gap-6">
              <span className="hidden md:inline">Scenic Floats</span>
              <span className="hidden md:inline text-cream/30">•</span>
              <span className="hidden md:inline">Fly Fishing</span>
              <span className="hidden md:inline text-cream/30">•</span>
              <span className="hidden md:inline">Custom Rods</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
