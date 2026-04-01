// @ts-nocheck
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { bestsellers } from '../data/products';

export default function BestSellers() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-beige via-cream to-beige relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-20 w-64 h-64 bg-gold/8 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-20 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <nav className="flex items-center gap-2 text-sm text-ink-lighter mb-6">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Best Sellers</span>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">🏆</span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">Bestselling Attars & Perfumes</h1>
          </div>
          <p className="text-lg text-ink-light max-w-2xl">
            Our most loved fragrances — trusted by hundreds of customers for their exceptional quality, 
            longevity, and value. These are the ones people keep coming back for.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="px-3 py-1.5 bg-gold/15 text-gold-dark text-xs font-semibold rounded-full">Top Seller</span>
            <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full">Long Lasting</span>
            <span className="px-3 py-1.5 bg-rose-50 text-rose-700 text-xs font-semibold rounded-full">Customer Favorite</span>
            <span className="px-3 py-1.5 bg-purple-50 text-purple-700 text-xs font-semibold rounded-full">Premium</span>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {bestsellers.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h3 className="font-serif text-2xl font-bold text-ink mb-3">Want to Try Before You Buy?</h3>
          <p className="text-ink-light mb-6">We offer decant samples so you can experience the fragrance before committing to a full bottle.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/category/decants" className="px-8 py-3 bg-ink text-white font-medium rounded-xl hover:bg-ink/80 transition-all">
              Browse Decants
            </Link>
            <a
              href="https://wa.me/919511254492?text=Assalamualaikum%2C%20I%20want%20to%20order%20from%20your%20bestsellers.%20Please%20share%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-500 text-white font-medium rounded-xl hover:bg-green-600 transition-all inline-flex items-center justify-center gap-2"
            >
              💬 Order on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
