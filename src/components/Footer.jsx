export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-cream/5 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <img src="/images/logo.jpg" alt="Castaway Fly Fishing" className="h-12 w-auto mb-3 mx-auto md:mx-0" />
            <p className="font-ui text-xs uppercase tracking-widest text-cream/40">
              Fly Fishing Shop — Est. 1981
            </p>
          </div>

          <div className="flex items-center gap-8">
            <a href="#home" className="font-ui text-xs uppercase tracking-widest text-cream/50 hover:text-amber transition-colors">Home</a>
            <a href="#about" className="font-ui text-xs uppercase tracking-widest text-cream/50 hover:text-amber transition-colors">About</a>
            <a href="#services" className="font-ui text-xs uppercase tracking-widest text-cream/50 hover:text-amber transition-colors">Services</a>
            <a href="#video" className="font-ui text-xs uppercase tracking-widest text-cream/50 hover:text-amber transition-colors">Video</a>
            <a href="#contact" className="font-ui text-xs uppercase tracking-widest text-cream/50 hover:text-amber transition-colors">Contact</a>
          </div>

          <div className="text-center md:text-right">
            <p className="font-body text-sm text-cream/40">
              1114 North 4th Street<br />
              Coeur d'Alene, ID 83814<br />
              (208) 765-3133
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/5 text-center">
          <p className="font-body text-xs text-cream/30">
            &copy; {new Date().getFullYear()} Castaway Fly Fishing Shop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
