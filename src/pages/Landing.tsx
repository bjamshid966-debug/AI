import { Link } from 'react-router-dom';
import { Sparkles, Wand2, Zap, Shield, Star, ArrowRight, CheckCircle2, Image, Layers, Palette } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  {
    icon: Wand2,
    title: 'Avtomatik Prompt Yaratish',
    desc: 'Oddiy tavsif yozsangiz, AI avtomatik ravishda batafsil, professional prompt yaratadi.',
    color: 'from-sky-500/20 to-teal-500/20',
    border: 'border-sky-500/20',
    iconColor: 'text-sky-400',
  },
  {
    icon: Image,
    title: 'AI Rasm Generatsiyasi',
    desc: 'Yuqori sifatli, professional dizayn rasmlari bir necha soniyada yaratiladi.',
    color: 'from-teal-500/20 to-emerald-500/20',
    border: 'border-teal-500/20',
    iconColor: 'text-teal-400',
  },
  {
    icon: Layers,
    title: 'Ko\'p Dizayn Turlari',
    desc: 'Logo, banner, ijtimoiy tarmoq postlari, veb dizayn va boshqalar uchun optimallashtirilgan.',
    color: 'from-amber-500/20 to-orange-500/20',
    border: 'border-amber-500/20',
    iconColor: 'text-amber-400',
  },
  {
    icon: Palette,
    title: 'Professional Natija',
    desc: 'Komanda ishlatadigan darajadagi sifatli rasmlar faqat bir xizmat orqali.',
    color: 'from-rose-500/20 to-pink-500/20',
    border: 'border-rose-500/20',
    iconColor: 'text-rose-400',
  },
];

const steps = [
  { num: '01', title: 'Tavsif yozing', desc: 'Oddiy so\'zlar bilan dizayningizni tasvirlang. Masalan: "Kofe do\'koni uchun logo"' },
  { num: '02', title: 'AI prompt yaratadi', desc: 'Tizim avtomatik batafsil professional promptga aylantiradi' },
  { num: '03', title: 'Rasm oling', desc: 'Sekundlar ichida tayyor dizayn rasmi generatsiya qilinadi' },
];

const plans = [
  { name: 'Bepul', price: '$0', period: '/oy', features: ['Kuniga 2 ta generatsiya', 'Asosiy dizayn turlari', '7 kun bepul ishlash'], cta: 'Boshlash', href: '/auth?mode=signup', highlight: false },
  { name: 'Pro', price: '$20', period: '/oy', features: ['Cheksiz generatsiyalar', 'Barcha dizayn turlari', 'Yuqori sifat', 'Ustuvor qo\'llab-quvvatlash'], cta: 'Pro bo\'lish', href: '/pricing', highlight: true },
  { name: 'Yillik', price: '$100', period: '/yil', features: ['Cheksiz generatsiyalar', 'Barcha pro imkoniyatlar', '2 oylik tejash', 'Eng arzon taklif'], cta: 'Yillik obuna', href: '/pricing', highlight: false },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#050810]">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 dot-grid opacity-40" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 fade-in">
            <Sparkles size={14} className="text-sky-400" />
            <span className="text-sm text-slate-300 font-medium">Dizaynerlar uchun AI yordamchi</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 fade-in">
            AI bilan professional<br />
            <span className="gradient-text">dizayn yarating</span>
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed fade-in">
            Oddiy tavsif yozing — AI avtomatik prompt yaratadi va professional rasmlar generatsiya qiladi. Dizaynerlar uchun eng kuchli vosita.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 fade-in">
            <Link to="/auth?mode=signup" className="btn-primary flex items-center gap-2 text-base px-8 py-3.5">
              <Zap size={18} />
              Bepul boshlash
            </Link>
            <Link to="/pricing" className="flex items-center gap-2 text-base text-slate-300 hover:text-white transition-colors px-6 py-3.5 glass rounded-xl glass-hover">
              Narxlarni ko'rish
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Demo image placeholder */}
          <div className="relative max-w-3xl mx-auto">
            <div className="glass rounded-2xl p-1 glow-blue">
              <div className="bg-[#0a1120] rounded-xl overflow-hidden">
                <div className="border-b border-white/5 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  </div>
                  <div className="mx-auto text-xs text-slate-500 font-mono">DesignAI Dashboard</div>
                </div>
                <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2 space-y-4">
                    <div className="glass rounded-xl p-4">
                      <div className="text-xs text-slate-500 mb-2">Dizayn tavsifi</div>
                      <div className="text-sm text-slate-300 font-medium">"Zamonaviy kofe do'koni uchun logo"</div>
                    </div>
                    <div className="glass rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Wand2 size={12} className="text-sky-400" />
                        <div className="text-xs text-sky-400">AI prompt yaratdi</div>
                      </div>
                      <div className="text-xs text-slate-400 leading-relaxed">
                        "Professional coffee shop logo design, minimalist modern style, warm brown and cream palette, bold clean typography..."
                      </div>
                    </div>
                    <div className="btn-primary text-sm flex items-center justify-center gap-2 w-full py-3">
                      <Sparkles size={14} />
                      Rasm Yaratish
                    </div>
                  </div>
                  <div className="space-y-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="aspect-square rounded-xl shimmer" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Nima uchun <span className="gradient-text">DesignAI</span>?</h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">Dizayn jarayonini tezlashtiring va sifatni oshiring</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className={`glass glass-hover rounded-2xl p-6 border ${f.border}`}>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4`}>
                  <f.icon size={20} className={f.iconColor} />
                </div>
                <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Qanday <span className="gradient-text">ishlaydi</span>?</h2>
            <p className="text-slate-400 text-lg">3 oddiy qadam bilan professional dizayn</p>
          </div>
          <div className="space-y-6">
            {steps.map((s, i) => (
              <div key={s.num} className="flex items-start gap-6 glass glass-hover rounded-2xl p-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500/20 to-teal-500/20 border border-sky-500/20 flex items-center justify-center">
                  <span className="text-sky-400 font-bold text-sm">{s.num}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-white text-lg mb-1">{s.title}</h3>
                  <p className="text-slate-400">{s.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden sm:flex flex-shrink-0 ml-auto items-center">
                    <ArrowRight size={18} className="text-slate-600" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4"><span className="gradient-text">Narxlar</span></h2>
            <p className="text-slate-400 text-lg">Har qanday byudjet uchun qulay tariflar</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div key={plan.name} className={`rounded-2xl p-6 relative ${plan.highlight ? 'bg-gradient-to-b from-sky-500/10 to-teal-500/10 border border-sky-500/30 glow-blue' : 'glass border border-white/8'}`}>
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="bg-gradient-to-r from-sky-500 to-teal-500 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                      <Star size={10} />
                      Eng mashhur
                    </div>
                  </div>
                )}
                <div className="mb-6">
                  <div className="text-slate-400 text-sm font-medium mb-2">{plan.name}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-slate-400 text-sm">{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle2 size={15} className="text-teal-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to={plan.href} className={`block text-center font-semibold text-sm py-3 rounded-xl transition-all ${plan.highlight ? 'btn-primary' : 'glass glass-hover text-slate-300 hover:text-white'}`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="glass rounded-3xl p-12 border border-white/8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-teal-500 to-sky-500" />
            <Shield size={40} className="text-sky-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Hoziroq boshlang</h2>
            <p className="text-slate-400 mb-8">Ro'yxatdan o'ting va kuniga 2 ta bepul generatsiya oling. Kredit karta shart emas.</p>
            <Link to="/auth?mode=signup" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-3.5">
              <Zap size={18} />
              Bepul boshlash
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
