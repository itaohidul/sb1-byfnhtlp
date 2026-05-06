import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from 'lucide-react';

const branches = [
  { name: 'Dhanmondi Branch', address: 'Road 27, Dhanmondi, Dhaka-1205', phone: '+880 1700-111111' },
  { name: 'Gulshan Branch', address: 'Gulshan Avenue, Gulshan-2, Dhaka-1212', phone: '+880 1700-222222' },
  { name: 'Uttara Branch', address: 'Sector 11, Uttara, Dhaka-1230', phone: '+880 1700-333333' },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-4">Find Us</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Visit <span className="text-amber-400">Kacchi Bhai</span>
          </h2>
          <p className="text-stone-400 max-w-xl mx-auto">
            Multiple locations across Dhaka to serve you better.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {branches.map((branch) => (
            <div
              key={branch.name}
              className="bg-stone-900 rounded-2xl p-6 border border-stone-800 hover:border-amber-500/30 transition-all duration-300"
            >
              <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center mb-4">
                <MapPin size={18} className="text-amber-400" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{branch.name}</h3>
              <p className="text-stone-400 text-sm mb-3">{branch.address}</p>
              <a href={`tel:${branch.phone}`} className="text-amber-400 text-sm font-medium hover:text-amber-300 transition-colors flex items-center gap-2">
                <Phone size={14} />
                {branch.phone}
              </a>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-stone-900 rounded-2xl p-8 border border-stone-800">
            <h3 className="text-white font-bold text-xl mb-6">Opening Hours</h3>
            <div className="space-y-4">
              {[
                { day: 'Monday – Thursday', lunch: '12:00 PM – 3:00 PM', dinner: '7:00 PM – 11:00 PM' },
                { day: 'Friday', lunch: '12:00 PM – 2:30 PM', dinner: '7:30 PM – 11:30 PM' },
                { day: 'Saturday – Sunday', lunch: '11:30 AM – 3:30 PM', dinner: '6:30 PM – 11:30 PM' },
              ].map((row) => (
                <div key={row.day} className="flex items-start gap-4 py-3 border-b border-stone-800 last:border-0">
                  <Clock size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white font-medium text-sm">{row.day}</div>
                    <div className="text-stone-500 text-sm">Lunch: {row.lunch}</div>
                    <div className="text-stone-500 text-sm">Dinner: {row.dinner}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-stone-900 rounded-2xl p-8 border border-stone-800">
            <h3 className="text-white font-bold text-xl mb-6">Get in Touch</h3>
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone size={16} className="text-amber-400" />
                </div>
                <div>
                  <div className="text-stone-500 text-xs uppercase tracking-wider mb-0.5">Central Hotline</div>
                  <a href="tel:+8801700000000" className="text-white font-semibold hover:text-amber-400 transition-colors">
                    +880 1700-000000
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail size={16} className="text-amber-400" />
                </div>
                <div>
                  <div className="text-stone-500 text-xs uppercase tracking-wider mb-0.5">Email Us</div>
                  <a href="mailto:hello@kacchibhai.com.bd" className="text-white font-semibold hover:text-amber-400 transition-colors">
                    hello@kacchibhai.com.bd
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-stone-800">
              <p className="text-stone-500 text-sm mb-4">Follow us on social media</p>
              <div className="flex gap-3">
                {[
                  { icon: Facebook, label: 'Facebook' },
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Youtube, label: 'YouTube' },
                ].map(({ icon: Icon, label }) => (
                  <button
                    key={label}
                    aria-label={label}
                    className="w-10 h-10 bg-stone-800 hover:bg-amber-500 border border-stone-700 hover:border-amber-500 rounded-xl flex items-center justify-center text-stone-400 hover:text-stone-900 transition-all duration-200"
                  >
                    <Icon size={16} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
