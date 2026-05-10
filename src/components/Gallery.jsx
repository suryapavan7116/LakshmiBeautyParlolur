import { galleryImages } from '../data/services.js'
import SectionHeading from './ui/SectionHeading.jsx'

function Gallery() {
  return (
    <section id="gallery" className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Gallery"
          title="A softer kind of glamour"
          copy="A visual moodboard for bridal details, polished hair, refined makeup, and calm salon care."
          align="center"
        />

        <div className="mt-12 grid auto-rows-[240px] gap-5 md:grid-cols-3">
          {galleryImages.map((image, index) => (
            <div
              key={image}
              className={`group overflow-hidden rounded-3xl bg-blush shadow-lg shadow-burgundy/5 ${
                index === 0 || index === 5 ? 'md:row-span-2' : ''
              }`}
            >
              <img
                src={image}
                alt={`Lakshmi Beauty Parlour gallery ${index + 1}`}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
