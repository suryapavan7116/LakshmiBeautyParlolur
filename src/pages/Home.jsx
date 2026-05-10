import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import Categories from '../components/Categories.jsx'
import Services from '../components/Services.jsx'
import Packages from '../components/Packages.jsx'
import Gallery from '../components/Gallery.jsx'
import Contact from '../components/Contact.jsx'
import Footer from '../components/Footer.jsx'

function Home() {
  return (
    <div className="min-h-screen bg-softCream text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <Services />
        <Packages />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default Home
