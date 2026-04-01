// @ts-nocheck
import { Link } from 'react-router-dom';

export default function ContactUs() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-beige via-cream to-beige relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <nav className="flex items-center gap-2 text-sm text-ink-lighter mb-6">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Contact Us</span>
          </nav>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-4">Get in Touch</h1>
          <p className="text-lg text-ink-light max-w-2xl">We would love to hear from you. Reach out via any channel below.</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Methods */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-ink mb-8">Reach Us Directly</h2>
              <div className="space-y-6">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/919511254492?text=Assalamualaikum%2C%20I%20have%20a%20query%20regarding%20Barkat%20Perfumes."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 p-6 bg-green-50 rounded-2xl border border-green-100 hover:shadow-lg hover:border-green-200 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-ink">WhatsApp</p>
                    <p className="text-sm text-green-700">Chat with us anytime</p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+919511254492"
                  className="flex items-center gap-5 p-6 bg-blue-50 rounded-2xl border border-blue-100 hover:shadow-lg hover:border-blue-200 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-ink">Call Us</p>
                    <p className="text-sm text-blue-700">+91 95112 54492</p>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/barkat_perfumes/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 p-6 bg-pink-50 rounded-2xl border border-pink-100 hover:shadow-lg hover:border-pink-200 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-ink">Instagram</p>
                    <p className="text-sm text-pink-700">@barkat_perfumes</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Location & Hours */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-ink mb-8">Visit Our Store</h2>
              
              {/* Address Card */}
              <div className="bg-cream rounded-2xl p-8 border border-gold/10 mb-6">
                <div className="flex items-start gap-4 mb-6">
                  <span className="text-2xl mt-1">📍</span>
                  <div>
                    <h3 className="font-semibold text-ink mb-1">Store Location</h3>
                    <p className="text-ink-light leading-relaxed">
                      City Chowk Rd, near MARKAS,<br />
                      Lota Karanja, Naralibag,<br />
                      Aurangabad, Maharashtra 431001
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-2xl mt-1">🕐</span>
                  <div>
                    <h3 className="font-semibold text-ink mb-1">Store Hours</h3>
                    <div className="text-ink-light text-sm space-y-1">
                      <p>Monday – Saturday: 10:00 AM – 9:00 PM</p>
                      <p>Sunday: 11:00 AM – 8:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-beige rounded-2xl p-8 border border-gold/10 text-center">
                <span className="text-5xl mb-4 block">🗺️</span>
                <h3 className="font-serif text-lg font-semibold text-ink mb-2">Find Us on Map</h3>
                <p className="text-sm text-ink-light mb-4">Located in the heart of Aurangabad, easily accessible from City Chowk.</p>
                <a
                  href="https://maps.google.com/?q=City+Chowk+Rd+near+MARKAS+Lota+Karanja+Naralibag+Aurangabad+Maharashtra+431001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-white rounded-xl hover:bg-ink/80 transition-all text-sm font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
