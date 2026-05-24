import { CheckCircle, Target, Eye, Award, Users, TrendingUp, Globe } from 'lucide-react';

type Page = 'home' | 'about' | 'services' | 'carriers' | 'brokers' | 'how-it-works' | 'blog' | 'faq' | 'contact';

interface AboutProps {
  onNavigate: (page: Page) => void;
}

export default function About({ onNavigate }: AboutProps) {
  return (
    <div className="bg-white">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg" alt="Trucks" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060e1c]/97 to-[#0a1628]/80"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">North America's Trusted Dispatch Partner</h1>
            <p className="text-gray-300 text-lg">Founded by Vlad Bruce with a mission to help carriers earn more.</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src="https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg" alt="Dispatch" className="rounded-2xl shadow-2xl w-full h-96 object-cover" />
            </div>
            <div>
              <div className="bg-red-50 border border-red-100 rounded-2xl p-6 mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-red-600 p-2 rounded-lg"><Target className="w-5 h-5 text-white" /></div>
                  <h3 className="font-black text-[#0a1628] text-xl">Our Mission</h3>
                </div>
                <p className="text-gray-600">Empower carriers by providing world-class dispatch services that maximize profitability and create lasting partnerships.</p>
              </div>
              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-[#0a1628] p-2 rounded-lg"><Eye className="w-5 h-5 text-white" /></div>
                  <h3 className="font-black text-[#0a1628] text-xl">Our Vision</h3>
                </div>
                <p className="text-gray-600">Become the most trusted dispatch company in North America.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[{ value: '10+', label: 'Years Experience', icon: Award }, { value: '500+', label: 'Active Carriers', icon: Users }, { value: '50K+', label: 'Loads Dispatched', icon: TrendingUp }, { value: '48', label: 'States Covered', icon: Globe }].map(({ value, label, icon: Icon }) => (
              <div key={label}>
                <div className="flex justify-center mb-3">
                  <div className="bg-red-600/20 p-3 rounded-xl"><Icon className="w-6 h-6 text-red-400" /></div>
                </div>
                <div className="text-3xl font-black text-white">{value}</div>
                <div className="text-gray-400 text-sm mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-[#0a1628] mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{ title: 'Integrity', desc: 'Honest, transparent communication' }, { title: 'Performance', desc: 'Measured by your success' }, { title: 'Partnership', desc: 'Long-term relationships' }, { title: 'Coverage', desc: 'All 48 states + Canada' }].map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-7 border border-gray-100 hover:border-red-200 text-center">
                <h3 className="font-bold text-[#0a1628] text-lg mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-white mb-4">Ready to Partner with Us?</h2>
          <button onClick={() => onNavigate('carriers')} className="bg-white text-red-600 hover:bg-red-50 px-8 py-4 rounded-xl font-bold transition-colors">
            Register as Carrier
          </button>
        </div>
      </section>
    </div>
  );
}
