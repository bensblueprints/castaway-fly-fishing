import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Legacy() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.legacy-img', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
        opacity: 0, x: -60, duration: 1.2, ease: 'power3.out'
      })
      gsap.from('.legacy-content > *', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 60%', toggleActions: 'play none none reverse' },
        opacity: 0, y: 40, duration: 1, stagger: 0.15, ease: 'power3.out'
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="legacy" ref={sectionRef} className="relative py-24 md:py-32 bg-river-dark noise overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="legacy-img relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop"
                alt="Fly fishing tradition"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 md:-right-10 bg-amber text-river-dark p-6 md:p-8">
              <p className="font-display text-4xl md:text-5xl font-bold">40+</p>
              <p className="font-ui text-xs uppercase tracking-widest mt-1">Years on the Water</p>
            </div>
          </div>

          <div className="legacy-content">
            <p className="font-ui text-xs uppercase tracking-widest-xl text-amber mb-4">Our Legacy</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-6 leading-tight">
              A Tradition Woven<br />Into the Current
            </h2>
            <p className="font-body text-cream/70 text-lg leading-relaxed mb-6">
              Since 1981, Castaway Fly Fishing has been the heartbeat of North Idaho's angling community. 
              What started as a small shop on 4th Street has grown into a trusted guide service and 
              outfitter for anglers from around the world.
            </p>
            <p className="font-body text-cream/70 text-lg leading-relaxed mb-8">
              We don't just sell gear — we live the sport. Every rod we build, every knot we tie, 
              and every stretch of river we navigate carries the weight of four decades of passion 
              and expertise.
            </p>
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-amber/30" />
              <span className="font-display italic text-amber text-lg">Est. 1981</span>
              <div className="h-px flex-1 bg-amber/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
