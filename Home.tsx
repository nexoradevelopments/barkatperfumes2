// @ts-nocheck
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { bestsellers, testimonials } from '../data/products';

const categories = [
  { title: 'Middle Eastern Attars', path: '/category/middle-eastern-attars', emoji: '🌙', desc: 'Authentic Arabian attars' },
  { title: 'Middle Eastern Perfumes', path: '/category/middle-eastern-perfumes', emoji: '🕌', desc: 'Luxurious oriental EDPs' },
  { title: 'French & Western Attars', path: '/category/french-western-attars', emoji: '🗼', desc: 'Western-inspired attars' },
  { title: 'French & Western Perfumes', path: '/category/french-western-perfumes', emoji: '✨', desc: 'Designer-quality fragrances' },
  { title: 'Clone Fragrances', path: '/category/clone-fragrances', emoji: '💎', desc: 'Premium luxury clones' },
  { title: 'Decants', path: '/category/decants', emoji: '🧪', desc: 'Try before you commit' },
  { title: 'Bakhoor', path: '/category/bakhoor', emoji: '🔥', desc: 'Traditional Arabian incense' },
  { title: 'Personalized', path: '/personalized', emoji: '🎨', desc: 'Create your signature' },
];

export default function Home() {
  const featuredBestsellers = bestsellers.slice(0, 8);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-beige via-cream to-beige">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/8 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/3 rounded-full blur-3xl" />
          {/* Subtle pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6 animate-fade-in">
                <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
                <span className="text-xs font-medium text-gold-dark uppercase tracking-wider">Premium Fragrances Since 2020</span>
              </div>
              
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-ink leading-[1.1] mb-6 animate-fade-in-up">
                Discover the Art of
                <span className="block text-gradient-gold mt-2">Luxury Fragrance</span>
              </h1>
              
              <p className="text-lg text-ink-light max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed opacity-0 animate-fade-in-up stagger-2">
                Experience the finest Middle Eastern attars and Western perfumes, 
                handpicked for those who appreciate the extraordinary.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0 animate-fade-in-up stagger-3">
                <Link
                  to="/best-sellers"
                  className="px-8 py-4 bg-ink text-white font-medium rounded-2xl hover:bg-ink/80 transition-all duration-300 hover:shadow-lg active:scale-95 text-center"
                >
                  Explore Best Sellers
                </Link>
                <a
                  href="https://wa.me/919511254492?text=Assalamualaikum%2C%20I%20would%20like%20to%20know%20more%20about%20your%20fragrances%20at%20Barkat%20Perfumes."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-green-500 text-white font-medium rounded-2xl hover:bg-green-600 transition-all duration-300 hover:shadow-lg active:scale-95 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Order on WhatsApp
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 opacity-0 animate-fade-in-up stagger-4">
                <div className="text-center lg:text-left">
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-gold">500+</p>
                  <p className="text-xs text-ink-lighter mt-1">Happy Customers</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-gold">50+</p>
                  <p className="text-xs text-ink-lighter mt-1">Unique Fragrances</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-gold">100%</p>
                  <p className="text-xs text-ink-lighter mt-1">Authentic Quality</p>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="hidden lg:flex justify-center relative">
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-gold/20 via-gold/10 to-transparent rounded-full flex items-center justify-center animate-float">
                  <div className="w-60 h-60 bg-gradient-to-br from-gold/15 via-amber-100/50 to-transparent rounded-full flex items-center justify-center">
                    <span className="text-[120px] drop-shadow-2xl">🌙</span>
                  </div>
                </div>
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/80 rounded-2xl shadow-lg flex items-center justify-center animate-float" style={{ animationDelay: '0.5s' }}>
                  <span className="text-2xl">✨</span>
                </div>
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-white/80 rounded-2xl shadow-lg flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                  <span className="text-3xl">🌹</span>
                </div>
                <div className="absolute top-1/2 -right-8 w-14 h-14 bg-white/80 rounded-2xl shadow-lg flex items-center justify-center animate-float" style={{ animationDelay: '1.5s' }}>
                  <span className="text-xl">💎</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-ink-lighter">Scroll</span>
          <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">Our Collection</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-4">Explore Our Categories</h2>
            <p className="text-ink-light max-w-2xl mx-auto">From traditional Middle Eastern attars to Western-inspired perfumes, discover fragrances that define luxury.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {categories.map((cat, i) => (
              <Link
                key={cat.path}
                to={cat.path}
                className="group relative bg-cream rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-500 border border-gold/5 hover:border-gold/20 opacity-0 animate-fade-in-up overflow-hidden"
                style={{ animationDelay: `${i * 0.08}s`, animationFillMode: 'forwards' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gold/0 to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <span className="text-4xl mb-3 block group-hover:scale-110 transition-transform duration-500">{cat.emoji}</span>
                  <h3 className="font-serif text-sm sm:text-base font-semibold text-ink mb-1">{cat.title}</h3>
                  <p className="text-xs text-ink-lighter hidden sm:block">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers Section */}
      <section className="py-20 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">Most Popular</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-4">Bestselling Attars & Perfumes</h2>
            <p className="text-ink-light max-w-2xl mx-auto">Our most loved fragrances, chosen by hundreds of satisfied customers.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBestsellers.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/best-sellers"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-white font-medium rounded-2xl hover:bg-gold-dark transition-all duration-300 hover:shadow-lg active:scale-95"
            >
              View All Best Sellers
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">Why Barkat</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">Why Choose Us</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🌿', title: '100% Authentic', desc: 'Every fragrance is sourced from trusted suppliers, ensuring genuine quality and purity.' },
              { icon: '⏳', title: 'Long Lasting', desc: 'Our attars and perfumes are formulated for exceptional longevity — lasting 8-12 hours.' },
              { icon: '💰', title: 'Best Value', desc: 'Premium quality at fair prices. We believe luxury fragrances should be accessible to all.' },
            ].map((item, i) => (
              <div
                key={i}
                className="text-center p-8 rounded-2xl bg-cream border border-gold/5 hover:border-gold/20 hover:shadow-lg transition-all duration-500 opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${i * 0.15}s`, animationFillMode: 'forwards' }}
              >
                <span className="text-5xl mb-4 block">{item.icon}</span>
                <h3 className="font-serif text-xl font-semibold text-ink mb-3">{item.title}</h3>
                <p className="text-sm text-ink-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">Customer Love</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-4">What Our Customers Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gold/5 hover:shadow-lg hover:border-gold/15 transition-all duration-500 opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${i * 0.15}s`, animationFillMode: 'forwards' }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} className="text-gold text-lg">★</span>
                  ))}
                </div>
                <p className="text-ink-light leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center">
                    <span className="text-gold-dark font-serif font-bold text-sm">{t.name[0]}</span>
                  </div>
                  <span className="font-medium text-ink text-sm">{t.name}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/testimonials" className="text-gold-dark font-medium hover:text-gold transition-colors inline-flex items-center gap-1 text-sm">
              Read more reviews
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-ink text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-gold rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">Ready to Find Your Signature Scent?</h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Visit our store in Aurangabad or order directly via WhatsApp. We are here to help you discover the perfect fragrance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919511254492?text=Assalamualaikum%2C%20I%20would%20like%20to%20know%20more%20about%20your%20fragrances%20at%20Barkat%20Perfumes."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-green-500 text-white font-medium rounded-2xl hover:bg-green-600 transition-all duration-300 active:scale-95 inline-flex items-center justify-center gap-2"
            >
              💬 Chat on WhatsApp
            </a>
            <Link
              to="/contact"
              className="px-8 py-4 border border-white/30 text-white font-medium rounded-2xl hover:bg-white/10 transition-all duration-300 active:scale-95"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
