import { useState } from 'react';
import { Phone, Mail, Send, Loader2, CheckCircle2, MessageSquare } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) { setError('Ism va xabar maydoni to\'ldirilishi shart'); return; }
    setError('');
    setLoading(true);

    try {
      // Save to DB
      const { error: dbErr } = await supabase.from('contact_messages').insert({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
      });

      if (dbErr) throw dbErr;

      // Send notification via edge function
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      await fetch(`${supabaseUrl}/functions/v1/send-notification`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseKey}`,
        },
        body: JSON.stringify({ name, email, phone, message }),
      });

      setSent(true);
      setName(''); setEmail(''); setPhone(''); setMessage('');
    } catch {
      setError('Xabar yuborilmadi. Qayta urinib ko\'ring.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050810]">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">Biz bilan <span className="gradient-text">bog'laning</span></h1>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">Savollaringiz bormi? Muammo yuz berdimi? Biz yordam berishga tayyormiz.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-4">
              <div className="glass rounded-2xl p-6 border border-white/8">
                <h2 className="font-semibold text-white mb-5">Bog'lanish usullari</h2>

                <a href="tel:+998914061358" className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all group mb-2">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-sky-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5">Telefon</div>
                    <div className="text-sm font-medium text-white group-hover:text-sky-400 transition-colors">+998 91 406 13 58</div>
                  </div>
                </a>

                <a href="mailto:bjamshid966@gmail.com" className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all group mb-2">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-teal-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5">Email</div>
                    <div className="text-sm font-medium text-white group-hover:text-teal-400 transition-colors">bjamshid966@gmail.com</div>
                  </div>
                </a>

                <a href="https://t.me/dd_loz" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center flex-shrink-0">
                    <Send size={18} className="text-sky-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5">Telegram</div>
                    <div className="text-sm font-medium text-white group-hover:text-sky-400 transition-colors">@dd_loz</div>
                  </div>
                </a>
              </div>

              <div className="glass rounded-2xl p-6 border border-white/8">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare size={16} className="text-sky-400" />
                  <span className="font-semibold text-white text-sm">Tezkor javob</span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Odatda 1-2 soat ichida javob beramiz. Shoshilinch masalalar uchun to'g'ridan-to'g'ri telefon yoki Telegram orqali murojaat qiling.
                </p>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              <div className="glass rounded-2xl p-7 border border-white/8">
                {sent ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 size={32} className="text-teal-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Xabar yuborildi!</h3>
                    <p className="text-slate-400 mb-6">Tez orada javob beramiz. Bizga ishonganingiz uchun rahmat!</p>
                    <button
                      onClick={() => setSent(false)}
                      className="btn-primary text-sm py-2.5 px-6"
                    >
                      Yana xabar yuborish
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-semibold text-white mb-6">Xabar yuborish</h2>

                    {error && (
                      <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl px-4 py-3 mb-5">
                        {error}
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-2">Ism <span className="text-red-400">*</span></label>
                          <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="Sardor Rahimov"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500/50 transition-all text-sm"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-2">Telefon</label>
                          <input
                            type="tel"
                            value={phone}
                            onChange={e => setPhone(e.target.value)}
                            placeholder="+998 90 123 45 67"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500/50 transition-all text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                        <input
                          type="email"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          placeholder="sizning@email.com"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500/50 transition-all text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Xabar <span className="text-red-400">*</span></label>
                        <textarea
                          value={message}
                          onChange={e => setMessage(e.target.value)}
                          placeholder="Sizning savolingiz yoki muammoingiz..."
                          rows={5}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500/50 transition-all text-sm resize-none"
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                      >
                        {loading ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <>
                            <Send size={16} />
                            Xabar yuborish
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
