import { menu } from '@/data/menu'
import { formatPrice } from '@/lib/currency'
import { createWhatsAppOrderLink } from '@/lib/wa'
import { site } from '@/data/site'
import Image from 'next/image'

export default function FeaturedItems() {
  // Get first 3 items from different categories as featured
  const featuredItems = menu
    .flatMap(category => category.items)
    .filter(item => item.tags?.includes('popular'))
    .slice(0, 3)

  if (featuredItems.length === 0) {
    // Fallback to first few items if no popular tags
    featuredItems.push(...menu.flatMap(category => category.items).slice(0, 3))
  }

  return (
    <section className="section-padding bg-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-secondary-900 mb-4">
          Featured Favorites
        </h2>
        <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
          Our most loved items that keep customers coming back
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-secondary-100"
          >
            {/* Image */}
            <div className="relative h-64 bg-gradient-to-br from-primary-100 to-secondary-100">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <svg className="w-20 h-20 text-primary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18z" />
                  </svg>
                </div>
              )}
              
              {/* Veg/Non-veg indicator */}
              <div className="absolute top-4 right-4">
                <div className={`w-6 h-6 rounded-full border-2 border-white flex items-center justify-center ${
                  item.veg ? 'bg-green-500' : 'bg-red-500'
                }`}>
                  {item.veg ? (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  ) : (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-semibold text-secondary-900">
                  {item.name}
                </h3>
                <span className="text-2xl font-bold text-primary-600">
                  {formatPrice(item.priceInr)}
                </span>
              </div>

              {item.description && (
                <p className="text-secondary-600 mb-4 line-clamp-2">
                  {item.description}
                </p>
              )}

              {/* Tags */}
              {item.tags && item.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-secondary-100 text-secondary-700 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Order Button */}
              <a
                href={createWhatsAppOrderLink(site.phone, site.name, item.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-primary text-center"
              >
                Order Now
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <a
          href="#menu"
          className="btn-secondary text-lg px-8 py-4"
        >
          View Full Menu
        </a>
      </div>
    </section>
  )
}
