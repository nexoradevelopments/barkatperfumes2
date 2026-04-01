// @ts-nocheck
import { Link } from 'react-router-dom';

export default function AboutUs() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-beige via-cream to-beige relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <nav className="flex items-center gap-2 text-sm text-ink-lighter mb-6">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">About Us</span>
          </nav>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-4">Our Story</h1>
          <p className="text-lg text-ink-light max-w-2xl">The passion behind every fragrance we craft and curate.</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Mission */}
          <div className="mb-16 opacity-0 animate-fade-in-up" style={{ animationFillMode: 'forwards' }}>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">🌙</span>
              <h2 className="font-serif text-2xl font-bold text-ink">Welcome to Barkat Perfume's</h2>
            </div>
            <div className="prose prose-lg text-ink-light leading-relaxed space-y-4">
              <p>
                At Barkat Perfume's, we believe that a fragrance is more than just a scent — it is an expression of 
                identity, a bridge between tradition and modernity, and a form of art that speaks to the soul.
              </p>
              <p>
                Based in the heart of Aurangabad, we have been serving fragrance enthusiasts with the finest 
                collection of Middle Eastern attars, Western-inspired perfumes, bakhoor, and personalized fragrances. 
                Our curated selection reflects our commitment to quality, authenticity, and the timeless art of perfumery.
              </p>
              <p>
                Every product in our collection is carefully selected and tested to ensure it meets our exacting 
                standards of quality and longevity. We source our ingredients from trusted suppliers across the 
                Middle East, France, and India.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {[
              { icon: '🌿', title: 'Authenticity', text: 'We source only genuine, high-quality ingredients. Every attar and perfume is tested for purity before it reaches you.' },
              { icon: '💎', title: 'Quality', text: 'We never compromise on quality. Our fragrances are crafted to last 8-12 hours, providing exceptional value.' },
              { icon: '🤝', title: 'Trust', text: 'Building lasting relationships with our customers through honest service, fair pricing, and genuine care.' },
              { icon: '🎨', title: 'Personalization', text: 'We offer bespoke fragrance creation, helping you find or create your perfect signature scent.' },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-cream rounded-2xl p-8 border border-gold/10 hover:border-gold/20 hover:shadow-lg transition-all duration-500 opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s`, animationFillMode: 'forwards' }}
              >
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="font-serif text-xl font-semibold text-ink mb-2">{item.title}</h3>
                <p className="text-ink-light text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Our Promise */}
          <div className="bg-ink text-white rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-1/4 w-48 h-48 bg-gold rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-gold rounded-full blur-3xl" />
            </div>
            <div className="relative z-10">
              <span className="text-5xl mb-4 block">✨</span>
              <h3 className="font-serif text-2xl font-bold mb-4">Our Promise to You</h3>
              <p className="text-white/70 max-w-xl mx-auto leading-relaxed mb-8">
                Every fragrance we sell comes with our personal guarantee of quality and authenticity. 
                If you're not satisfied, we'll make it right — that's the Barkat promise.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="px-8 py-3 bg-gold text-ink font-medium rounded-xl hover:bg-gold-light transition-all">
                  Get in Touch
                </Link>
                <a
                  href="https://www.instagram.com/barkat_perfumes/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 border border-white/30 text-white font-medium rounded-xl hover:bg-white/10 transition-all inline-flex items-center justify-center gap-2"
                >
                  📸 Follow on Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
