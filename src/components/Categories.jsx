import { appointmentCategories } from '../data/services.js'
import SectionHeading from './ui/SectionHeading.jsx'

function Categories() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Appointments"
          title="Beauty plans for every celebration"
          copy="Choose a service mood, then let the Lakshmi Beauty Parlour team shape the look around your outfit, occasion, and comfort."
          align="center"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {appointmentCategories.map((category, index) => (
            <article
              key={category.title}
              className="group relative min-h-64 animate-fade-up overflow-hidden rounded-3xl bg-white shadow-lg shadow-burgundy/5 transition duration-300 hover:-translate-y-1 hover:shadow-premium"
              style={{ animationDelay: `${index * 55}ms` }}
            >
              <img
                src={category.image}
                alt={`${category.title} beauty appointment`}
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy/82 via-burgundy/18 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-2xl font-bold text-white">{category.title}</h3>
                <p className="mt-2 text-sm font-medium text-white/82">Custom styling and beauty prep</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
