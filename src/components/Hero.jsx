import { ArrowRight, CalendarDays } from 'lucide-react'

function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1800&q=85"
          alt="Premium makeup products arranged for a beauty service"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-softCream via-softCream/88 to-softCream/28" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-softCream to-transparent" />
      </div>

      <div className="section-shell grid items-center gap-12 py-16 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="max-w-3xl animate-fade-up">
          <p className="eyebrow">Luxury bridal and beauty studio</p>
          <h1 className="mt-5 font-display text-5xl font-extrabold leading-[1.04] text-burgundy sm:text-6xl lg:text-7xl">
            Enhance Your Natural Beauty
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-charcoal/75">
            Premium beauty services tailored for your special moments, from everyday glow-ups to unforgettable bridal looks.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#services" className="primary-button gap-2">
              View Services <ArrowRight size={18} />
            </a>
            <a href="#contact" className="secondary-button gap-2">
              <CalendarDays size={18} /> Book Appointment
            </a>
          </div>
        </div>

        <div className="hidden animate-soft-scale justify-end lg:flex">
          <div className="w-full max-w-md rounded-[2rem] border border-white/70 bg-white/72 p-5 shadow-premium backdrop-blur">
            <img
              src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85"
              alt="Elegant salon styling session"
              className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
            />
            <div className="-mt-20 ml-6 mr-6 rounded-3xl border border-white/70 bg-softCream/90 p-5 shadow-glow backdrop-blur">
              <p className="font-display text-2xl font-bold text-burgundy">Bridal-ready glow</p>
              <p className="mt-2 text-sm leading-6 text-charcoal/65">Makeup, hair, draping, facials, and ceremony-ready packages.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
