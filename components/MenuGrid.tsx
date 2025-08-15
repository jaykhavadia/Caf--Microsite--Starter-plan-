import { menu } from '@/data/menu'
import { formatPrice } from '@/lib/currency'
import { createWhatsAppOrderLink } from '@/lib/wa'
import { site } from '@/data/site'
import Image from 'next/image'

export default function MenuGrid() {
  return (
    <section id="menu" className="section-padding bg-secondary-50">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-secondary-900 mb-4">
          Our Menu
        </h2>
        <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
          Fresh ingredients, authentic flavors, and something for everyone
        </p>
      </div>

      <div className="space-y-16">
        {menu.map((category) => (
          <div key={category.name} className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-3xl font-serif font-bold text-secondary-900 mb-8 text-center">
              {category.name}
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-secondary-200 overflow-hidden hover:shadow-md transition-shadow duration-200"
                >
                  {/* Image */}
                  <div className="relative h-48 bg-gradient-to-br from-primary-50 to-secondary-50">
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
                        <svg className="w-16 h-16 text-primary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18z" />
                        </svg>
                      </div>
                    )}
                    
                    {/* Veg/Non-veg indicator */}
                    <div className="absolute top-3 right-3">
                      <div className={`w-5 h-5 rounded-full border-2 border-white flex items-center justify-center ${
                        item.veg ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        {item.veg ? (
                          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        ) : (
                          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-lg font-semibold text-secondary-900">
                        {item.name}
                      </h4>
                      <span className="text-xl font-bold text-primary-600">
                        {formatPrice(item.priceInr)}
                      </span>
                    </div>

                    {item.description && (
                      <p className="text-secondary-600 text-sm mb-3 line-clamp-2">
                        {item.description}
                      </p>
                    )}

                    {/* Tags */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-secondary-100 text-secondary-600 text-xs rounded-full"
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
                      className="w-full btn-primary text-sm py-2"
                    >
                      Order Now
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-16">
        <a
          href={createWhatsAppOrderLink(site.phone, site.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary text-lg px-8 py-4"
        >
          Order Everything on WhatsApp
        </a>
      </div>
    </section>
  )
}
