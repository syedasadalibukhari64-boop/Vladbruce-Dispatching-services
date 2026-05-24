import { ArrowRight, CheckCircle, Star, TrendingUp, Shield, Clock, Users, Package, MapPin } from 'lucide-react';

type Page = 'home' | 'about' | 'services' | 'carriers' | 'brokers' | 'how-it-works' | 'blog' | 'faq' | 'contact';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const stats = [
  { value: '500+', label: 'Active Carriers', icon: Users },
  { value: '50K+', label: 'Loads Completed', icon: Package },
  { value: '48', label: 'States Covered', icon: MapPin },
  { value: '24/7', label: 'Dispatch Support', icon: Clock },
];

const services = [
  { icon: '🚛', title: 'Load Booking', desc: 'We find the best paying loads for your truck.' },
  { icon: '📋', title: 'Freight Negotiation', desc: 'Expert rate negotiation with brokers.' },
  { icon: '🗺️', title: 'Route Planning', desc: 'Strategic routing to maximize earnings.' },
  { icon: '📞', title: 'Broker Communication', desc: 'We handle all broker communications.' },
  { icon: '📄', title: 'Documentation', desc: 'BOL and paperwork handled professionally.' },
  { icon: '🔒', title: 'Safety & Compliance', desc: 'Stay compliant with regulations.' },
];

const testimonials = [
  { name: 'Michael T.', role: 'Owner-Operator, Texas', text: 'Revenue increased by 40% in three months.', rating: 5, equipment: 'Dry Van' },
  { name: 'Sarah K.', role: 'Fleet Owner, Ohio', text: 'Best dispatching decision I\'ve made.', rating: 5, equipment: 'Reefer' },
  { name: 'James R.', role: 'Independent Driver, CA', text: 'Consistent loads and great rates.', rating: 5, equipment: 'Flatbed' },
];

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="bg-white">
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg" alt="Trucking" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060e1c]/95 via-[#0a1628]/85 to-[#0a1628]/50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-600/40 text-red-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              Trusted by 500+ carriers across North America
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              Reliable Truck Dispatch Services Across the <span className="text-red-500">USA & Canada</span>
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed mb-10">We help carriers maximize profits, connect brokers with solutions, and provide dependable freight support for businesses across North America.</p>

            <div className="flex flex-wrap gap-4">
              <button onClick={() => onNavigate('carriers')} className="bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center gap-2">
                Get Started <ArrowRight className="w-5 h-5" />
              </button>
              <button onClick={() => onNavigate('contact')} className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-xl font-bold">
                Request a Quote
              </button>
              <button onClick={() => onNavigate('carriers')} className="border border-red-500/50 text-red-400 px-8 py-4 rounded-xl font-bold">
                Become a Partner
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0a1628] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="bg-red-600/20 p-3 rounded-xl"><Icon className="w-6 h-6 text-red-400" /></div>
                </div>
                <div className="text-3xl font-black text-white">{value}</div>
                <div className="text-gray-400 text-sm mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-[#0a1628] mb-4">Complete Dispatch Solutions</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">We handle every aspect of your operations.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.title} className="bg-white rounded-2xl p-7 border border-gray-100 hover:border-red-200 hover:shadow-xl transition-all">
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="text-[#0a1628] font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#0a1628] mb-6">Why Choose Us</h2>
              <p className="text-gray-500 text-lg mb-8">We maximize your revenue while you focus on driving.</p>
              <div className="space-y-4">
                {['Higher rates through negotiation', 'No more chasing brokers', 'Dedicated dispatcher', 'All 48 states + Canada', 'Real-time tracking', 'Flat-fee pricing'].map((b) => (
                  <div key={b} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <img src="https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg" alt="Truck" className="rounded-2xl shadow-2xl w-full h-96 object-cover" />
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-white mb-4">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[{ step: '01', title: 'Register', desc: 'Sign up in minutes' }, { step: '02', title: 'Submit Details', desc: 'Share your truck' }, { step: '03', title: 'Get Matched', desc: 'We find top loads' }, { step: '04', title: 'Dispatch', desc: 'We handle calls' }, { step: '05', title: 'Deliver', desc: 'You earn' }].map((item) => (
              <div key={item.step} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                <div className="text-red-500 text-4xl font-black mb-3">{item.step}</div>
                <div className="text-white font-bold mb-1">{item.title}</div>
                <div className="text-gray-400 text-sm">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-[#0a1628] mb-4">What Our Partners Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                <div className="flex mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-[#0a1628]">{t.name}</div>
                    <div className="text-gray-500 text-sm">{t.role}</div>
                  </div>
                  <div className="bg-red-50 text-red-600 text-xs font-semibold px-3 py-1 rounded-full">{t.equipment}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-[#0a1628] mb-6">We Work with All Equipment Types</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[{ name: 'Dry Van', icon: '🚛' }, { name: 'Reefer', icon: '❄️' }, { name: 'Flatbed', icon: '🔧' }, { name: 'Hotshot', icon: '⚡' }, { name: 'Box Truck', icon: '📦' }, { name: 'Power Only', icon: '🔌' }].map((eq) => (
              <div key={eq.name} className="bg-gray-50 border border-gray-100 rounded-2xl p-5 text-center hover:border-red-200 hover:bg-red-50 transition-all">
                <div className="text-3xl mb-3">{eq.icon}</div>
                <div className="font-semibold text-[#0a1628] text-sm">{eq.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/3806249/pexels-photo-3806249.jpeg" alt="Highway" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060e1c]/97 to-[#0a1628]/90"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">Let's Maximize Your Revenue</h2>
          <p className="text-gray-300 text-lg mb-10">No contracts, cancel anytime.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => onNavigate('carriers')} className="bg-red-600 hover:bg-red-500 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all flex items-center gap-2">
              Register as Carrier <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
