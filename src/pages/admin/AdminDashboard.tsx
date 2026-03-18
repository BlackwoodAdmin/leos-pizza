import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

interface MenuItem { id: number; name: string; description: string; price: number; category: string; image_url: string; available: boolean; }
interface Order { id: number; customer_name: string; customer_email: string; customer_phone: string; customer_address: string; order_type: string; status: string; subtotal: number; total: number; notes: string; created_at: string; items: { item_name: string; item_price: number; quantity: number }[]; }

const STATUS_COLORS: Record<string, string> = {
  pending: 'status-pending', preparing: 'status-preparing', ready: 'status-ready',
  delivered: 'status-delivered', cancelled: 'status-cancelled'
};
const STATUSES = ['pending', 'preparing', 'ready', 'delivered', 'cancelled'];

function emptyItem(): Partial<MenuItem> {
  return { name: '', description: '', price: 0, category: 'Pizza', image_url: '', available: true };
}

export default function AdminDashboard() {
  const { token, username, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<'orders' | 'menu'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [editItem, setEditItem] = useState<Partial<MenuItem> | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isAdmin) { navigate('/admin'); return; }
    fetchOrders();
    fetchMenu();
  }, [isAdmin]);

  const headers = { Authorization: `Bearer ${token}` };

  const fetchOrders = () =>
    axios.get('/api/orders', { headers }).then(r => setOrders(r.data)).catch(console.error);

  const fetchMenu = () =>
    axios.get('/api/menu').then(r => setMenuItems(r.data)).catch(console.error);

  const updateOrderStatus = async (id: number, status: string) => {
    await axios.put(`/api/orders/${id}/status`, { status }, { headers });
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const openNew = () => { setEditItem(emptyItem()); setShowForm(true); };
  const openEdit = (item: MenuItem) => { setEditItem({ ...item }); setShowForm(true); };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editItem) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('image', file);
    try {
      const res = await axios.post('/api/menu/upload', fd, { headers: { ...headers, 'Content-Type': 'multipart/form-data' } });
      setEditItem(prev => prev ? { ...prev, image_url: res.data.url } : prev);
    } catch { alert('Upload failed'); }
    setUploading(false);
  };

  const saveItem = async () => {
    if (!editItem?.name || !editItem?.price) return;
    setSaving(true);
    try {
      if (editItem.id) {
        await axios.put(`/api/menu/${editItem.id}`, editItem, { headers });
      } else {
        await axios.post('/api/menu', editItem, { headers });
      }
      await fetchMenu();
      setShowForm(false);
      setEditItem(null);
    } catch { alert('Failed to save item'); }
    setSaving(false);
  };

  const deleteItem = async (id: number) => {
    if (!confirm('Delete this item?')) return;
    await axios.delete(`/api/menu/${id}`, { headers });
    setMenuItems(prev => prev.filter(i => i.id !== id));
  };

  const filteredOrders = statusFilter === 'all' ? orders : orders.filter(o => o.status === statusFilter);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Navbar */}
      <div className="bg-pizza-dark text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl">🍕</span>
          <span className="font-display font-bold">Leo's Pizza · Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-400">👤 {username}</span>
          <button onClick={() => { logout(); navigate('/admin'); }}
            className="text-sm bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors">Logout</button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {(['orders', 'menu'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-6 py-2.5 rounded-full font-semibold capitalize transition-colors ${
                tab === t ? 'bg-pizza-red text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}>
              {t === 'orders' ? `📋 Orders (${orders.filter(o => o.status === 'pending' || o.status === 'preparing').length} active)` : '🍕 Menu Items'}
            </button>
          ))}
        </div>

        {/* Orders Tab */}
        {tab === 'orders' && (
          <div>
            <div className="flex items-center gap-2 mb-6 flex-wrap">
              <span className="text-sm font-medium text-gray-500 mr-1">Filter:</span>
              {['all', ...STATUSES].map(s => (
                <button key={s} onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition-colors ${
                    statusFilter === s ? 'bg-pizza-red text-white' : 'bg-white text-gray-600 border hover:border-pizza-red'
                  }`}>{s}</button>
              ))}
              <button onClick={fetchOrders} className="ml-auto text-sm text-pizza-red hover:underline">↻ Refresh</button>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="text-center py-20 text-gray-400 bg-white rounded-2xl">No orders found</div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map(order => (
                  <div key={order.id} className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
                    <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
                      <div>
                        <h3 className="font-bold text-lg">Order #{order.id} · {order.customer_name}</h3>
                        <div className="text-sm text-gray-500 mt-0.5 flex flex-wrap gap-3">
                          {order.customer_phone && <span>📞 {order.customer_phone}</span>}
                          {order.customer_email && <span>✉️ {order.customer_email}</span>}
                          <span>🕐 {new Date(order.created_at).toLocaleString()}</span>
                          <span className="capitalize">📦 {order.order_type}</span>
                        </div>
                        {order.customer_address && <p className="text-sm text-gray-500 mt-1">📍 {order.customer_address}</p>}
                        {order.notes && <p className="text-sm text-gray-400 mt-1 italic">Note: {order.notes}</p>}
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-xl text-pizza-red">${Number(order.total).toFixed(2)}</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1 capitalize ${STATUS_COLORS[order.status] || ''}`}>{order.status}</span>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 mb-4">
                      {order.items?.map((item, i) => (
                        <span key={i} className="inline-block bg-gray-50 rounded-lg px-2 py-1 mr-2 mb-1">
                          {item.item_name} ×{item.quantity}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-gray-500 font-medium">Update status:</span>
                      {STATUSES.map(s => (
                        <button key={s} onClick={() => updateOrderStatus(order.id, s)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold capitalize border transition-colors ${
                            order.status === s
                              ? 'bg-pizza-dark text-white border-pizza-dark'
                              : 'bg-white text-gray-600 border-gray-200 hover:border-pizza-red hover:text-pizza-red'
                          }`}>{s}</button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Menu Tab */}
        {tab === 'menu' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-500">{menuItems.length} items</p>
              <button onClick={openNew} className="btn-primary">+ Add Menu Item</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {menuItems.map(item => (
                <div key={item.id} className={`bg-white rounded-2xl shadow-sm border overflow-hidden ${
                  !item.available ? 'opacity-60' : ''
                }`}>
                  <div className="h-40 bg-gray-100 relative">
                    {item.image_url
                      ? <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center text-4xl">🍕</div>
                    }
                    {!item.available && (
                      <div className="absolute top-2 right-2 bg-gray-800 text-white text-xs px-2 py-1 rounded-full">Unavailable</div>
                    )}
                  </div>
                  <div className="p-4">
                    <span className="text-xs text-pizza-gold font-semibold uppercase">{item.category}</span>
                    <h3 className="font-bold mt-0.5 mb-1">{item.name}</h3>
                    <p className="text-gray-400 text-xs line-clamp-2 mb-3">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-pizza-red font-bold">${Number(item.price).toFixed(2)}</span>
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(item)}
                          className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg font-medium">Edit</button>
                        <button onClick={() => deleteItem(item.id)}
                          className="text-xs bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg font-medium">Del</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Menu Item Modal */}
      {showForm && editItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="font-display text-xl font-bold">{editItem.id ? 'Edit Item' : 'New Menu Item'}</h2>
              <button onClick={() => { setShowForm(false); setEditItem(null); }}
                className="p-1 hover:text-pizza-red">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input value={editItem.name || ''} onChange={e => setEditItem({ ...editItem, name: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-pizza-red"
                  placeholder="e.g. Pepperoni Pizza" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea rows={2} value={editItem.description || ''} onChange={e => setEditItem({ ...editItem, description: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-pizza-red resize-none"
                  placeholder="Describe the item..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price ($) *</label>
                  <input type="number" step="0.01" min="0" value={editItem.price || ''}
                    onChange={e => setEditItem({ ...editItem, price: parseFloat(e.target.value) })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-pizza-red" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input value={editItem.category || 'Pizza'} onChange={e => setEditItem({ ...editItem, category: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-pizza-red"
                    placeholder="Pizza, Sides, Drinks..." />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                <div className="flex gap-3 items-start">
                  <div className="flex-1">
                    <input value={editItem.image_url || ''} onChange={e => setEditItem({ ...editItem, image_url: e.target.value })}
                      className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-pizza-red"
                      placeholder="/uploads/image.jpg or URL" />
                  </div>
                  <button onClick={() => fileRef.current?.click()}
                    className="btn-secondary text-sm py-2.5 px-4 whitespace-nowrap">
                    {uploading ? 'Uploading...' : 'Upload'}
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
                </div>
                {editItem.image_url && (
                  <img src={editItem.image_url} alt="Preview" className="mt-3 w-full h-32 object-cover rounded-xl" />
                )}
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" id="avail" checked={editItem.available ?? true}
                  onChange={e => setEditItem({ ...editItem, available: e.target.checked })}
                  className="w-4 h-4 accent-pizza-red" />
                <label htmlFor="avail" className="text-sm font-medium">Available on menu</label>
              </div>
            </div>
            <div className="p-5 border-t flex gap-3">
              <button onClick={() => { setShowForm(false); setEditItem(null); }}
                className="flex-1 btn-secondary">Cancel</button>
              <button onClick={saveItem} disabled={saving}
                className="flex-1 btn-primary">{saving ? 'Saving...' : 'Save Item'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
