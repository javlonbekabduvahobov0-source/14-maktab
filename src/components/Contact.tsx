import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-600/10 -skew-x-12 transform translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-4">Aloqa</h2>
            <h3 className="text-4xl font-serif font-bold mb-8">Biz bilan bog'laning</h3>
            <p className="text-slate-400 mb-12 text-lg">
              Savollaringiz bormi? Mutaxassislarimiz sizga yordam berishga doim tayyor. Quyidagi ma'lumotlar orqali bizga murojaat qiling.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                  <MapPin className="text-indigo-400 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Manzil</p>
                  <p className="text-lg font-medium">Toshkent shahri, Yunusobod tumani, 14-mavze</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                  <Phone className="text-indigo-400 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Telefon</p>
                  <p className="text-lg font-medium">+998 (71) 234-56-78</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                  <Mail className="text-indigo-400 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Email</p>
                  <p className="text-lg font-medium">info@14-maktab.uz</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-indigo-900/20 text-slate-900"
          >
            <h4 className="text-2xl font-bold mb-6">Xabar yuboring</h4>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase">Ismingiz</label>
                  <input 
                    type="text" 
                    placeholder="Ali Valiyev"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase">Telefon raqam</label>
                  <input 
                    type="text" 
                    placeholder="+998 90 123 45 67"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase">Xabar mavzusi</label>
                <input 
                  type="text" 
                  placeholder="Mavzu"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase">Xabaringiz</label>
                <textarea 
                  rows={4}
                  placeholder="Xabaringizni bu yerga yozing..."
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-indigo-100"
              >
                Yuborish
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
