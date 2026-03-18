import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';

interface MenuItem { id: number; name: string; description: string; price: number; category: string; image_url: string; available: boolean; }

export default function Menu() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const { addItem } = useCart();

  useEffect(() => {
    axios.get('/api/menu').then(r => { setItems(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(items.map(i => i.category)))];
  const filtered = activeCategory === 'All' ? items : items.filter(i => i.category === activeCategory);
  const available = filtered.filter(i => i.available);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-pizza-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-pizza-gold font-semibold text-sm uppercase tracking-widest mb-2">What We Offer</p>
          <h1 className="font-display text-5xl font-bold mb-4">Our Menu</h1>
          <p className="text-gray-400 max-w-xl mx-auto">Every item crafted with the freshest ingredients and Leo's legendary recipes.</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-16 z-30 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex gap-2 overflow-x-auto">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? 'bg-pizza-red text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading menu...</div>
        ) : available.length === 0 ? (
          <div className="text-center py-20 text-gray-400">No items in this category.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {available.map(item => (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-md card-hover flex flex-col">
                <div className="h-48 overflow-hidden bg-gray-100">
                  {item.image_url
                    ? <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-5xl">🍕</div>
                  }
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <span className="text-xs text-pizza-gold font-semibold uppercase tracking-wider mb-1">{item.category}</span>
                  <h3 className="font-display text-lg font-bold mb-1">{item.name}</h3>
                  <p className="text-gray-500 text-sm mb-4 flex-1 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-pizza-red font-bold text-lg">${Number(item.price).toFixed(2)}</span>
                    <button onClick={() => addItem({ id: item.id, name: item.name, price: Number(item.price), image_url: item.image_url })}
                      className="btn-primary text-sm py-2 px-4">Add +</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
