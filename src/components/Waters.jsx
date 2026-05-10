import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const waters = [
  {
    name: 'Coeur d\'Alene River',
    description: 'A legendary freestone river cutting through the Idaho Panhandle, teeming with westslope cutthroat and rainbow trout.',
    image: 'https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Hayden Lake',
    description: 'Crystal-clear waters surrounded by forested hills. Home to largemouth and smallmouth bass, kokanee, and the occasional monster northern pike.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Spokane River',
    description: 'Powerful currents and deep pools below the falls. A challenging fishery that rewards skilled anglers with hard-fighting rainbows.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'CDA Lateral Chain Lakes',
    description: 'A connected series of backwaters and sloughs off the main river. Perfect for kayaks and float tubes — secluded and loaded with fish.',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1000&auto=format&fit=crop',
  },
]

export default function Waters() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.waters-header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        opacity: 0, y: 40, duration: 1, ease: 'power3.out'
      })
      gsap.from('.water-card', {
        scrollTrigger: { trigger: '.waters-grid', start: 'top 75%' },
        opacity: 0, y: 50, duration: 0.8, stagger: 0.12, ease: 'power3.out'
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="waters" ref={sectionRef} className="relative py-24 md:py-32 bg-river-dark noise overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="waters-header text-center mb-16 md:mb-20">
          <p className="font-ui text-xs uppercase tracking-widest-xl text-amber mb-4">Our Backyard</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-cream mb-6">
            The Waters We Call Home
          </h2>
          <p className="font-body text-cream/60 text-lg max-w-2xl mx-auto">
            North Idaho is an angler's paradise. These are the rivers, lakes, and sloughs 
            where we've spent four decades learning every eddy, riffle, and holding lie.
          </p>
        </div>

        <div className="waters-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {waters.map((w, i) => (
            <div
              key={i}
              className="water-card group relative aspect-[3/4] overflow-hidden cursor-pointer"
            >
              <img
                src={w.image}
                alt={w.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-river-dark via-river-dark/30 to-transparent group-hover:from-river-dark/90 transition-colors duration-500" />
              
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                <div className="w-8 h-px bg-amber mb-4 group-hover:w-16 transition-all duration-500" />
                <h3 className="font-display text-xl md:text-2xl font-bold text-cream mb-2">
                  {w.name}
                </h3>
                <p className="font-body text-sm text-cream/70 leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {w.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
