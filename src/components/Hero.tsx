import { ChevronDown, Star } from 'lucide-react';

export default function Hero() {
  const scrollToBooking = () => {
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1920')",
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-stone-900/70 to-stone-950/90" />

      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #d97706 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-2 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
          ))}
          <span className="text-amber-400 text-sm ml-2 font-medium">Authentic Bangladeshi Cuisine</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white mb-4 leading-tight">
          Kacchi
          <span className="block text-amber-400">Bhai</span>
        </h1>

        <p className="text-stone-300 text-base sm:text-xl mb-3 tracking-widest uppercase font-light">
          Bangladesh
        </p>

        <div className="w-24 h-0.5 bg-amber-500 mx-auto mb-8" />

        <p className="text-stone-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Experience the royal flavors of Bangladesh. Our legendary kacchi biryani
          is slow-cooked to perfection — a culinary heritage served with pride.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={scrollToBooking}
            className="bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold px-8 py-4 rounded-full text-base transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/30 hover:-translate-y-0.5"
          >
            Reserve a Table
          </button>
          <button
            onClick={scrollToMenu}
            className="border-2 border-white/30 hover:border-amber-400 text-white hover:text-amber-400 font-semibold px-8 py-4 rounded-full text-base transition-all duration-300"
          >
            Explore Menu
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-8 text-stone-400 text-sm">
          <div className="text-center">
            <div className="text-white font-bold text-2xl">15+</div>
            <div>Years of Legacy</div>
          </div>
          <div className="w-px h-10 bg-stone-700" />
          <div className="text-center">
            <div className="text-white font-bold text-2xl">50K+</div>
            <div>Happy Guests</div>
          </div>
          <div className="w-px h-10 bg-stone-700" />
          <div className="text-center">
            <div className="text-white font-bold text-2xl">4.9</div>
            <div>Rating</div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }); }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone-400 hover:text-amber-400 transition-colors animate-bounce"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
