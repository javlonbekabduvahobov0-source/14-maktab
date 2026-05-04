import { motion } from 'motion/react';
import { Users, BookOpen, Trophy, School } from 'lucide-react';

const stats = [
  { label: 'O\'quvchilar', value: '1500+', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'O\'qituvchilar', value: '120+', icon: School, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { label: 'Yutuqlar', value: '350+', icon: Trophy, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Laboratoriyalar', value: '15+', icon: BookOpen, color: 'text-emerald-600', bg: 'bg-emerald-50' },
];

export default function Stats() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center text-center p-6 rounded-3xl transition-all hover:bg-slate-50 cursor-default"
            >
              <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} mb-4`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</p>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
