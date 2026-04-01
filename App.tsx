// @ts-nocheck
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Toast from './components/Toast';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import BestSellers from './pages/BestSellers';
import Testimonials from './pages/Testimonials';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import PersonalizedFragrances from './pages/PersonalizedFragrances';
import CartPage from './pages/CartPage';

export default function App() {
  return (
    <Router>
      <CartProvider>
        <ScrollToTop />
        <div className="min-h-screen bg-cream font-sans text-ink">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/category/:slug" element={<CategoryPage />} />
              <Route path="/best-sellers" element={<BestSellers />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/personalized" element={<PersonalizedFragrances />} />
              <Route path="/cart" element={<CartPage />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
          <Toast />
        </div>
      </CartProvider>
    </Router>
  );
}
