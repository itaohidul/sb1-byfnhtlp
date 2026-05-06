import { useState } from 'react';
import { Flame } from 'lucide-react';

const categories = ['All', 'Biryani', 'Starters', 'Curries', 'Drinks & Desserts'];

const menuItems = [
  {
    category: 'Biryani',
    name: 'Kacchi Biryani (Half)',
    desc: 'Slow-cooked mutton with fragrant Kalijira rice, saffron, and whole spices on dum.',
    price: '৳380',
    image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=600',
    spicy: 2,
    popular: true,
  },
  {
    category: 'Biryani',
    name: 'Kacchi Biryani (Full)',
    desc: 'The complete pot experience — premium mutton layered with aromatic basmati rice.',
    price: '৳680',
    image: 'https://images.pexels.com/photos/2611917/pexels-photo-2611917.jpeg?auto=compress&cs=tinysrgb&w=600',
    spicy: 2,
    popular: false,
  },
  {
    category: 'Biryani',
    name: 'Chicken Kacchi',
    desc: 'Tender marinated chicken with golden fried onions and classic dum spices.',
    price: '৳320',
    image: 'https://images.pexels.com/photos/5765/food-rice-chicken-lunch.jpg?auto=compress&cs=tinysrgb&w=600',
    spicy: 1,
    popular: true,
  },
  {
    category: 'Biryani',
    name: 'Special Morog Polao',
    desc: 'Festive Dhaka-style chicken polao with ghee, rose water, and dried fruits.',
    price: '৳350',
    image: 'https://images.pexels.com/photos/6697399/pexels-photo-6697399.jpeg?auto=compress&cs=tinysrgb&w=600',
    spicy: 1,
    popular: false,
  },
  {
    category: 'Starters',
    name: 'Shami Kabab',
    desc: 'Pan-fried minced mutton patties with caramelized onion and fresh coriander chutney.',
    price: '৳220',
    image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=600',
    spicy: 2,
    popular: true,
  },
  {
    category: 'Starters',
    name: 'Boti Kabab',
    desc: 'Juicy chunks of marinated mutton charcoal-grilled to smoky perfection.',
    price: '৳280',
    image: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=600',
    spicy: 3,
    popular: false,
  },
  {
    category: 'Starters',
    name: 'Chicken Tikka',
    desc: 'Tandoor-grilled chicken marinated in yogurt, ginger, garlic, and Bangladeshi spices.',
    price: '৳250',
    image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=600',
    spicy: 2,
    popular: true,
  },
  {
    category: 'Curries',
    name: 'Rezala',
    desc: 'A Mughal-inspired white mutton curry with yogurt, poppy seeds, and subtle spice.',
    price: '৳420',
    image: 'https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?auto=compress&cs=tinysrgb&w=600',
    spicy: 1,
    popular: true,
  },
  {
    category: 'Curries',
    name: 'Kosha Mangsho',
    desc: 'Dark, rich slow-cooked mutton curry with caramelized onions and whole spices.',
    price: '৳460',
    image: 'https://images.pexels.com/photos/3926124/pexels-photo-3926124.jpeg?auto=compress&cs=tinysrgb&w=600',
    spicy: 3,
    popular: false,
  },
  {
    category: 'Curries',
    name: 'Hilsa Curry',
    desc: "Bangladesh's national fish prepared in a tangy mustard and green chili gravy.",
    price: '৳480',
    image: 'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=600',
    spicy: 3,
    popular: true,
  },
  {
    category: 'Drinks & Desserts',
    name: 'Borhani',
    desc: 'Spiced yogurt drink with mint, rock salt, and cumin — the classic kacchi companion.',
    price: '৳80',
    image: 'https://images.pexels.com/photos/1132558/pexels-photo-1132558.jpeg?auto=compress&cs=tinysrgb&w=600',
    spicy: 0,
    popular: true,
  },
  {
    category: 'Drinks & Desserts',
    name: 'Firni',
    desc: 'Creamy rice pudding with rose water, cardamom, and crushed pistachios.',
    price: '৳120',
    image: 'https://images.pexels.com/photos/3338681/pexels-photo-3338681.jpeg?auto=compress&cs=tinysrgb&w=600',
    spicy: 0,
    popular: false,
  },
];

function SpicyDots({ level }: { level: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3].map((i) => (
        <Flame
          key={i}
          size={12}
          className={i <= level ? 'text-red-500 fill-red-500' : 'text-stone-700'}
        />
      ))}
    </div>
  );
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? menuItems
      : menuItems.filter((i) => i.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-4">Our Offerings</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Curated <span className="text-amber-400">Menu</span>
          </h2>
          <p className="text-stone-400 max-w-xl mx-auto">
            Each dish is crafted with heritage recipes, premium ingredients, and the soul of Bangladesh.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-amber-500 text-stone-900 shadow-lg shadow-amber-500/20'
                  : 'bg-stone-800 text-stone-400 hover:text-white hover:bg-stone-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <div
              key={item.name}
              className="bg-stone-800 rounded-2xl overflow-hidden group hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {item.popular && (
                  <div className="absolute top-3 left-3 bg-amber-500 text-stone-900 text-xs font-bold px-3 py-1 rounded-full">
                    Popular
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  <SpicyDots level={item.spicy} />
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-white font-semibold text-base leading-tight">{item.name}</h3>
                  <span className="text-amber-400 font-bold text-base flex-shrink-0">{item.price}</span>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
