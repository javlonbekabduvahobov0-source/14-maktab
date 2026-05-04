import { motion } from 'motion/react';

const teachers = [
  { name: "Sirojiddin Rahmonov", subject: "Matematika", image: "https://i.pravatar.cc/150?u=1", color: "bg-blue-500" },
  { name: "Feruza Gulyamova", subject: "O'zbek tili", image: "https://i.pravatar.cc/150?u=2", color: "bg-pink-500" },
  { name: "Otabek Mirzaev", subject: "Informatika", image: "https://i.pravatar.cc/150?u=3", color: "bg-indigo-500" },
  { name: "Gulnora Sobirova", subject: "Ingliz tili", image: "https://i.pravatar.cc/150?u=4", color: "bg-emerald-500" },
  { name: "Kamola Karimova", subject: "Tarix", image: "https://i.pravatar.cc/150?u=5", color: "bg-amber-500" },
  { name: "Jasur Qodirov", subject: "Fizika", image: "https://i.pravatar.cc/150?u=6", color: "bg-cyan-500" },
];

export default function Teachers() {
  return (
    <section id="teachers" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4">Bizning jamoa</h2>
          <h3 className="text-4xl font-serif font-bold text-slate-900 leading-tight">
            Tajribali va Fidoyi Ustozlar
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {teachers.map((teacher, idx) => (
            <motion.div
              key={teacher.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center group"
            >
              <div className="relative mb-6 mx-auto w-32 h-32 md:w-36 md:h-36">
                 <div className={`absolute inset-0 ${teacher.color} rounded-[2rem] rotate-6 group-hover:rotate-12 transition-transform duration-500 opacity-20`} />
                 <div className={`absolute inset-0 ${teacher.color} rounded-[2rem] -rotate-6 group-hover:-rotate-12 transition-transform duration-500 opacity-10`} />
                 <img 
                    src={teacher.image} 
                    alt={teacher.name} 
                    className="relative w-full h-full rounded-[2rem] object-cover shadow-lg group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                 />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">{teacher.name}</h4>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{teacher.subject}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
