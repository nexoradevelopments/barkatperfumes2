// @ts-nocheck
import { Link } from 'react-router-dom';
import { testimonials } from '../data/products';

export default function Testimonials() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-beige via-cream to-beige relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-20 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <nav className="flex items-center gap-2 text-sm text-ink-lighter mb-6">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Testimonials</span>
          </nav>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-4">Customer Stories</h1>
          <p className="text-lg text-ink-light max-w-2xl">
            Real feedback from real customers. See why people love Barkat Perfume's.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={t.id}
                className="bg-cream rounded-2xl p-8 border border-gold/10 hover:border-gold/20 hover:shadow-lg transition-all duration-500 opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s`, animationFillMode: 'forwards' }}
              >
                {/* Quote icon */}
                <div className="text-4xl text-gold/30 font-serif mb-4">"</div>
                <p className="text-ink-light leading-relaxed mb-6 text-lg italic">{t.text}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center">
                      <span className="text-gold-dark font-serif font-bold">{t.name[0]}</span>
                    </div>
                    <div>
                      <p className="font-medium text-ink">{t.name}</p>
                      <p className="text-xs text-ink-lighter">Verified Customer</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <span key={j} className="text-gold text-sm">★</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Leave Review CTA */}
          <div className="mt-16 text-center bg-beige rounded-3xl p-10 border border-gold/10">
            <span className="text-5xl mb-4 block">⭐</span>
            <h3 className="font-serif text-2xl font-bold text-ink mb-3">Love Our Fragrances?</h3>
            <p className="text-ink-light mb-6 max-w-md mx-auto">Share your experience with us! Your feedback helps us serve you better.</p>
            <a
              href="https://wa.me/919511254492?text=Assalamualaikum%2C%20I%20would%20like%20to%20share%20my%20review%20about%20Barkat%20Perfumes."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-500 text-white font-medium rounded-xl hover:bg-green-600 transition-all inline-flex items-center gap-2"
            >
              💬 Share Your Review
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
