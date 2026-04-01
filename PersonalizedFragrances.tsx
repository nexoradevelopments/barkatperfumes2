// @ts-nocheck
import { Link } from 'react-router-dom';

const steps = [
  { num: '01', icon: '💬', title: 'Share Your Preferences', desc: 'Tell us about the scents you love — floral, woody, fresh, oriental? We listen to your taste.' },
  { num: '02', icon: '🧪', title: 'Expert Consultation', desc: 'Our fragrance experts suggest combinations and let you try different blends until you find the one.' },
  { num: '03', icon: '🎨', title: 'Custom Blending', desc: 'We create your unique blend right in our store, mixing premium oils to craft your signature scent.' },
  { num: '04', icon: '✨', title: 'Your Signature Scent', desc: 'Take home a fragrance that is uniquely yours — no one else will smell like you!' },
];

const noteCategories = [
  { title: 'Floral Notes', notes: ['Rose', 'Jasmine', 'Lavender', 'Lily', 'Tuberose'], emoji: '🌹' },
  { title: 'Woody Notes', notes: ['Oud', 'Sandalwood', 'Cedar', 'Vetiver', 'Pine'], emoji: '🪵' },
  { title: 'Fresh Notes', notes: ['Citrus', 'Bergamot', 'Aquatic', 'Green Tea', 'Mint'], emoji: '🍋' },
  { title: 'Oriental Notes', notes: ['Amber', 'Musk', 'Vanilla', 'Incense', 'Saffron'], emoji: '🌙' },
];

export default function PersonalizedFragrances() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-beige via-cream to-beige relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-64 h-64 bg-gold/8 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <nav className="flex items-center gap-2 text-sm text-ink-lighter mb-6">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Personalized Fragrances</span>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">🎨</span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">Create Your Signature Scent</h1>
          </div>
          <p className="text-lg text-ink-light max-w-2xl">
            Experience the art of bespoke perfumery. Our experts will help you create a fragrance 
            that is uniquely and unmistakably yours.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {steps.map((step, i) => (
              <div
                key={i}
                className="flex gap-5 p-6 bg-cream rounded-2xl border border-gold/10 hover:border-gold/20 hover:shadow-lg transition-all duration-500 opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s`, animationFillMode: 'forwards' }}
              >
                <div className="shrink-0">
                  <div className="w-14 h-14 bg-gold/15 rounded-2xl flex items-center justify-center">
                    <span className="text-2xl">{step.icon}</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gold font-bold uppercase tracking-wider mb-1">Step {step.num}</p>
                  <h3 className="font-serif text-lg font-semibold text-ink mb-2">{step.title}</h3>
                  <p className="text-sm text-ink-light leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Notes */}
      <section className="py-16 bg-beige">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink mb-3">Choose Your Notes</h2>
            <p className="text-ink-light">Mix and match from our premium collection of fragrance notes.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {noteCategories.map((cat, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-gold/10 hover:shadow-lg transition-all duration-300 opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s`, animationFillMode: 'forwards' }}
              >
                <span className="text-3xl block mb-3">{cat.emoji}</span>
                <h3 className="font-serif text-lg font-semibold text-ink mb-3">{cat.title}</h3>
                <ul className="space-y-1.5">
                  {cat.notes.map(note => (
                    <li key={note} className="text-sm text-ink-light flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-ink rounded-3xl p-10 sm:p-14 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-1/4 w-48 h-48 bg-gold rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-gold rounded-full blur-3xl" />
            </div>
            <div className="relative z-10">
              <span className="text-5xl block mb-4">✨</span>
              <h3 className="font-serif text-2xl font-bold mb-3">Ready to Create Your Fragrance?</h3>
              <p className="text-white/70 mb-2">Starting from</p>
              <p className="font-serif text-4xl font-bold text-gold mb-6">₹799</p>
              <p className="text-white/60 text-sm mb-8">Visit our store or book a consultation via WhatsApp</p>
              <a
                href="https://wa.me/919511254492?text=Assalamualaikum%2C%20I%20am%20interested%20in%20creating%20a%20personalized%20fragrance.%20Can%20I%20book%20a%20consultation%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-green-500 text-white font-medium rounded-2xl hover:bg-green-600 transition-all inline-flex items-center gap-2"
              >
                💬 Book Consultation on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
