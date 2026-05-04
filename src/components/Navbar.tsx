import { motion } from 'motion/react';
import { Menu, X, BookOpen } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { name: 'Bosh sahifa', href: '#home' },
  { name: 'Maktab haqida', href: '#about' },
  { name: 'O\'qituvchilar', href: '#teachers' },
  { name: 'Yangiliklar', href: '#news' },
  { name: 'Galereya', href: '#gallery' },
  { name: 'Aloqa', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <BookOpen className="text-white w-6 h-6" />
            </div>
            <span className="font-serif font-bold text-xl tracking-tight text-indigo-900">14-MAKTAB</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
              Bog'lanish
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 p-2"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-slate-600 hover:text-indigo-600"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-indigo-600 text-white px-5 py-3 rounded-xl text-center font-semibold shadow-lg shadow-indigo-200">
            Bog'lanish
          </button>
        </motion.div>
      )}
    </nav>
  );
}
