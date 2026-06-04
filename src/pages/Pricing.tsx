import { Link } from 'react-router-dom';
import { Crown, Zap, Star, CheckCircle2, X, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const plans = [
  {
    id: 'free',
    name: 'Bepul',
    price: '$0',
    period: '/oy',
    yearlyPrice: null,
    badge: null,
    highlight: false,
    borderClass: 'border-white/8',
    features: [
      { text: 'Kuniga 2 ta generatsiya', ok: true },
      { text: '7 kun bepul muddat', ok: true },
      { text: 'Asosiy dizayn turlari', ok: true },
      { text: '7 kundan keyin 30 kun blok', ok: false },
      { text: 'Cheksiz generatsiyalar', ok: false },
      { text: 'Yuqori sifat', ok: false },
    ],
    cta: 'Boshlash',
    href: '/auth?mode=signup',
    ctaClass: 'glass glass-hover text-slate-300 hover:text-white border border-white/10',
  },
  {
    id: 'monthly',
    name: 'Pro Oylik',
    price: '$20',
    period: '/oy',
    yearlyPrice: null,
    badge: 'Eng mashhur',
    highlight: true,
    borderClass: 'border-sky-500/30',
    features: [
      { text: 'Cheksiz kunlik generatsiyalar', ok: true },
      { text: 'Barcha dizayn turlari', ok: true },
      { text: 'Yuqori sifat rasmlar', ok: true },
      { text: 'Blok yo\'q', ok: true },
      { text: 'Ustuvor qo\'llab-quvvatlash', ok: true },
      { text: 'Yangi xususiyatlarga erta kirish', ok: true },
    ],
    cta: 'Pro bo\'lish',
    href: '#checkout-monthly',
    ctaClass: 'btn-primary',
  },
  {
    id: 'yearly',
    name: 'Pro Yillik',
    price: '$100',
    period: '/yil',
    yearlyPrice: '$8.33/oy',
    badge: '2 oy bepul',
    highlight: false,
    borderClass: 'border-amber-500/20',
    features: [
      { text: 'Cheksiz kunlik generatsiyalar', ok: true },
      { text: 'Barcha dizayn turlari', ok: true },
      { text: 'Yuqori sifat rasmlar', ok: true },
      { text: 'Blok yo\'q', ok: true },
      { text: 'Ustuvor qo\'llab-quvvatlash', ok: true },
      { text: '2 oylik tejash ($40)', ok: true },
    ],
    cta: 'Yillik olish',
    href: '#checkout-yearly',
    ctaClass: 'btn-amber',
  },
];

const faqs = [
  {
    q: 'Bepul tarif qanday ishlaydi?',
    a: 'Bepul tarifda kuniga 2 ta rasm generatsiya qilishingiz mumkin. 7 kun davomida bepul ishlatganingizdan so\'ng, to\'lov qilmasdan davom etish uchun 30 kun kutishingiz kerak bo\'ladi.',
  },
  {
    q: 'To\'lov qanday amalga oshiriladi?',
    a: 'To\'lovlar xavfsiz Stripe orqali amalga oshiriladi. Visa, MasterCard va boshqa kartalar qabul qilinadi.',
  },
  {
    q: 'Obunani bekor qilish mumkinmi?',
    a: 'Ha, istalgan vaqtda bekor qilishingiz mumkin. Obuna muddate tugaguncha Pro imkoniyatlardan foydalanishda davom etasiz.',
  },
  {
    q: 'Yillik tarifning ustunligi nima?',
    a: 'Yillik tarifda oylik narx $8.33 bo\'ladi, oylik $20 o\'rniga. Bu yiliga $40 tejash demak — 2 oy bepul!',
  },
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-[#050810]">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6">
              <Crown size={14} className="text-amber-400" />
              <span className="text-sm text-slate-300">Narxlar va tariflar</span>
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">
              Siz uchun qulay <span className="gradient-text">tarif</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-xl mx-auto">
              Bepul boshlang. Keyin o'z ehtiyojingizga mos tarif tanlang.
            </p>
          </div>

          {/* Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {plans.map(plan => (
              <div
                key={plan.id}
                className={`rounded-2xl p-7 relative border ${plan.borderClass} ${plan.highlight ? 'bg-gradient-to-b from-sky-500/8 to-teal-500/5' : 'glass'}`}
              >
                {plan.badge && (
                  <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 text-xs font-semibold px-4 py-1.5 rounded-full flex items-center gap-1.5 ${plan.id === 'monthly' ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-white' : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'}`}>
                    <Star size={10} />
                    {plan.badge}
                  </div>
                )}

                <div className="mb-6">
                  <div className="text-sm font-medium text-slate-400 mb-3">{plan.name}</div>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-5xl font-bold text-white">{plan.price}</span>
                    <span className="text-slate-400">{plan.period}</span>
                  </div>
                  {plan.yearlyPrice && (
                    <div className="text-sm text-amber-400">{plan.yearlyPrice}</div>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f.text} className="flex items-center gap-2.5 text-sm">
                      {f.ok ? (
                        <CheckCircle2 size={16} className="text-teal-400 flex-shrink-0" />
                      ) : (
                        <X size={16} className="text-slate-600 flex-shrink-0" />
                      )}
                      <span className={f.ok ? 'text-slate-300' : 'text-slate-600'}>{f.text}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.href}
                  className={`block text-center py-3.5 rounded-xl font-semibold text-sm transition-all ${plan.ctaClass}`}
                  onClick={e => {
                    if (plan.href.startsWith('#checkout')) {
                      e.preventDefault();
                      window.location.href = 'https://bolt.new/setup/stripe';
                    }
                  }}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>

          {/* Comparison note */}
          <div className="glass rounded-2xl p-8 mb-20 border border-white/8">
            <div className="flex items-start gap-4">
              <Zap size={24} className="text-sky-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-white mb-2 text-lg">Nima uchun Pro tarifni tanlash kerak?</h3>
                <p className="text-slate-400 leading-relaxed">
                  Bepul tarif bilan kuniga faqat 2 ta rasm yarata olasiz va 7 kundan keyin hisob 30 kun bloklanadi.
                  Pro tarif bilan esa cheksiz generatsiyalar, yuqori sifat va barcha imkoniyatlar sizniki bo'ladi.
                  Professional dizayner sifatida vaqtingizni tejang.
                </p>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-3xl font-bold text-white text-center mb-10">Ko'p so'raladigan <span className="gradient-text">savollar</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {faqs.map(faq => (
                <div key={faq.q} className="glass rounded-2xl p-6 border border-white/8">
                  <h4 className="font-semibold text-white mb-2 text-sm">{faq.q}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <div className="glass rounded-3xl p-10 border border-white/8 inline-block w-full max-w-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500 to-transparent" />
              <h2 className="text-2xl font-bold text-white mb-3">Hali ishonchsizmi?</h2>
              <p className="text-slate-400 mb-6">Bepul tarif bilan boshlang. Kredit karta shart emas.</p>
              <Link to="/auth?mode=signup" className="btn-primary inline-flex items-center gap-2">
                <Zap size={16} />
                Bepul boshlash
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
