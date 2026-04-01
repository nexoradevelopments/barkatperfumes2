// @ts-nocheck
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { categoryMap } from '../data/products';

export default function CategoryPage() {
  const { slug } = useParams();
  const category = categoryMap[slug];

  if (!category) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl block mb-4">🔍</span>
          <h2 className="font-serif text-2xl font-bold text-ink mb-2">Category Not Found</h2>
          <p className="text-ink-light mb-6">The category you're looking for doesn't exist.</p>
          <Link to="/" className="px-6 py-3 bg-ink text-white rounded-xl hover:bg-ink/80 transition-colors font-medium">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-beige via-cream to-beige relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <nav className="flex items-center gap-2 text-sm text-ink-lighter mb-6">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">{category.title}</span>
          </nav>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-4">{category.title}</h1>
          <p className="text-lg text-ink-light max-w-2xl">{category.subtitle}</p>
          <div className="mt-6 flex items-center gap-3">
            <span className="text-sm text-ink-lighter">{category.products.length} products</span>
            <span className="w-1 h-1 bg-gold rounded-full" />
            <span className="text-sm text-gold-dark font-medium">Free consultation available</span>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {category.products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Related CTA */}
      <section className="py-16 bg-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h3 className="font-serif text-2xl font-bold text-ink mb-3">Can't find what you're looking for?</h3>
          <p className="text-ink-light mb-6">We have many more fragrances in store. Chat with us on WhatsApp for personalized recommendations.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919511254492?text=Assalamualaikum%2C%20I%20am%20looking%20for%20a%20specific%20fragrance.%20Can%20you%20help%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-500 text-white font-medium rounded-xl hover:bg-green-600 transition-all inline-flex items-center justify-center gap-2"
            >
              💬 Ask on WhatsApp
            </a>
            <Link to="/personalized" className="px-8 py-3 bg-ink text-white font-medium rounded-xl hover:bg-ink/80 transition-all">
              Create Custom Fragrance
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
