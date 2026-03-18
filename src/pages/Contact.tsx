import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div>
      <div className="bg-pizza-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-pizza-gold font-semibold text-sm uppercase tracking-widest mb-2">We'd Love to Hear From You</p>
          <h1 className="font-display text-5xl font-bold">Contact Us</h1>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Info */}
            <div>
              <h2 className="font-display text-3xl font-bold mb-6">Get In Touch</h2>
              <div className="space-y-6">
                {[
                  { icon: '📍', label: 'Address', value: '123 Pizza Lane, Flavor Town, FT 12345' },
                  { icon: '📞', label: 'Phone', value: '(555) 123-4567' },
                  { icon: '✉️', label: 'Email', value: 'hello@leospizza.com' },
                ].map(i => (
                  <div key={i.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-pizza-red/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{i.icon}</div>
                    <div>
                      <p className="font-semibold text-sm text-gray-500 uppercase tracking-wide">{i.label}</p>
                      <p className="font-medium">{i.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 bg-pizza-cream rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-4">Opening Hours</h3>
                <div className="space-y-2 text-sm">
                  {[
                    ['Monday – Thursday', '11:00 AM – 10:00 PM'],
                    ['Friday – Saturday', '11:00 AM – 11:00 PM'],
                    ['Sunday', '12:00 PM – 9:00 PM'],
                  ].map(([day, hours]) => (
                    <div key={day} className="flex justify-between">
                      <span className="text-gray-600">{day}</span>
                      <span className="font-medium">{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="font-display text-2xl font-bold mb-6">Send Us a Message</h2>
              {sent ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="font-bold text-xl mb-2">Message Sent!</h3>
                  <p className="text-gray-500">We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSent(false)} className="btn-primary mt-6">Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pizza-red"
                      placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pizza-red"
                      placeholder="your@email.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pizza-red"
                      placeholder="(555) 000-0000" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                    <textarea required rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pizza-red resize-none"
                      placeholder="How can we help you?" />
                  </div>
                  <button type="submit" className="w-full btn-primary py-3">Send Message</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
