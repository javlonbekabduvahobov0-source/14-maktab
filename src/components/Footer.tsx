import { BookOpen, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <BookOpen className="text-white w-6 h-6" />
              </div>
              <span className="font-serif font-bold text-xl tracking-tight text-indigo-900 uppercase">14-MAKTAB</span>
            </div>
            <p className="text-slate-500 leading-relaxed text-sm mb-6">
              Bilim — bu kuch. Biz o'quvchilarimizga nafaqat darsliklardagi bilimlarni, balki kelajak sirlarini ham o'rgatamiz.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Tezkor havolalar</h4>
            <ul className="space-y-4 text-sm font-medium text-slate-500">
              <li><a href="#home" className="hover:text-indigo-600 transition-colors">Bosh sahifa</a></li>
              <li><a href="#about" className="hover:text-indigo-600 transition-colors">Maktab haqida</a></li>
              <li><a href="#teachers" className="hover:text-indigo-600 transition-colors">O'qituvchilar</a></li>
              <li><a href="#news" className="hover:text-indigo-600 transition-colors">Yangiliklar</a></li>
              <li><a href="#gallery" className="hover:text-indigo-600 transition-colors">Galereya</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">O'quvchilar uchun</h4>
            <ul className="space-y-4 text-sm font-medium text-slate-500">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Dars jadvali</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Elektron kundalik</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">To'garaklar</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Kutubxona</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Ma'naviyat soati</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Habarnoma</h4>
            <p className="text-sm text-slate-500 mb-6">
              So'nggi yangiliklardan habardor bo'lish uchun obuna bo'ling.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Emailingiz"
                className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all">
                OK
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-400 font-medium">
            &copy; {new Date().getFullYear()} 14-Maktab. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </footer>
  );
}
