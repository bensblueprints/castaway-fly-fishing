import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Video', href: '#video' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <img src="/images/logo.jpg" alt="Castaway Fly Fishing" className="h-10 w-auto" />
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-ui text-xs uppercase tracking-widest text-cream/80 hover:text-amber transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:2087653133"
            className="flex items-center gap-2 bg-castaway-red text-cream font-ui text-xs uppercase tracking-widest px-5 py-2.5 hover:bg-red-700 transition-colors duration-300"
          >
            <Phone size={14} />
            Book Now
          </a>
        </div>

        <button
          className="md:hidden text-cream"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <div
        className={`md:hidden absolute top-full left-0 right-0 glass transition-all duration-500 overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-ui text-sm uppercase tracking-widest text-cream/90 hover:text-amber transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:2087653133"
            className="flex items-center justify-center gap-2 bg-castaway-red text-cream font-ui text-sm uppercase tracking-widest px-5 py-3 mt-2"
          >
            <Phone size={14} />
            Book Now
          </a>
        </div>
      </div>
    </nav>
  )
}
