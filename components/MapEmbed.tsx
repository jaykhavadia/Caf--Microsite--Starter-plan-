import { site } from '@/data/site'

export default function MapEmbed() {
  const address = `${site.address.line}, ${site.address.city} ${site.address.pin}`
  const encodedAddress = encodeURIComponent(address)
  
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border border-secondary-200">
      <h3 className="text-3xl font-serif font-bold text-secondary-900 mb-8 text-center">
        Find Us
      </h3>
      
      {/* Address */}
      <div className="mb-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>
        
        <div className="space-y-2">
          <p className="text-lg font-medium text-secondary-900">
            {site.address.line}
          </p>
          <p className="text-secondary-600">
            {site.address.city} {site.address.pin}
          </p>
        </div>
      </div>

      {/* Map Embed */}
      <div className="mb-6">
        {site.map.placeId ? (
          // Google Maps embed with place ID
          <iframe
            src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=place_id:${site.map.placeId}`}
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-xl"
            title={`Map showing ${site.name} location`}
          />
        ) : (
          // Fallback to Google Maps search
          <div className="bg-secondary-100 rounded-xl h-64 flex items-center justify-center">
            <div className="text-center p-6">
              <svg className="w-16 h-16 text-secondary-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <p className="text-secondary-600 font-medium">Interactive Map</p>
              <p className="text-sm text-secondary-500 mt-2">Click below to view on Google Maps</p>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <a
          href={`https://maps.google.com/?q=${encodedAddress}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full btn-secondary flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
          Get Directions
        </a>
        
        <a
          href={`tel:${site.phone}`}
          className="w-full btn-primary flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          Call Us
        </a>
      </div>

      {/* Additional Info */}
      <div className="mt-6 p-4 bg-secondary-50 rounded-xl">
        <h4 className="font-semibold text-secondary-900 mb-2">Parking & Accessibility</h4>
        <ul className="text-sm text-secondary-600 space-y-1">
          <li>• Street parking available</li>
          <li>• Wheelchair accessible entrance</li>
          <li>• Located near Bandra West station</li>
        </ul>
      </div>
    </div>
  )
}
