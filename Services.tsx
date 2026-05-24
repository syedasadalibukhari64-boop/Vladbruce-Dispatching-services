import { CheckCircle, ArrowRight } from 'lucide-react';

type Page = 'home' | 'about' | 'services' | 'carriers' | 'brokers' | 'how-it-works' | 'blog' | 'faq' | 'contact';

interface ServicesProps {
  onNavigate: (page: Page) => void;
}

const services = [
  { icon: '🚛', title: 'Load Booking', desc: 'Search all major load boards to find highest-paying loads.', features: ['DAT & Truckstop boards', 'Rate verification', 'Backhaul optimization'] },
  { icon: '💬', title: 'Freight Negotiation', desc: 'Negotiators secure 15-25% above posted rates.', features: ['Market rate analysis', 'Fuel surcharge negotiation', 'Detention pay'] },
  { icon: '🗺️', title: 'Route Planning', desc: 'Strategic routing to minimize deadhead miles.', features: ['Deadhead minimization', 'Fuel-efficient routing', 'Lane analysis'] },
  { icon: '📞', title: 'Broker Communication', desc: 'Full broker relationship management.', features: ['Check calls & updates', 'Problem resolution', 'Reference verification'] },
  { icon: '📄', title: 'Documentation', desc: 'Complete document management.', features: ['Rate confirmations', 'BOL management', 'Invoice reconciliation'] },
  { icon: '🏢', title: 'Fleet Management', desc: 'Multi-truck coordination and support.', features: ['Multi-truck coordination', 'Driver management', 'Performance reporting'] },
  { icon: '💰', title: 'Factoring Assistance', desc: 'Get paid faster with our factoring connections.', features: ['Factoring company vetting', 'Invoice assistance', 'Quick-pay negotiation'] },
  { icon: '🔒', title: 'Safety & Compliance', desc: 'Stay FMCSA and DOT compliant.', features: ['FMCSA monitoring', 'DOT audit prep', 'ELD guidance'] },
  { icon: '🎧', title: '24/7 Support', desc: 'Round-the-clock dispatcher availability.', features: ['24/7 availability', 'Emergency coverage', 'Issue resolution'] },
];

export default function Services({ onNavigate }: ServicesProps) {
  return (
    <div className="bg-white">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg" alt="Freight" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060e1c]/97 to-[#0a1628]/80"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">Full-Service Dispatch Solutions</h1>
          <p className="text-gray-300 text-lg max-w-2xl">End-to-end services designed to maximize your revenue.</p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <div key={s.title} className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-red-200 hover:shadow-xl transition-all">
                <div className="text-4xl mb-5">{s.icon}</div>
                <h3 className="text-[#0a1628] font-black text-xl mb-3">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{s.desc}</p>
                <ul className="space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0a1628]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-white mb-4">Simple, Flat-Rate Pricing</h2>
          <p className="text-gray-400 text-lg mb-8">No hidden fees. Flat percentage of load. No contracts.</p>
          <button onClick={() => onNavigate('contact')} className="bg-red-600 hover:bg-red-500 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all flex items-center gap-2 mx-auto">
            Get a Quote <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
