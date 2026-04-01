// @ts-nocheck
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const navLinks = [
  { label: 'Home', path: '/' },
  {
    label: 'Middle Eastern',
    children: [
      { label: 'Attars', path: '/category/middle-eastern-attars' },
      { label: 'Perfumes', path: '/category/middle-eastern-perfumes' },
    ],
  },
  {
    label: 'French & Western',
    children: [
      { label: 'Attars', path: '/category/french-western-attars' },
      { label: 'Perfumes', path: '/category/french-western-perfumes' },
    ],
  },
  { label: 'Clones', path: '/category/clone-fragrances' },
  { label: 'Decants', path: '/category/decants' },
  { label: 'Bakhoor', path: '/category/bakhoor' },
  { label: 'Personalized', path: '/personalized' },
  { label: 'Best Sellers', path: '/best-sellers' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

function DropdownMenu({ item, onClose }) {
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-48 glass-strong rounded-xl shadow-lg py-2 animate-slide-down z-50">
      {item.children.map((child) => (
        <Link
          key={child.path}
          to={child.path}
          onClick={onClose}
          className="block px-5 py-2.5 text-sm text-ink hover:bg-gold/10 hover:text-gold-dark transition-colors"
        >
          {child.label}
        </Link>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount } = useCart();
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
    setExpandedMobile(null);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-strong shadow-md' : 'bg-cream/90 backdrop-blur-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <span className="text-2xl">🌙</span>
              <div>
                <h1 className="font-serif text-lg lg:text-xl font-bold text-ink leading-tight tracking-wide">Barkat Perfume's</h1>
                <p className="text-[9px] uppercase tracking-[0.2em] text-gold-dark font-medium hidden sm:block">Premium Fragrances</p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
              {navLinks.map((item, i) => (
                <div key={i} className="relative">
                  {item.children ? (
                    <>
                      <button
                        onClick={() => setActiveDropdown(activeDropdown === i ? null : i)}
                        className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1 ${activeDropdown === i ? 'text-gold bg-gold/10' : 'text-ink-light hover:text-gold hover:bg-gold/5'}`}
                      >
                        {item.label}
                        <svg className={`w-3.5 h-3.5 transition-transform ${activeDropdown === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {activeDropdown === i && <DropdownMenu item={item} onClose={() => setActiveDropdown(null)} />}
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${location.pathname === item.path ? 'text-gold bg-gold/10' : 'text-ink-light hover:text-gold hover:bg-gold/5'}`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Cart */}
              <Link to="/cart" className="relative p-2 rounded-lg hover:bg-gold/10 transition-colors">
                <svg className="w-6 h-6 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-gold text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gold/10 transition-colors"
              >
                {mobileOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-cream shadow-2xl animate-slide-down overflow-y-auto">
            <div className="pt-20 pb-8 px-6">
              <div className="space-y-1">
                {navLinks.map((item, i) => (
                  <div key={i}>
                    {item.children ? (
                      <>
                        <button
                          onClick={() => setExpandedMobile(expandedMobile === i ? null : i)}
                          className="w-full flex items-center justify-between px-4 py-3 text-ink font-medium rounded-lg hover:bg-gold/10 transition-colors"
                        >
                          {item.label}
                          <svg className={`w-4 h-4 transition-transform ${expandedMobile === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {expandedMobile === i && (
                          <div className="ml-4 space-y-1 animate-slide-down">
                            {item.children.map((child) => (
                              <Link
                                key={child.path}
                                to={child.path}
                                className="block px-4 py-2.5 text-sm text-ink-light hover:text-gold transition-colors rounded-lg hover:bg-gold/5"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        to={item.path}
                        className={`block px-4 py-3 font-medium rounded-lg transition-colors ${location.pathname === item.path ? 'text-gold bg-gold/10' : 'text-ink hover:text-gold hover:bg-gold/10'}`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gold/20">
                <a
                  href="https://wa.me/919511254492"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors"
                >
                  <span className="text-xl">💬</span>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
