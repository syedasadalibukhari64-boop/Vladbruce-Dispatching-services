import { useState } from 'react';
import { CheckCircle, ArrowRight, Loader, Package, Shield, Clock, TrendingUp } from 'lucide-react';
import { supabase } from '../lib/supabase';

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  origin: string;
  destination: string;
  equipment_type: string;
  weight: string;
  description: string;
};

export default function Brokers() {
  const [form, setForm] = useState<FormState>({
    name: '', email: '', phone: '', company: '', origin: '', destination: '', equipment_type: '', weight: '', description: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await supabase.from('quote_requests').insert({
      name: form.name, email: form.email, phone: form.phone, company: form.company,
      origin: form.origin, destination: form.destination, equipment_type: form.equipment_type,
      weight: form.weight, description: form.description,
    });
    setSuccess(true);
    setLoading(false);
  };

  return (
    <div className="bg-white">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg" alt="Warehouse" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060e1c]/97 to-[#0a1628]/80"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">Reliable Carrier Coverage for Every Load</h1>
          <p className="text-gray-300 text-lg max-w-2xl">Connect with a verified carrier network across North America.</p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-black text-[#0a1628] mb-6">Your Trusted Freight Partner</h2>
              <p className="text-gray-500 text-lg mb-8">Access 500+ vetted carriers across all 48 states + Canada.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {['Access 500+ vetted carriers', 'Rapid load coverage — 2 hours', 'Competitive rates', 'Real-time tracking', 'Dedicated manager', 'Complete documentation', 'Emergency capacity', 'Coverage USA & Canada'].map((f) => (
                  <div key={f} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <img src="https://images.pexels.com/photos/4481326/pexels-photo-4481326.jpeg" alt="Logistics" className="rounded-2xl shadow-2xl w-full h-96 object-cover" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-white mb-14 text-center">Shipment Process</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{ step: '01', icon: Package, title: 'Submit Load', desc: 'Share freight requirements' }, { step: '02', icon: Shield, title: 'Matching', desc: 'Verify vetted carriers' }, { step: '03', icon: Clock, title: 'Confirmation', desc: 'Dispatch & tracking' }, { step: '04', icon: TrendingUp, title: 'Delivery', desc: 'POD & documentation' }].map(({ step, icon: Icon, title, desc }) => (
              <div key={step} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                <div className="text-red-500 text-3xl font-black mb-4">{step}</div>
                <div className="bg-red-600/20 p-2 rounded-lg w-fit mb-4"><Icon className="w-5 h-5 text-red-400" /></div>
                <h3 className="text-white font-bold mb-2">{title}</h3>
                <p className="text-gray-400 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-[#0a1628] mb-4">Request Freight Quote</h2>
            <p className="text-gray-500">We respond with availability and rates within 2 hours.</p>
          </div>

          {success ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
              <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-black text-green-800 mb-2">Quote Request Received!</h3>
              <p className="text-green-700">Our team will respond within 2 hours with carrier availability.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Name" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400" />
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400" />
                <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400" />
                <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400" />
                <input type="text" required value={form.origin} onChange={(e) => setForm({ ...form, origin: e.target.value })} placeholder="Origin (City, State)" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400" />
                <input type="text" required value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} placeholder="Destination (City, State)" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400" />
                <select required value={form.equipment_type} onChange={(e) => setForm({ ...form, equipment_type: e.target.value })} className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400">
                  <option value="">Select Equipment Type</option>
                  {['Dry Van', 'Reefer', 'Flatbed', 'Hotshot', 'Box Truck', 'Power Only'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <input type="text" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} placeholder="Weight (e.g., 42,000 lbs)" className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400" />
              </div>
              <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Special requirements..." className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 resize-none mb-6" />
              <button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-500 disabled:bg-gray-300 text-white py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2">
                {loading ? <><Loader className="w-5 h-5 animate-spin" /> Submitting...</> : <>Request Quote <ArrowRight className="w-5 h-5" /></>}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
