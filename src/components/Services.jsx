import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { services } from '../data/services.js'
import SectionHeading from './ui/SectionHeading.jsx'

function Services() {
  const [active, setActive] = useState(0)

  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Services"
            title="Transparent pricing, polished care"
            copy="A curated menu for grooming, glow, hair, skin, nails, makeup, and event-ready beauty."
          />

          <div className="rounded-[2rem] border border-burgundy/10 bg-softCream p-3 shadow-premium">
            <div className="hidden grid-cols-2 gap-2 md:grid xl:grid-cols-5">
              {services.map((group, index) => (
                <button
                  key={group.category}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`rounded-2xl px-4 py-4 text-left text-sm font-bold leading-5 transition ${
                    active === index ? 'bg-burgundy text-white shadow-glow' : 'bg-white text-charcoal/70 hover:bg-blush/40 hover:text-burgundy'
                  }`}
                >
                  {group.category}
                </button>
              ))}
            </div>

            <div className="space-y-3 md:hidden">
              {services.map((group, index) => {
                const isOpen = active === index
                return (
                  <div key={group.category} className="overflow-hidden rounded-2xl bg-white">
                    <button
                      type="button"
                      onClick={() => setActive(isOpen ? -1 : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-burgundy"
                    >
                      {group.category}
                      <ChevronDown className={`shrink-0 transition ${isOpen ? 'rotate-180' : ''}`} size={20} />
                    </button>
                    {isOpen ? <ServicePanel group={group} /> : null}
                  </div>
                )
              })}
            </div>

            <div className="mt-3 hidden rounded-[1.5rem] bg-white p-5 md:block">
              <ServicePanel group={services[active]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServicePanel({ group }) {
  return (
    <div className="px-5 pb-5 md:px-0 md:pb-0">
      <div className="mb-6">
        <h3 className="font-display text-3xl font-bold text-burgundy">{group.category}</h3>
        <p className="mt-2 text-sm leading-6 text-charcoal/65">{group.description}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {group.services.map((service) => (
          <div
            key={service.name}
            className="flex items-center justify-between gap-4 rounded-2xl border border-burgundy/10 bg-softCream px-4 py-4 transition hover:border-roseGold/60 hover:shadow-sm"
          >
            <span className="font-semibold text-charcoal">{service.name}</span>
            <span className="shrink-0 rounded-full bg-blush/70 px-3 py-1 text-sm font-bold text-burgundy">{service.price}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services
