import { Menu, Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled ? 'bg-softCream/90 shadow-lg shadow-burgundy/5 backdrop-blur-xl' : 'bg-softCream/70 backdrop-blur-md'
      }`}
    >
      <nav className="section-shell flex h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-3" aria-label="Lakshmi Beauty Parlour home">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blush text-burgundy shadow-sm">
            <Sparkles size={21} />
          </span>
          <span>
            <span className="block font-display text-xl font-bold leading-5 text-burgundy">Lakshmi</span>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-charcoal/55">Beauty Parlour</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-charcoal/75 transition hover:text-burgundy">
              {link.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="primary-button hidden lg:inline-flex">
          Book Appointment
        </a>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-burgundy/10 bg-white text-burgundy shadow-sm lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-burgundy/10 bg-softCream/95 px-4 pb-5 shadow-premium backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 pt-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-2xl px-4 py-3 text-sm font-bold text-charcoal/75 transition hover:bg-blush/45 hover:text-burgundy"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="primary-button mt-2" onClick={() => setOpen(false)}>
              Book Appointment
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
