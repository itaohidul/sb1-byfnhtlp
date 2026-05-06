import { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle, Loader2, Phone, Mail, User, MessageSquare, Gift } from 'lucide-react';
import { supabase, type Booking } from '../lib/supabase';

const timeSlots = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '7:00 PM', '7:30 PM',
  '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM',
];

const occasions = [
  '', 'Birthday', 'Anniversary', 'Business Dinner', 'Family Gathering',
  'Engagement', 'Wedding Celebration', 'Graduation', 'Other',
];

type FormState = Omit<Booking, 'id' | 'status' | 'created_at'>;

const defaultForm: FormState = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: 2,
  occasion: '',
  notes: '',
};

export default function Booking() {
  const [form, setForm] = useState<FormState>(defaultForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === 'guests' ? parseInt(value) : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: dbError } = await supabase.from('bookings').insert([form]);

    if (dbError) {
      setError('Something went wrong. Please try again or call us directly.');
    } else {
      setSuccess(true);
      setForm(defaultForm);
    }
    setLoading(false);
  };

  return (
    <section id="booking" className="py-24 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left info panel */}
          <div>
            <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-4">Reservations</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Reserve Your
              <span className="text-amber-400 block">Table Today</span>
            </h2>
            <p className="text-stone-400 text-lg leading-relaxed mb-10">
              Secure your place at Kacchi Bhai for an unforgettable dining experience.
              We recommend booking in advance, especially on weekends.
            </p>

            <div className="space-y-6">
              {[
                { icon: Clock, title: 'Lunch Hours', desc: '12:00 PM – 3:00 PM (Daily)' },
                { icon: Clock, title: 'Dinner Hours', desc: '7:00 PM – 11:00 PM (Daily)' },
                { icon: Users, title: 'Group Bookings', desc: 'Parties of 10+ call us directly' },
                { icon: Calendar, title: 'Advance Booking', desc: 'Reserve up to 30 days ahead' },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon size={20} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">{item.title}</div>
                    <div className="text-stone-400 text-sm">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-stone-800 rounded-2xl border border-stone-700">
              <p className="text-stone-400 text-sm mb-3">For immediate assistance or large group bookings:</p>
              <p className="text-white font-bold text-xl">+880 1700-000000</p>
              <p className="text-amber-400 text-sm mt-1">bookings@kacchibhai.com.bd</p>
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-stone-800 rounded-3xl p-8 border border-stone-700">
            {success ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-500/10 border-2 border-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} className="text-green-400" />
                </div>
                <h3 className="text-white text-2xl font-bold mb-3">Booking Confirmed!</h3>
                <p className="text-stone-400 mb-8">
                  Thank you! Your reservation request has been received. We'll send you a confirmation via email shortly.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold px-8 py-3 rounded-full transition-colors"
                >
                  Make Another Booking
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-white text-xl font-bold mb-6">Fill in your details</h3>

                {/* Name */}
                <div>
                  <label className="block text-stone-400 text-sm font-medium mb-2">Full Name *</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="w-full bg-stone-700 border border-stone-600 text-white placeholder-stone-500 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-stone-400 text-sm font-medium mb-2">Email *</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="your@email.com"
                        className="w-full bg-stone-700 border border-stone-600 text-white placeholder-stone-500 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-stone-400 text-sm font-medium mb-2">Phone *</label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="+880 1700-000000"
                        className="w-full bg-stone-700 border border-stone-600 text-white placeholder-stone-500 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-stone-400 text-sm font-medium mb-2">Date *</label>
                    <div className="relative">
                      <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                      <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        required
                        min={today}
                        className="w-full bg-stone-700 border border-stone-600 text-white placeholder-stone-500 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors [color-scheme:dark]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-stone-400 text-sm font-medium mb-2">Time *</label>
                    <div className="relative">
                      <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                      <select
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        required
                        className="w-full bg-stone-700 border border-stone-600 text-white rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                      >
                        <option value="" disabled>Select time</option>
                        {timeSlots.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Guests & Occasion */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-stone-400 text-sm font-medium mb-2">Guests *</label>
                    <div className="relative">
                      <Users size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                      <select
                        name="guests"
                        value={form.guests}
                        onChange={handleChange}
                        className="w-full bg-stone-700 border border-stone-600 text-white rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-stone-400 text-sm font-medium mb-2">Occasion</label>
                    <div className="relative">
                      <Gift size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                      <select
                        name="occasion"
                        value={form.occasion}
                        onChange={handleChange}
                        className="w-full bg-stone-700 border border-stone-600 text-white rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                      >
                        {occasions.map((o) => (
                          <option key={o} value={o}>{o || 'Select occasion (optional)'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-stone-400 text-sm font-medium mb-2">Special Requests</label>
                  <div className="relative">
                    <MessageSquare size={16} className="absolute left-3 top-3.5 text-stone-500" />
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Any dietary requirements, allergies, or special setup..."
                      className="w-full bg-stone-700 border border-stone-600 text-white placeholder-stone-500 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors resize-none"
                    />
                  </div>
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl p-4">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/50 text-stone-900 font-bold py-4 rounded-xl text-base transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-amber-500/20"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Confirming Reservation...
                    </>
                  ) : (
                    'Confirm Reservation'
                  )}
                </button>

                <p className="text-stone-600 text-xs text-center">
                  By submitting, you agree to our booking policy. A confirmation will be sent to your email.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
