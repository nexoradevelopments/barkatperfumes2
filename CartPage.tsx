// @ts-nocheck
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, cartTotal, getWhatsAppUrl } = useCart();

  if (items.length === 0) {
    return (
      <div className="pt-20 min-h-[70vh] flex items-center justify-center">
        <div className="text-center px-4">
          <span className="text-7xl block mb-6">🛒</span>
          <h2 className="font-serif text-2xl font-bold text-ink mb-3">Your Cart is Empty</h2>
          <p className="text-ink-light mb-8 max-w-md">Explore our collection of premium fragrances and find your perfect scent.</p>
          <Link
            to="/best-sellers"
            className="px-8 py-4 bg-ink text-white font-medium rounded-2xl hover:bg-ink/80 transition-all inline-block"
          >
            Explore Best Sellers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-10 bg-gradient-to-br from-beige via-cream to-beige">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-sm text-ink-lighter mb-4">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Cart</span>
          </nav>
          <h1 className="font-serif text-3xl font-bold text-ink">Your Cart</h1>
        </div>
      </section>

      {/* Cart Items */}
      <section className="py-10 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 bg-cream rounded-2xl border border-gold/10">
                  {/* Product Image */}
                  <div className={`w-20 h-20 shrink-0 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center`}>
                    <span className="text-3xl">{item.emoji}</span>
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif font-semibold text-ink truncate">{item.name}</h3>
                    <p className="text-xs text-ink-lighter">{item.category}</p>
                    <p className="text-ink font-bold mt-1">₹{item.price}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-ink-lighter hover:text-red-500 transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 bg-white rounded-lg border border-gold/20 flex items-center justify-center hover:bg-gold/10 transition-colors text-sm font-bold"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-medium text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 bg-white rounded-lg border border-gold/20 flex items-center justify-center hover:bg-gold/10 transition-colors text-sm font-bold"
                      >
                        +
                      </button>
                    </div>
                    <p className="text-sm font-bold text-gold-dark">₹{item.price * item.quantity}</p>
                  </div>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="text-sm text-ink-lighter hover:text-red-500 transition-colors underline"
              >
                Clear Cart
              </button>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-cream rounded-2xl p-6 border border-gold/10 sticky top-24">
                <h3 className="font-serif text-lg font-bold text-ink mb-6">Order Summary</h3>
                
                <div className="space-y-3 mb-6">
                  {items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-ink-light truncate mr-2">{item.name} x{item.quantity}</span>
                      <span className="font-medium text-ink shrink-0">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gold/20 pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-ink">Total</span>
                    <span className="font-serif text-2xl font-bold text-ink">₹{cartTotal}</span>
                  </div>
                  <p className="text-xs text-ink-lighter mt-1">Inclusive of all taxes</p>
                </div>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-green-500 text-white font-medium rounded-xl hover:bg-green-600 transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Order on WhatsApp
                </a>

                <p className="text-[10px] text-ink-lighter text-center mt-4">
                  Your order will be placed via WhatsApp. Payment details will be shared during chat.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
