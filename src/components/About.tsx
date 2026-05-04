import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const benefits = [
  "Zamonaviy o'quv xonalari",
  "Yog'oyli sport zali va maydonchasi",
  "Boy kutubxona foni",
  "AKT xonalari va Wi-Fi",
  "Maksimal xavfsizlik (Kamera nazorati)",
  "Oshxona va issiq ovqat"
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative mb-12 lg:mb-0">
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-8">
                   <img 
                    src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=600" 
                    alt="Classroom" 
                    className="rounded-3xl shadow-lg w-full aspect-[3/4] object-cover"
                    referrerPolicy="no-referrer"
                   />
                </div>
                <div className="space-y-4">
                  <img 
                    src="https://images.unsplash.com/photo-1523050335392-992.jpg?auto=format&fit=crop&q=80&w=600" 
                    alt="Students" 
                    className="rounded-3xl shadow-lg w-full aspect-[3/4] object-cover"
                    referrerPolicy="no-referrer"
                   />
                   <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl">
                      <p className="text-4xl font-bold mb-2">25+</p>
                      <p className="text-sm font-medium opacity-80 uppercase tracking-wider">Yillik Tajriba</p>
                   </div>
                </div>
             </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4">Biz haqimizda</h2>
            <h3 className="text-4xl font-serif font-bold text-slate-900 mb-6 leading-tight">
              O'quvchilar Kelajagini <br /> Biz Bilan Birga Quring
            </h3>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Bizning maktabimiz 1998-yildan buyon faoliyat ko'rsatib kelmoqda. Biz nafaqat darsliklardagi bilimlarni, balki hayotiy tajriba, tanqidiy fikrlash va ijodkorlikni ham shakllantiramiz.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {benefits.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                    <img 
                      src="https://i.pravatar.cc/150?u=director" 
                      alt="Director" 
                      className="w-16 h-16 rounded-full object-cover grayscale"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                        <p className="font-bold text-slate-900 text-lg">Abduvahobov Javlonbek</p>
                        <p className="text-sm text-slate-500 font-medium">Maktab Direktori</p>
                    </div>
                </div>
                <p className="text-slate-600 italic">
                  "Bizning vazifamiz — har bir bolaning ichidagi yashirin qobiliyatni ochish va ularga to'g'ri yo'l ko'rsatishdir."
                </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
