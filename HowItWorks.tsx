import { ArrowRight, CheckCircle } from 'lucide-react';

type Page = 'home' | 'about' | 'services' | 'carriers' | 'brokers' | 'how-it-works' | 'blog' | 'faq' | 'contact';

interface HowItWorksProps {
  onNavigate: (page: Page) => void;
}

export default function HowItWorks({ onNavigate }: HowItWorksProps) {
  return (
    <div className="bg-white">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/3806249/pexels-photo-3806249.jpeg" alt="Highway" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060e1c]/97 to-[#0a1628]/80"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">Simple Process, Maximum Results</h1>
          <p className="text-gray-300 text-lg">Get started in 24 hours with your first dispatched load.</p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {[
              { step: '01', title: 'Register & Onboard', desc: 'Complete registration with MC/DOT info. Takes 10 minutes.', details: ['Submit carrier packet', 'Complete onboarding call', 'Set preferred lanes', 'Integrate ELD if desired'], image: 'https://images.pexels.com/photos/1051075/pexels-photo-1051075.jpeg' },
              { step: '02', title: 'Submit Truck Details', desc: 'Tell us location, availability, equipment, and preferences.', details: ['Current location', 'Available date/time', 'Equipment specs', 'Preferred lanes'], image: 'https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg' },
              { step: '03', title: 'We Find Your Load', desc: 'Dispatchers search all load boards for best-paying loads.', details: ['Load board monitoring', 'Broker network search', 'Rate verification', 'Multiple options'], image: 'https://images.pexels.com/photos/4481326/pexels-photo-4481326.jpeg' },
              { step: '04', title: 'Dispatch & Support', desc: 'We handle brokers, documentation, and problem-solving.', details: ['Rate confirmation', 'Check-in calls handled', 'Problem resolution', '24/7 support'], image: 'https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg' },
              { step: '05', title: 'Delivery & Payment', desc: 'Get paid quickly with factoring assistance.', details: ['POD collection', 'Invoice submission', 'Factoring coordination', 'Payment follow-up'], image: 'https://images.pexels.com/photos/3806249/pexels-photo-3806249.jpeg' },
            ].map((s, idx) => (
              <div key={s.step} className={`grid lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={idx % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="text-red-600 font-black text-6xl opacity-20 mb-2">{s.step}</div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#0a1628] mb-4">{s.title}</h2>
                  <p className="text-gray-500 text-lg mb-6">{s.desc}</p>
                  <div className="space-y-3">
                    {s.details.map((d) => (
                      <div key={d} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={idx % 2 === 1 ? 'lg:order-1' : ''}>
                  <img src={s.image} alt={s.title} className="rounded-2xl shadow-2xl w-full h-72 object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-white mb-4">Ready to Get Started?</h2>
          <button onClick={() => onNavigate('carriers')} className="bg-white text-red-600 hover:bg-red-50 px-10 py-4 rounded-xl font-bold text-lg transition-colors flex items-center gap-2 mx-auto">
            Start Registration <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
