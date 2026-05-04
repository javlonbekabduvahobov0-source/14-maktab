import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';

const news = [
  {
    title: "Maktabimizda Navro'z bayrami keng nishonlandi",
    category: "Tadbirlar",
    date: "Mart 21, 2024",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    desc: "O'quvchilar o'rtasida milliy xalq o'yinlari va sumalak sayli tashkil etildi."
  },
  {
    title: "Olimpiada natijalari e'lon qilindi",
    category: "Yutuqlar",
    date: "Fevral 15, 2024",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
    desc: "Matematika fanidan viloyat bosqichida o'quvchilarimiz 1-o'rinni egalladi."
  },
  {
    title: "Yangi sport majmuasi foydalanishga topshirildi",
    category: "Yangi imkoniyatlar",
    date: "Yanvar 10, 2024",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800",
    desc: "Maktab hududida zamonaviy futbol va basketbol maydonlari bitkazildi."
  },
];

export default function News() {
  return (
    <section id="news" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4 text-center md:text-left">Yangiliklar</h2>
            <h3 className="text-4xl font-serif font-bold text-slate-900 leading-tight">
              Maktab hayotidagi so'nggi <br /> voqealar va yangiliklar
            </h3>
          </div>
          <button className="flex items-center gap-2 text-indigo-600 font-bold hover:gap-3 transition-all duration-300">
            Barcha yangiliklar <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {news.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-3xl mb-6 relative">
                 <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                 />
                 <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-900 uppercase tracking-wider">
                    {item.category}
                 </div>
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-sm font-medium mb-3">
                <Calendar className="w-4 h-4" />
                {item.date}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                {item.title}
              </h4>
              <p className="text-slate-600 line-clamp-2">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
