import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rafiq Ahmed',
    location: 'Dhaka, Bangladesh',
    rating: 5,
    text: "I've been eating Kacchi Bhai's biryani for over 10 years. Nothing in the world compares to that first spoonful — the mutton falls off the bone and the rice is perfectly cooked. It's not just food, it's a memory.",
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    name: 'Nadia Islam',
    location: 'Chittagong, Bangladesh',
    rating: 5,
    text: "We celebrated our anniversary here and the experience was absolutely magical. The Rezala was divine, the staff was incredibly warm, and the ambiance was perfect. We'll be back for every special occasion.",
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    name: 'Karim Hossain',
    location: 'Sylhet, Bangladesh',
    rating: 5,
    text: "My family traveled all the way from Sylhet just to eat here. The Borhani and Kacchi Biryani combo is legendary. The dum-cooking technique they use is unmatched — you can taste the difference immediately.",
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-4">Guest Reviews</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            What Our <span className="text-amber-400">Guests Say</span>
          </h2>
          <p className="text-stone-400 max-w-xl mx-auto">
            Thousands of loyal guests have made Kacchi Bhai a beloved part of their lives.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-stone-800 rounded-3xl p-8 border border-stone-700 hover:border-amber-500/30 transition-all duration-300 group relative"
            >
              <Quote
                size={40}
                className="text-amber-500/20 absolute top-6 right-6 group-hover:text-amber-500/30 transition-colors"
              />
              <div className="flex gap-1 mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-stone-300 leading-relaxed mb-6 text-sm">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-500/30"
                />
                <div>
                  <div className="text-white font-semibold">{t.name}</div>
                  <div className="text-stone-500 text-sm">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
