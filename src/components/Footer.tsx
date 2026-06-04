import { Link } from 'react-router-dom';
import { Sparkles, Mail, Phone, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#050810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-teal-500 flex items-center justify-center">
                <Sparkles size={16} className="text-white" />
              </div>
              <span className="font-bold text-lg text-white">Design<span className="gradient-text">AI</span></span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Dizaynerlar uchun AI yordamchi. Avtomatik prompt yaratadi va professional rasmlar generatsiya qiladi.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="tel:+998914061358" className="flex items-center gap-2 text-sm text-slate-400 hover:text-sky-400 transition-colors">
                <Phone size={14} />
                +998 91 406 13 58
              </a>
              <a href="mailto:bjamshid966@gmail.com" className="flex items-center gap-2 text-sm text-slate-400 hover:text-sky-400 transition-colors">
                <Mail size={14} />
                Email
              </a>
              <a href="https://t.me/dd_loz" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-slate-400 hover:text-sky-400 transition-colors">
                <Send size={14} />
                Telegram
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Sahifalar</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-sm text-slate-400 hover:text-white transition-colors">Bosh sahifa</Link></li>
              <li><Link to="/dashboard" className="text-sm text-slate-400 hover:text-white transition-colors">Dashboard</Link></li>
              <li><Link to="/pricing" className="text-sm text-slate-400 hover:text-white transition-colors">Narxlar</Link></li>
              <li><Link to="/contact" className="text-sm text-slate-400 hover:text-white transition-colors">Aloqa</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Tariflar</h4>
            <ul className="space-y-3">
              <li className="text-sm text-slate-400">Bepul: kuniga 2 ta</li>
              <li className="text-sm text-slate-400">Pro: $20/oy (cheksiz)</li>
              <li className="text-sm text-slate-400">Yillik: $100/yil (cheksiz)</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">&copy; 2024 DesignAI. Barcha huquqlar himoyalangan.</p>
          <p className="text-sm text-slate-500">Made with AI for designers</p>
        </div>
      </div>
    </footer>
  );
}
