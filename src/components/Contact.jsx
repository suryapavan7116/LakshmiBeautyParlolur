import { CalendarDays, MapPin, Phone } from 'lucide-react'
import SectionHeading from './ui/SectionHeading.jsx'

function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Book your appointment"
              copy="Share your event date, preferred service, and phone number. The team will help you choose the right service or bridal package."
            />

            <div className="mt-8 grid gap-4">
              <InfoCard icon={<Phone size={20} />} title="Phone" text="+91 98765 43210" />
              <InfoCard icon={<MapPin size={20} />} title="Address" text="Lakshmi Beauty Parlour, Main Road, Your City, India" />
              <InfoCard icon={<CalendarDays size={20} />} title="Hours" text="Monday to Sunday, 9:00 AM - 8:00 PM" />
            </div>

            <div className="mt-6 overflow-hidden rounded-[2rem] border border-burgundy/10 bg-white shadow-lg shadow-burgundy/5">
              <div className="flex aspect-[16/10] items-center justify-center bg-[linear-gradient(135deg,#F3C6C2,#FAFAFA,#D4A373)] p-8 text-center">
                <div>
                  <MapPin className="mx-auto text-burgundy" size={34} />
                  <p className="mt-3 font-display text-2xl font-bold text-burgundy">Google Maps Embed</p>
                  <p className="mt-2 text-sm font-medium text-charcoal/65">Replace this area with your exact salon location.</p>
                </div>
              </div>
            </div>
          </div>

          <form className="rounded-[2rem] border border-burgundy/10 bg-white p-6 shadow-premium sm:p-8">
            <div className="grid gap-5">
              <label className="grid gap-2">
                <span className="text-sm font-bold text-burgundy">Name</span>
                <input
                  type="text"
                  placeholder="Your name"
                  className="rounded-2xl border border-burgundy/10 bg-softCream px-4 py-4 text-charcoal outline-none transition placeholder:text-charcoal/35 focus:border-roseGold focus:ring-4 focus:ring-blush/40"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-bold text-burgundy">Phone</span>
                <input
                  type="tel"
                  placeholder="+91"
                  className="rounded-2xl border border-burgundy/10 bg-softCream px-4 py-4 text-charcoal outline-none transition placeholder:text-charcoal/35 focus:border-roseGold focus:ring-4 focus:ring-blush/40"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-bold text-burgundy">Message</span>
                <textarea
                  rows="6"
                  placeholder="Tell us about the service or event"
                  className="resize-none rounded-2xl border border-burgundy/10 bg-softCream px-4 py-4 text-charcoal outline-none transition placeholder:text-charcoal/35 focus:border-roseGold focus:ring-4 focus:ring-blush/40"
                />
              </label>
              <button type="submit" className="primary-button">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

function InfoCard({ icon, title, text }) {
  return (
    <div className="flex gap-4 rounded-3xl border border-burgundy/10 bg-white p-5 shadow-sm">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blush text-burgundy">{icon}</span>
      <span>
        <span className="block font-bold text-burgundy">{title}</span>
        <span className="mt-1 block text-sm leading-6 text-charcoal/65">{text}</span>
      </span>
    </div>
  )
}

export default Contact
