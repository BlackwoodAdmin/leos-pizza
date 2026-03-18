import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-pizza-dark text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🍕</span>
              <span className="font-display text-xl font-bold text-white">Leo's Pizza</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Handcrafted with love since 1987. Every pizza is made fresh to order with the finest ingredients.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <Link to="/menu" className="hover:text-white transition-colors">Menu</Link>
              <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Hours &amp; Contact</h4>
            <div className="text-sm space-y-2 text-gray-400">
              <p>📍 123 Pizza Lane, Flavor Town</p>
              <p>📞 (555) 123-4567</p>
              <p>✉️ hello@leospizza.com</p>
              <p>Mon–Thu: 11am – 10pm</p>
              <p>Fri–Sat: 11am – 11pm</p>
              <p>Sun: 12pm – 9pm</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2024 Leo's Pizza Place. All rights reserved.</p>
          <Link to="/admin" className="hover:text-gray-300 mt-2 md:mt-0">Staff Login</Link>
        </div>
      </div>
    </footer>
  );
}
