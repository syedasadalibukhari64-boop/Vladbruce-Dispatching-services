import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

type Page = 'home' | 'about' | 'services' | 'carriers' | 'brokers' | 'how-it-works' | 'blog' | 'faq' | 'contact';

interface FAQProps {
  onNavigate: (page: Page) => void;
}

const faqs = [
  { category: 'General', questions: [
    { q: 'How does your dispatch service work?', a: 'We find loads, negotiate rates, handle broker calls, and manage paperwork. You focus on driving.' },
    { q: 'How quickly can I start?', a: 'Most carriers start receiving loads within 24-48 hours of onboarding.' },
    { q: 'Do you serve all US states?', a: 'Yes, all 48 contiguous states plus select Canadian provinces.' },
    { q: 'Is there a long-term contract?', a: 'No. One week notice to cancel anytime.' },
  ]},
  { category: 'Pricing', questions: [
    { q: 'How much do you charge?', a: 'Flat percentage of gross load — typically 5-10%. No hidden fees.' },
    { q: 'Are there setup fees?', a: 'No setup fees, no monthly minimums, completely transparent.' },
    { q: 'Do you offer fleet discounts?', a: 'Yes. Multi-truck fleets receive reduced rates.' },
  ]},
  { category: 'Equipment & Loads', questions: [
    { q: 'What equipment do you support?', a: 'Dry Van, Reefer, Flatbed, Hotshot, Box Truck, Power Only.' },
    { q: 'Can I specify preferred lanes?', a: 'Yes. We prioritize your preferences during onboarding.' },
    { q: 'Can I decline loads?', a: 'Always. You approve every load before we confirm.' },
  ]},
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`border border-gray-100 rounded-xl overflow-hidden transition-all ${open ? 'shadow-md' : 'hover:border-gray-200'}`}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-4 p-5 text-left bg-white hover:bg-gray-50 transition-colors">
        <span className={`font-semibold text-sm sm:text-base ${open ? 'text-red-600' : 'text-[#0a1628]'}`}>{q}</span>
        <ChevronDown className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform ${open ? 'rotate-180 text-red-500' : ''}`} />
      </button>
      {open && (
        <div className="px-5 pb-5 bg-white">
          <div className="border-t border-gray-100 pt-4 text-gray-600 text-sm leading-relaxed">{a}</div>
        </div>
      )}
    </div>
  );
}

export default function FAQ({ onNavigate }: FAQProps) {
  return (
    <div className="bg-white">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg" alt="Trucking" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060e1c]/97 to-[#0a1628]/80"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">Frequently Asked Questions</h1>
          <p className="text-gray-300 text-lg">Everything you need to know about working with us.</p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {faqs.map((cat) => (
              <div key={cat.category}>
                <h2 className="text-lg font-black text-[#0a1628] mb-4 flex items-center gap-3">
                  <span className="w-8 h-1 bg-red-600 rounded-full"></span>
                  {cat.category}
                </h2>
                <div className="space-y-3">
                  {cat.questions.map((item) => (
                    <FAQItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0a1628]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-white mb-4">Still Have Questions?</h2>
          <p className="text-gray-400 text-lg mb-8">Our team is available 24/7 to help.</p>
          <button onClick={() => onNavigate('contact')} className="bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-xl font-bold transition-colors flex items-center gap-2 mx-auto">
            Contact Us <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
