import { site } from '@/data/site'

export default function Hours() {
  const days = [
    { key: 'monday', label: 'Monday' },
    { key: 'tuesday', label: 'Tuesday' },
    { key: 'wednesday', label: 'Wednesday' },
    { key: 'thursday', label: 'Thursday' },
    { key: 'friday', label: 'Friday' },
    { key: 'saturday', label: 'Saturday' },
    { key: 'sunday', label: 'Sunday' },
  ]

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border border-secondary-200">
      <h3 className="text-3xl font-serif font-bold text-secondary-900 mb-8 text-center">
        Opening Hours
      </h3>
      
      <div className="space-y-4">
        {days.map((day) => (
          <div
            key={day.key}
            className="flex items-center justify-between py-3 border-b border-secondary-100 last:border-b-0"
          >
            <span className="font-medium text-secondary-800">
              {day.label}
            </span>
            <span className="text-secondary-600 font-mono">
              {site.hours[day.key as keyof typeof site.hours]}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-primary-50 rounded-xl border border-primary-200">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <h4 className="font-semibold text-secondary-900">Currently Open</h4>
        </div>
        <p className="text-secondary-600 text-sm">
          We're here to serve you fresh coffee and delicious food during our operating hours.
        </p>
      </div>

      <div className="mt-6 text-center">
        <p className="text-secondary-600 mb-3">
          Need to know our current status?
        </p>
        <a
          href={site.social.googleMaps}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Check on Google Maps
        </a>
      </div>
    </div>
  )
}
