import { Facebook, Instagram, Mail, Sparkles } from 'lucide-react'

const quickLinks = ['Home', 'About', 'Services', 'Gallery', 'Contact']

function Footer() {
  return (
    <footer className="bg-burgundy text-white">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.2fr_0.7fr_0.9fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blush text-burgundy">
              <Sparkles size={21} />
            </span>
            <div>
              <p className="font-display text-2xl font-bold">Lakshmi Beauty Parlour</p>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/55">Premium beauty studio</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/68">
            A warm, elegant beauty parlour for bridal makeup, hair styling, skin care, grooming, and event-ready transformations.
          </p>
        </div>

        <div>
          <p className="font-display text-xl font-bold">Quick Links</p>
          <div className="mt-5 grid gap-3">
            {quickLinks.map((link) => (
              <a key={link} href={`#${link === 'Home' ? 'home' : link.toLowerCase()}`} className="text-sm text-white/68 transition hover:text-blush">
                {link}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-display text-xl font-bold">Contact</p>
          <div className="mt-5 grid gap-3 text-sm leading-6 text-white/68">
            <p>+91 98765 43210</p>
            <p>Lakshmi Beauty Parlour, Main Road, Your City, India</p>
            <div className="flex gap-3 pt-2">
              <a href="#contact" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-blush hover:text-burgundy" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#contact" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-blush hover:text-burgundy" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="mailto:hello@example.com" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-blush hover:text-burgundy" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs font-medium text-white/50">
        © 2026 Lakshmi Beauty Parlour. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
