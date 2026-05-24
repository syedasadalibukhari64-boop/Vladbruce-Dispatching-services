import { useState } from 'react';
import { CheckCircle, ArrowRight, Loader } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Page = 'home' | 'about' | 'services' | 'carriers' | 'brokers' | 'how-it-works' | 'blog' | 'faq' | 'contact';

interface CarriersProps {
  onNavigate: (page: Page) => void;
}

const equipmentTypes = ['Dry Van', 'Reefer', 'Flatbed', 'Hotshot', 'Box Truck', 'Power Only'];

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  mc_number: string;
  dot_number: string;
  equipment_types: string[];
  truck_count: string;
  state: string;
};

export default function Carriers({ onNavigate }: CarriersProps) {
  const [form, setForm] = useState<FormState>({
    name: '', email: '', phone: '', company: '', mc_number: '', dot_number: '', equipment_types: [], truck_count: '1', state: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const toggleEquipment = (type: string) => {
    setForm((prev) => ({
      ...prev,
      equipment_types: prev.equipment_types.includes(type) ? prev.equipment_types.filter((t) => t !== type) : [...prev.equipment_types, type],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await supabase.from('carrier_registrations').insert({
      name: form.name, email: form.email, phone: form.phone, company: form.company,
      mc_number: form.mc_number, dot_number: form.dot_number, equipment_types: form.equipment_types,
      truck_count: parseInt(form.truck_count) || 1, state: form.state,
    });
    setSuccess(true);
    setLoading(false);
  };

  return (
    <div className="bg-white">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg" alt="Carriers" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060e1c]/97 to-[#0a1628]/80"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">Stop Chasing Loads. Start Earning More.</h1>
          <p className="text-gray-300 text-lg max-w-2xl">Let us handle the business side while you focus on driving.</p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-[#0a1628] mb-12 text-center">Carrier Benefits</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '💵', title: 'Higher Rates', desc: '15-25% above market rates' },
              { icon: '⏰', title: 'Save Time', desc: 'We find loads for you' },
              { icon: '📞', title: 'No Broker Calls', desc: 'We handle all communication' },
              { icon: '📄', title: 'Paperwork Done', desc: 'Documentation handled' },
              { icon: '💰', title: 'Faster Pay', desc: 'Factoring assistance' },
              { icon: '🛡️', title: 'Compliance Support', desc: 'Stay DOT compliant' },
            ].map((b) => (
              <div key={b.title} className="bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-4">{b.icon}</div>
                <h3 className="font-bold text-[#0a1628] text-lg mb-2">{b.title}</h3>
                <p className="text-gray-500 text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-[#0a1628] mb-10">Equipment Types We Support</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: 'Dry Van', icon: '🚛' },
              { name: 'Reefer', icon: '❄️' },
              { name: 'Flatbed', icon: '🔧' },
              { name: 'Hotshot', icon: '⚡' },
              { name: 'Box Truck', icon: '📦' },
              { name: 'Power Only', icon: '🔌' },
            ].map((eq) => (
              <div key={eq.name} className="bg-gray-50 border border-gray-100 rounded-2xl p-5 text-center hover:border-red-200 hover:bg-red-50 transition-all">
                <div className="text-3xl mb-3">{eq.icon}</div>
                <div className="font-semibold text-[#0a1628] text-sm">{eq.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-[#0a1628] mb-4">Carrier Registration</h2>
            <p className="text-gray-500">A dispatcher will contact you within 24 hours.</p>
          </div>

          {success ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
              <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-black text-green-800 mb-2">Registration Submitted!</h3>
              <p className="text-green-700">A dispatcher will reach out within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full Name" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100" />
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100" />
                <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100" />
                <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company Name" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100" />
                <input type="text" value={form.mc_number} onChange={(e) => setForm({ ...form, mc_number: e.target.value })} placeholder="MC Number" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100" />
                <input type="text" value={form.dot_number} onChange={(e) => setForm({ ...form, dot_number: e.target.value })} placeholder="DOT Number" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100" />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Equipment Types</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {equipmentTypes.map((type) => (
                    <label key={type} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${form.equipment_types.includes(type) ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}>
                      <input type="checkbox" className="hidden" checked={form.equipment_types.includes(type)} onChange={() => toggleEquipment(type)} />
                      <div className={`w-4 h-4 rounded border flex-shrink-0 ${form.equipment_types.includes(type) ? 'bg-red-600 border-red-600' : 'border-gray-300'}`}></div>
                      <span className="text-sm font-medium">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button type="submit" disabled={loading || form.equipment_types.length === 0} className="w-full bg-red-600 hover:bg-red-500 disabled:bg-gray-300 text-white py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2">
                {loading ? <><Loader className="w-5 h-5 animate-spin" /> Submitting...</> : <>Submit Registration <ArrowRight className="w-5 h-5" /></>}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
