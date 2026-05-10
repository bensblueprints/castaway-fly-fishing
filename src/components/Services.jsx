import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Waves, Fish, PenTool, ShoppingBag, ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: Waves,
    title: 'Scenic River Floats',
    description: 'Experience the beauty of North Idaho from the water. Our scenic float tours take you down the Coeur d\'Alene River for a relaxing, unforgettable journey through pristine wilderness.',
    cta: 'Book Scenic Float Tours',
    link: '#contact',
  },
  {
    icon: Fish,
    title: 'Fly Fishing Trips',
    description: 'Guided fly fishing on the Coeur d\'Alene River, Hayden Lake, Spokane River, and the CDA Lateral Chain Lakes. We know where the fish are holding and how to catch them.',
    cta: 'Book Fly Fishing Trips',
    link: '#contact',
  },
  {
    icon: PenTool,
    title: 'Custom Rods',
    description: 'Take a look at our custom rods! We build and sell high-quality fly rods tailored to your fishing style. Stop by the shop to see what we have in stock.',
    cta: 'Shop Custom Rods',
    link: '#contact',
  },
  {
    icon: ShoppingBag,
    title: 'The Fly Shop',
    description: 'Visit our shop at 1114 North 4th Street in Coeur d\'Alene. We carry everything you need for your next fishing adventure — flies, reels, lines, and expert advice.',
    cta: 'Visit the Shop',
    link: '#contact',
  },
]

export default function Services() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.services-header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        opacity: 0, y: 40, duration: 1, ease: 'power3.out'
      })
      gsap.from('.service-card', {
        scrollTrigger: { trigger: '.services-grid', start: 'top 75%' },
        opacity: 0, y: 60, duration: 0.8, stagger: 0.15, ease: 'power3.out'
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="relative py-24 md:py-32 bg-navy-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="services-header text-center mb-16 md:mb-20">
          <p className="font-ui text-xs uppercase tracking-widest text-amber mb-4">What We Offer</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-cream mb-6">
            Guided Services
          </h2>
          <p className="font-body text-cream/60 text-lg max-w-2xl mx-auto">
            From scenic floats to guided fly fishing trips, we offer a variety of ways 
            to experience the best fishing North Idaho has to offer.
          </p>
        </div>

        <div className="services-grid grid md:grid-cols-2 gap-6 md:gap-8">
          {services.map((s, i) => (
            <div
              key={i}
              className="service-card group relative bg-navy-700/50 border border-cream/5 p-8 md:p-10 hover:border-amber/30 transition-all duration-500"
            >
              <div className="w-14 h-14 bg-castaway-red flex items-center justify-center mb-6">
                <s.icon size={24} className="text-cream" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-cream mb-4">
                {s.title}
              </h3>
              <p className="font-body text-cream/60 leading-relaxed mb-6">
                {s.description}
              </p>
              <a
                href={s.link}
                className="inline-flex items-center gap-2 font-ui text-xs uppercase tracking-widest text-amber hover:text-amber-light transition-colors group/link"
              >
                {s.cta}
                <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
