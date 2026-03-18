import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

interface MenuItem { id: number; name: string; description: string; price: number; category: string; image_url: string; available: boolean; }

export default function Home() {
  const [featured, setFeatured] = useState<MenuItem[]>([]);
  const { addItem } = useCart();

  useEffect(() => {
    axios.get('/api/menu').then(r => setFeatured(r.data.slice(0, 3))).catch(console.error);
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient text-white min-h-[90vh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-10 text-[20rem] leading-none">🍕</div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-pizza-gold rounded-full animate-pulse"></span>
              Open Now · Delivery &amp; Pickup
            </div>
            <h1 className="font-display text-6xl md:text-7xl font-black leading-tight mb-6">
              Authentic<br />
              <span className="text-pizza-red">Italian</span><br />
              Pizza
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Handcrafted with passion since 1987. Fresh dough, premium ingredients,
              and recipes passed down through generations — right to your door.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu"><button className="btn-primary text-base px-8 py-4">Order Now</button></Link>
              <Link to="/about"><button className="btn-secondary text-base px-8 py-4 border-white text-white hover:bg-white hover:text-pizza-dark">Our Story</button></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🌿', title: 'Fresh Ingredients', desc: 'Locally sourced, never frozen. Every pizza made with love.' },
              { icon: '🚀', title: 'Fast Delivery', desc: 'Hot and fresh delivered in 30 minutes or less.' },
              { icon: '👨‍🍳', title: 'Family Recipe', desc: 'Leo\'s original recipes, crafted with generations of tradition.' },
            ].map(f => (
              <div key={f.title} className="text-center p-6">
                <div className="text-5xl mb-4">{f.icon}</div>
                <h3 className="font-display text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-20 bg-pizza-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-pizza-red font-semibold text-sm uppercase tracking-widest mb-2">Our Specialties</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">Fan Favorites</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map(item => (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-md card-hover">
                <div className="h-52 overflow-hidden bg-gray-100">
                  {item.image_url
                    ? <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-6xl">🍕</div>
                  }
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold mb-1">{item.name}</h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-pizza-red font-bold text-lg">${Number(item.price).toFixed(2)}</span>
                    <button onClick={() => addItem({ id: item.id, name: item.name, price: Number(item.price), image_url: item.image_url })}
                      className="btn-primary text-sm py-2 px-4">Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/menu"><button className="btn-secondary">View Full Menu</button></Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-pizza-red text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-red-100 mb-8">Fresh, hot, and delicious — delivered to your door in 30 minutes.</p>
          <Link to="/menu"><button className="bg-white text-pizza-red font-bold px-10 py-4 rounded-full hover:bg-gray-100 transition-colors text-base">Order Now</button></Link>
        </div>
      </section>
    </div>
  );
}
