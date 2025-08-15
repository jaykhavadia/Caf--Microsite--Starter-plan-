import { reviews } from '@/data/reviews'

export default function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-secondary-900 mb-4">
          What Our Customers Say
        </h2>
        <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
          Real feedback from coffee lovers who visit us regularly
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-secondary-50 rounded-2xl p-8 border border-secondary-200 hover:shadow-lg transition-shadow duration-300"
          >
            {/* Rating Stars */}
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-5 h-5 ${
                    i < review.rating ? 'text-yellow-400' : 'text-secondary-300'
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Review Text */}
            <blockquote className="text-secondary-700 mb-6 italic leading-relaxed">
              "{review.text}"
            </blockquote>

            {/* Customer Info */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-secondary-900">{review.name}</p>
                {review.date && (
                  <p className="text-sm text-secondary-500">
                    {new Date(review.date).toLocaleDateString('en-IN', {
                      month: 'short',
                      year: 'numeric'
                    })}
                  </p>
                )}
              </div>
              
              {/* Quote Icon */}
              <div className="text-primary-300">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-16">
        <div className="bg-primary-50 rounded-2xl p-8 border border-primary-200">
          <h3 className="text-2xl font-serif font-bold text-secondary-900 mb-4">
            Join Our Happy Customers
          </h3>
          <p className="text-secondary-600 mb-6 max-w-2xl mx-auto">
            Experience the same great service and quality that our customers love. 
            Order now and see why we're the talk of Bandra!
          </p>
          <a
            href="#cta"
            className="btn-primary text-lg px-8 py-4"
          >
            Order Your Coffee Now
          </a>
        </div>
      </div>
    </section>
  )
}
