import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { count, setIsOpen } = useCart();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdmin = location.pathname.startsWith('/admin');
  if (isAdmin) return null;

  const links = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="bg-pizza-dark text-white sticky top-0 z-50 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🍕</span>
            <span className="font-display text-xl font-bold text-white">Leo's Pizza</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <Link key={l.to} to={l.to}
                className={`text-sm font-medium transition-colors hover:text-pizza-gold ${
                  location.pathname === l.to ? 'text-pizza-gold' : 'text-gray-300'
                }`}>
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link to="/menu">
              <button className="btn-primary text-sm py-2 px-5">Order Now</button>
            </Link>
            <button onClick={() => setIsOpen(true)}
              className="relative p-2 text-gray-300 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.4 5.6M7 13l-1.4 5.6m0 0h9.8M17 18a1 1 0 100 2 1 1 0 000-2zm-9 1a1 1 0 100 2 1 1 0 000-2z" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-pizza-red text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {count}
                </span>
              )}
            </button>
            <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-pizza-dark border-t border-gray-700 px-4 py-4">
          {links.map(l => (
            <Link key={l.to} to={l.to}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-gray-300 hover:text-white font-medium">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
