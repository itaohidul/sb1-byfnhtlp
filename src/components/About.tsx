import { Award, Flame, Leaf, Clock } from 'lucide-react';

const highlights = [
  {
    icon: Flame,
    title: 'Slow-Cooked Perfection',
    desc: 'Our kacchi biryani is marinated overnight and slow-cooked on dum for hours to lock in every flavor.',
  },
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    desc: 'We source only the freshest spices, herbs, and premium quality meat from trusted local suppliers.',
  },
  {
    icon: Award,
    title: 'Award Winning',
    desc: "Recognized as Bangladesh's finest kacchi biryani by multiple food critics and culinary institutions.",
  },
  {
    icon: Clock,
    title: 'Decades of Tradition',
    desc: 'A family recipe passed down for generations, refined over 15 years of dedicated culinary service.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden h-64 shadow-2xl">
                  <img
                    src="https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Kacchi Biryani"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-40 shadow-2xl">
                  <img
                    src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Restaurant interior"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-2xl overflow-hidden h-40 shadow-2xl">
                  <img
                    src="https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Spices"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-64 shadow-2xl">
                  <img
                    src="https://images.pexels.com/photos/1516415/pexels-photo-1516415.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Dining experience"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
            {/* Badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-amber-500 text-stone-900 rounded-2xl px-6 py-4 text-center shadow-xl">
              <div className="font-bold text-3xl">15+</div>
              <div className="text-sm font-semibold">Years of Excellence</div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-4">Our Story</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              A Heritage of
              <span className="text-amber-400 block">Authentic Flavors</span>
            </h2>
            <p className="text-stone-400 text-lg leading-relaxed mb-6">
              Kacchi Bhai was born from a deep love for Bangladesh's most celebrated dish — kacchi biryani.
              What began as a family tradition in Dhaka has grown into the nation's most beloved biryani destination,
              preserving the ancient dum-cooking method that makes every bite an unforgettable experience.
            </p>
            <p className="text-stone-400 leading-relaxed mb-10">
              Every pot tells a story of patience, craft, and passion. From the careful selection of aged
              Kalijira or Basmati rice to the precise blend of whole spices, our chefs honor every step
              of a centuries-old culinary tradition.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon size={22} className="text-amber-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                    <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
