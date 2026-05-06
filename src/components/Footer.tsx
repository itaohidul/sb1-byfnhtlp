import { UtensilsCrossed } from 'lucide-react';

const links = {
  'Quick Links': ['Home', 'About Us', 'Our Menu', 'Gallery', 'Book a Table', 'Contact'],
  'Menu Highlights': ['Kacchi Biryani', 'Chicken Kacchi', 'Morog Polao', 'Rezala', 'Kosha Mangsho', 'Borhani'],
  'We Offer': ['Dine-In', 'Takeaway', 'Catering', 'Private Events', 'Corporate Dining', 'Gift Vouchers'],
};

export default function Footer() {
  return (
    <footer className="bg-stone-950 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center">
                <UtensilsCrossed size={20} className="text-stone-900" />
              </div>
              <div>
                <div className="text-white font-bold text-lg leading-tight">Kacchi Bhai</div>
                <div className="text-amber-400 text-xs tracking-widest uppercase">Bangladesh</div>
              </div>
            </div>
            <p className="text-stone-500 text-sm leading-relaxed mb-4">
              Preserving the art of authentic Bangladeshi biryani for over 15 years. Every plate is a celebration of heritage.
            </p>
            <div className="text-stone-600 text-xs">
              <div>Est. 2009 · Dhaka, Bangladesh</div>
            </div>
          </div>

          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{title}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-stone-500 hover:text-amber-400 text-sm transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-stone-600 text-sm">
            &copy; {new Date().getFullYear()} Kacchi Bhai Bangladesh. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-stone-600 hover:text-stone-400 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-stone-600 hover:text-stone-400 text-xs transition-colors">Terms of Service</a>
            <a href="#" className="text-stone-600 hover:text-stone-400 text-xs transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
