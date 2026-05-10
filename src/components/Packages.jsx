import { Check, Crown } from 'lucide-react'
import SectionHeading from './ui/SectionHeading.jsx'

const packages = [
  {
    name: 'Package 1',
    price: '₹15,000',
    badge: 'Most Popular',
    items: [
      'Eyebrows',
      'Facial',
      'Hands wax',
      'Bridal Mehandi',
      'Haldi makeup',
      'Bridal makeup (2 times)',
      'Hairstyle (2 times)',
      'Saree draping (2 times)',
      'Pula jada + venilu',
      'Reception makeup',
    ],
  },
  {
    name: 'Package 2',
    price: '₹13,500',
    items: [
      'Haldi makeup',
      'Bridal makeup (2 times)',
      'Hairstyle (2 times)',
      'Saree draping (2-3 times)',
      'Pula jada + venilu',
      'Reception makeup',
    ],
  },
]

function Packages() {
  return (
    <section className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Bridal Packages"
          title="Ceremony-ready beauty bundles"
          copy="Premium packages designed around the rituals, outfit changes, and photo moments that matter most."
          align="center"
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-2">
          {packages.map((item) => (
            <article
              key={item.name}
              className={`relative overflow-hidden rounded-[2rem] bg-white p-7 shadow-lg shadow-burgundy/5 transition duration-300 hover:-translate-y-1 hover:shadow-premium ${
                item.badge ? 'border-2 border-roseGold' : 'border border-burgundy/10'
              }`}
            >
              {item.badge ? (
                <div className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-roseGold px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white">
                  <Crown size={15} /> {item.badge}
                </div>
              ) : null}
              <div className="pr-20">
                <p className="font-display text-3xl font-bold text-burgundy">{item.name}</p>
                <p className="mt-3 font-display text-5xl font-extrabold text-charcoal">{item.price}</p>
              </div>
              <div className="mt-8 grid gap-3">
                {item.items.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 rounded-2xl bg-softCream px-4 py-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blush text-burgundy">
                      <Check size={16} />
                    </span>
                    <span className="font-medium text-charcoal/78">{feature}</span>
                  </div>
                ))}
              </div>
              <a href="#contact" className="primary-button mt-8 w-full">
                Book This Package
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Packages
