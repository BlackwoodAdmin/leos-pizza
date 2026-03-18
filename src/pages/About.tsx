export default function About() {
  return (
    <div>
      {/* Header */}
      <div className="bg-pizza-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-pizza-gold font-semibold text-sm uppercase tracking-widest mb-2">Since 1987</p>
          <h1 className="font-display text-5xl font-bold">Our Story</h1>
        </div>
      </div>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="font-display text-3xl font-bold mb-4">From Naples to Your Neighborhood</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Leo Santorini grew up watching his nonna stretch dough every morning in their tiny kitchen in Naples, Italy.
                He learned that great pizza isn't just food — it's a tradition, a gathering, a celebration.
              </p>
              <p className="text-gray-600 leading-relaxed">
                In 1987, Leo brought those traditions to America, opening the original Leo's Pizza Place with nothing
                more than a wood-fired oven, his grandmother's recipes, and an unshakeable belief that pizza made with
                love tastes different.
              </p>
            </div>
            <div className="bg-pizza-red rounded-2xl p-8 text-white text-center">
              <div className="text-7xl mb-4">🍕</div>
              <p className="font-display text-5xl font-bold">37+</p>
              <p className="text-red-100">Years of Craftsmanship</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div className="bg-pizza-dark rounded-2xl p-8 text-white text-center order-last md:order-first">
              <div className="text-7xl mb-4">👨‍👩‍👧‍👦</div>
              <p className="font-display text-5xl font-bold">3</p>
              <p className="text-gray-400">Generations of Family</p>
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold mb-4">Family First, Always</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Today, Leo's children and grandchildren work side by side in the kitchen, keeping the tradition alive.
                Each morning starts at 5am with fresh dough being hand-stretched, and sauces simmering from whole San
                Marzano tomatoes.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We source our mozzarella from local dairies, our basil from our rooftop garden, and our olive oil
                direct from our family's grove in Sicily. Because the best pizza starts with the best ingredients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-center mb-12">What We Stand For</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: '🌱', title: 'Fresh Daily', desc: 'Dough made every morning, sauces from scratch, never frozen.' },
              { icon: '❤️', title: 'Made with Love', desc: 'Every pizza is a labor of love, not a factory product.' },
              { icon: '🌍', title: 'Community', desc: 'We support local farmers, schools, and neighborhood events.' },
              { icon: '✨', title: 'Quality', desc: 'If it isn\'t perfect, it doesn\'t leave the kitchen.' },
            ].map(v => (
              <div key={v.title} className="text-center">
                <div className="text-4xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
