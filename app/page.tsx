import Header from '@/components/Header'
import Hero from '@/components/Hero'
import FeaturedItems from '@/components/FeaturedItems'
import MenuGrid from '@/components/MenuGrid'
import Gallery from '@/components/Gallery'
import Reviews from '@/components/Reviews'
import Hours from '@/components/Hours'
import MapEmbed from '@/components/MapEmbed'
import WhatsAppCTA from '@/components/WhatsAppCTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <FeaturedItems />
        <MenuGrid />
        <Gallery />
        <Reviews />
        <section className="section-padding bg-secondary-50">
          <div className="container-max">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <Hours />
              <MapEmbed />
            </div>
          </div>
        </section>
        <WhatsAppCTA />
      </main>
      <Footer />
    </>
  )
}
