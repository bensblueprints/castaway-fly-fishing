import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Phone, Clock, Mail } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-content', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        opacity: 0, y: 40, duration: 1, ease: 'power3.out'
      })
      gsap.from('.contact-card', {
        scrollTrigger: { trigger: '.contact-cards', start: 'top 80%' },
        opacity: 0, y: 40, duration: 0.8, stagger: 0.1, ease: 'power3.out'
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 md:py-32 bg-navy-800 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="contact-content text-center mb-16">
          <p className="font-ui text-xs uppercase tracking-widest text-amber mb-4">Get in Touch</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-cream mb-6">
            Book Your Trip Today
          </h2>
          <p className="font-body text-cream/60 text-lg max-w-2xl mx-auto">
            Ready to get on the water? Give us a call or stop by the shop. 
            We'll help you plan the perfect fishing adventure in North Idaho.
          </p>
        </div>

        <div className="contact-cards grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
          <div className="contact-card bg-navy-700/50 border border-cream/5 p-6 md:p-8 hover:border-amber/30 transition-colors duration-300 text-center">
            <MapPin size={24} className="text-castaway-red mx-auto mb-4" />
            <h3 className="font-display text-lg font-bold text-cream mb-2">Visit Us</h3>
            <p className="font-body text-sm text-cream/60 leading-relaxed">
              1114 North 4th Street<br />
              Coeur d'Alene, ID 83814
            </p>
          </div>
          <div className="contact-card bg-navy-700/50 border border-cream/5 p-6 md:p-8 hover:border-amber/30 transition-colors duration-300 text-center">
            <Phone size={24} className="text-castaway-red mx-auto mb-4" />
            <h3 className="font-display text-lg font-bold text-cream mb-2">Call Us</h3>
            <p className="font-body text-sm text-cream/60 leading-relaxed">
              <a href="tel:2087653133" className="hover:text-amber transition-colors">(208) 765-3133</a>
            </p>
          </div>
          <div className="contact-card bg-navy-700/50 border border-cream/5 p-6 md:p-8 hover:border-amber/30 transition-colors duration-300 text-center">
            <Clock size={24} className="text-castaway-red mx-auto mb-4" />
            <h3 className="font-display text-lg font-bold text-cream mb-2">Shop Hours</h3>
            <p className="font-body text-sm text-cream/60 leading-relaxed">
              Open Daily<br />
              9:00 AM – 6:00 PM
            </p>
          </div>
          <div className="contact-card bg-navy-700/50 border border-cream/5 p-6 md:p-8 hover:border-amber/30 transition-colors duration-300 text-center">
            <Mail size={24} className="text-castaway-red mx-auto mb-4" />
            <h3 className="font-display text-lg font-bold text-cream mb-2">Email</h3>
            <p className="font-body text-sm text-cream/60 leading-relaxed">
              <a href="mailto:info@castawayflyfishingshop.com" className="hover:text-amber transition-colors">
                info@castawayflyfishingshop.com
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:2087653133"
            className="bg-castaway-red text-cream font-ui text-sm uppercase tracking-widest px-10 py-4 hover:bg-red-700 transition-all duration-300 hover:scale-105"
          >
            Call to Book
          </a>
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); alert('Online booking coming soon! Call (208) 765-3133 to reserve your trip.'); }}
            className="border border-cream/30 text-cream font-ui text-sm uppercase tracking-widest px-10 py-4 hover:bg-cream/10 transition-all duration-300"
          >
            Book Online
          </a>
        </div>
      </div>
    </section>
  )
}
