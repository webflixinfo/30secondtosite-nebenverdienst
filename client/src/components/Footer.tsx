/**
 * Footer Section Component
 * Design: Professional, clean footer with Logo
 */

export default function Footer() {
  return (
    <footer className="bg-brand-ink py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left: Logo */}
          <div className="flex items-center">
            <a href="#">
              <img 
                src="/images/logo-transparent.png" 
                alt="30secondtoSite" 
                className="h-12 w-auto"
              />
            </a>
          </div>

          {/* Center: Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm">
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors"
            >
              Impressum
            </a>
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors"
            >
              Datenschutz
            </a>
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors"
            >
              AGB
            </a>
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors"
            >
              Kontakt
            </a>
          </nav>

          {/* Right: Copyright */}
          <div className="flex items-center">
            <span className="text-white/60 text-sm">
              © {new Date().getFullYear()} 30secondtoSite
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
