import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-img', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
        opacity: 0, x: -60, duration: 1.2, ease: 'power3.out'
      })
      gsap.from('.about-content > *', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 60%', toggleActions: 'play none none reverse' },
        opacity: 0, y: 40, duration: 1, stagger: 0.15, ease: 'power3.out'
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-24 md:py-32 bg-navy-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="about-img relative">
            <div className="aspect-[4/3] overflow-hidden rounded-sm">
              <img
                src="/images/fish-net.png"
                alt="Beautiful cutthroat trout caught on a Castaway guided trip"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 md:-right-10 bg-castaway-red text-cream p-6 md:p-8">
              <p className="font-display text-4xl md:text-5xl font-bold">40+</p>
              <p className="font-ui text-xs uppercase tracking-widest mt-1">Years of Experience</p>
            </div>
          </div>

          <div className="about-content">
            <p className="font-ui text-xs uppercase tracking-widest text-amber mb-4">About Us</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-6 leading-tight">
              Est. 1981 in Scenic<br />Coeur d'Alene, Idaho
            </h2>
            <p className="font-body text-cream/70 text-lg leading-relaxed mb-6">
              Castaway Fly Fishing Shop has been serving anglers in North Idaho for over four decades. 
              We are a full-service outfitter offering remarkable opportunities to fish local waterways 
              with large native fish populations.
            </p>
            <p className="font-body text-cream/70 text-lg leading-relaxed mb-8">
              The Coeur d'Alene River, Hayden Lake, Spokane River, and the CDA Lateral Chain Lakes 
              are yours to explore when you book a trip with us. Whether you're a seasoned angler 
              or just getting started, our team is here to put you on fish.
            </p>
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-amber/30" />
              <span className="font-display italic text-amber text-lg">Your Adventure Awaits</span>
              <div className="h-px flex-1 bg-amber/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
