// @ts-nocheck
import { createContext, useContext, useState, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(null), 2500);
  }, []);

  const addToCart = useCallback((product) => {
    setItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`${product.name} added to cart`);
  }, [showToast]);

  const removeFromCart = useCallback((productId) => {
    setItems(prev => prev.filter(item => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      setItems(prev => prev.filter(item => item.id !== productId));
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const getWhatsAppUrl = useCallback((singleProduct = null) => {
    const phone = '919511254492';
    let message = '';

    if (singleProduct) {
      message = `Assalamualaikum, I want to order *${singleProduct.name}* (₹${singleProduct.price}) from Barkat Perfumes. Please share details.`;
    } else if (items.length > 0) {
      const productList = items.map(item =>
        `• ${item.name} x${item.quantity} (₹${item.price * item.quantity})`
      ).join('\n');
      message = `Assalamualaikum, I want to order the following from Barkat Perfumes:\n\n${productList}\n\nTotal: ₹${cartTotal}\n\nPlease share details.`;
    } else {
      message = 'Assalamualaikum, I would like to know more about your fragrances at Barkat Perfumes.';
    }

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }, [items, cartTotal]);

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartTotal,
      getWhatsAppUrl,
      toast,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
