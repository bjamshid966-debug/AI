import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles, Wand2, Download, Crown, AlertTriangle,
  Clock, Loader2, LayoutGrid, Image as ImageIcon, Lock,
  ChevronRight, RefreshCw, Copy, Check
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import type { Generation } from '../lib/supabase';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const DESIGN_TYPES = [
  { id: 'logo', label: 'Logo', desc: 'Brend uchun professional logo' },
  { id: 'banner', label: 'Banner', desc: 'Veb yoki ijtimoiy tarmoq banneri' },
  { id: 'social', label: 'Ijtimoiy post', desc: 'Instagram, Facebook uchun post' },
  { id: 'flyer', label: 'Flyer', desc: 'Reklama flayeri' },
  { id: 'icon', label: 'Icon', desc: 'App yoki veb icon' },
  { id: 'illustration', label: 'Illustratsiya', desc: 'Kreativ illustratsiya' },
  { id: 'poster', label: 'Poster', desc: 'Event yoki reklama posteri' },
  { id: 'general', label: 'Umumiy', desc: 'Har qanday dizayn' },
];

const FREE_DAILY_LIMIT = 2;
const FREE_DAYS_LIMIT = 7;
const BLOCK_DAYS = 30;

export default function Dashboard() {
  const { user, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();

  const [description, setDescription] = useState('');
  const [designType, setDesignType] = useState('general');
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');
  const [generations, setGenerations] = useState<Generation[]>([]);
  const [todayCount, setTodayCount] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const [activeGeneration, setActiveGeneration] = useState<Generation | null>(null);
  const [loadingHistory, setLoadingHistory] = useState(true);

  useEffect(() => {
    if (!user) { navigate('/auth?mode=login'); return; }
    loadData();
  }, [user]);

  const loadData = useCallback(async () => {
    if (!user) return;
    setLoadingHistory(true);
    const today = new Date().toISOString().split('T')[0];

    const [{ data: gens }, { data: usage }] = await Promise.all([
      supabase.from('generations').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(20),
      supabase.from('daily_usage').select('*').eq('user_id', user.id).eq('usage_date', today).maybeSingle(),
    ]);

    setGenerations(gens ?? []);
    setTodayCount(usage?.count ?? 0);
    setLoadingHistory(false);
  }, [user]);

  const isBlocked = () => {
    if (!profile) return false;
    if (profile.subscription_plan !== 'free') return false;
    if (!profile.blocked_until) return false;
    return new Date(profile.blocked_until) > new Date();
  };

  const isPremium = () => {
    if (!profile) return false;
    if (profile.subscription_plan === 'free') return false;
    if (!profile.subscription_expires_at) return false;
    return new Date(profile.subscription_expires_at) > new Date();
  };

  const canGenerate = () => {
    if (isBlocked()) return false;
    if (isPremium()) return true;
    return todayCount < FREE_DAILY_LIMIT;
  };

  const getDaysUsed = () => {
    if (!profile?.first_usage_at) return 0;
    const diff = Date.now() - new Date(profile.first_usage_at).getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  };

  const getBlockedUntil = () => {
    if (!profile?.blocked_until) return '';
    return new Date(profile.blocked_until).toLocaleDateString('uz-UZ');
  };

  const handleGenerate = async () => {
    if (!description.trim()) { setError('Dizayn tavsifini kiriting'); return; }
    if (!canGenerate()) return;
    setError('');
    setGenerating(true);

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { navigate('/auth?mode=login'); return; }

      const response = await fetch(`${supabaseUrl}/functions/v1/generate-image`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseKey}`,
          'X-User-Token': session.access_token,
        },
        body: JSON.stringify({ description, designType }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.code === 'BLOCKED') {
          await refreshProfile();
          setError('');
        } else {
          setError(data.error ?? 'Xatolik yuz berdi. Qayta urinib ko\'ring.');
        }
        return;
      }

      await loadData();
      await refreshProfile();
      if (data.generation) setActiveGeneration(data.generation);
    } catch {
      setError('Serverga ulanib bo\'lmadi. Internet aloqasini tekshiring.');
    } finally {
      setGenerating(false);
    }
  };

  const copyPrompt = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const downloadImage = (url: string, name: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.target = '_blank';
    a.click();
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#050810]">
      <Navbar />

      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

          {/* Header row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-white">
                Salom, <span className="gradient-text">{profile?.full_name?.split(' ')[0] ?? 'Dizayner'}</span>!
              </h1>
              <p className="text-slate-400 text-sm mt-1">AI yordamida professional dizaynlar yarating</p>
            </div>
            <div className="flex items-center gap-3">
              {isPremium() ? (
                <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm px-4 py-2 rounded-xl">
                  <Crown size={14} />
                  <span className="font-medium">Pro Foydalanuvchi</span>
                </div>
              ) : (
                <Link to="/pricing" className="btn-amber flex items-center gap-2 text-sm py-2">
                  <Crown size={14} />
                  Pro bo'lish
                </Link>
              )}
            </div>
          </div>

          {/* Blocked banner */}
          {isBlocked() && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-5 mb-6 flex items-start gap-4">
              <Lock size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-semibold text-red-400 mb-1">Hisob {getBlockedUntil()} gacha bloklangan</div>
                <p className="text-slate-400 text-sm mb-3">
                  7 kun bepul foydalandingiz. Cheksiz generatsiya uchun Pro tarifga o'ting.
                </p>
                <Link to="/pricing" className="btn-amber inline-flex items-center gap-2 text-sm py-2">
                  <Crown size={14} />
                  Pro bo'lish — $20/oy
                </Link>
              </div>
            </div>
          )}

          {/* Free limit warning */}
          {!isBlocked() && !isPremium() && todayCount >= FREE_DAILY_LIMIT && (
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5 mb-6 flex items-start gap-4">
              <AlertTriangle size={20} className="text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-semibold text-amber-400 mb-1">Bugungi limit tugadi</div>
                <p className="text-slate-400 text-sm mb-3">
                  Kuniga 2 ta bepul generatsiya. Ertaga qayta keling yoki Pro tarifga o'ting.
                </p>
                <Link to="/pricing" className="btn-primary inline-flex items-center gap-2 text-sm py-2">
                  <Crown size={14} />
                  Cheksiz generatsiya — $20/oy
                </Link>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Generator */}
            <div className="lg:col-span-2 space-y-4">
              {/* Stats */}
              {!isPremium() && !isBlocked() && (
                <div className="grid grid-cols-3 gap-3">
                  <div className="glass rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-white">{todayCount}</div>
                    <div className="text-xs text-slate-400 mt-1">Bugun ishlatildi</div>
                  </div>
                  <div className="glass rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-teal-400">{FREE_DAILY_LIMIT - todayCount}</div>
                    <div className="text-xs text-slate-400 mt-1">Qolgan bugun</div>
                  </div>
                  <div className="glass rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-amber-400">{Math.max(0, FREE_DAYS_LIMIT - getDaysUsed())}</div>
                    <div className="text-xs text-slate-400 mt-1">Bepul kun qoldi</div>
                  </div>
                </div>
              )}

              {/* Generator form */}
              <div className="glass rounded-2xl p-6 border border-white/8">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500/20 to-teal-500/20 flex items-center justify-center">
                    <Wand2 size={16} className="text-sky-400" />
                  </div>
                  <h2 className="font-semibold text-white">Dizayn yaratish</h2>
                </div>

                {/* Design type */}
                <div className="mb-5">
                  <label className="block text-sm font-medium text-slate-300 mb-3">Dizayn turi</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {DESIGN_TYPES.map(t => (
                      <button
                        key={t.id}
                        onClick={() => setDesignType(t.id)}
                        className={`text-left p-2.5 rounded-xl border text-xs font-medium transition-all ${designType === t.id ? 'bg-sky-500/20 border-sky-500/40 text-sky-300' : 'border-white/8 text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/5'}`}
                      >
                        <div className="font-semibold">{t.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="mb-5">
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Dizayn tavsifi
                    <span className="text-slate-500 font-normal ml-2 text-xs">— AI promptni avtomatik yaratadi</span>
                  </label>
                  <textarea
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    placeholder={`Masalan: "Zamonaviy kofe do'koni uchun minimalist logo, qo'ngir va krem ranglar"`}
                    rows={3}
                    disabled={!canGenerate() || generating}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500/50 transition-all text-sm resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl px-4 py-3 mb-4">
                    {error}
                  </div>
                )}

                <button
                  onClick={handleGenerate}
                  disabled={!canGenerate() || generating || !description.trim()}
                  className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {generating ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      AI rasm yaratyapti...
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} />
                      Rasm Yaratish
                    </>
                  )}
                </button>

                {generating && (
                  <div className="mt-4 text-center">
                    <p className="text-xs text-slate-500">AI prompt yaratyapti va rasm generatsiya qilyapti...</p>
                    <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-sky-500 to-teal-500 rounded-full animate-pulse w-3/4" />
                    </div>
                  </div>
                )}
              </div>

              {/* Active generation result */}
              {activeGeneration && (
                <div className="glass rounded-2xl p-6 border border-sky-500/20 bg-sky-500/5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Sparkles size={16} className="text-sky-400" />
                      <span className="font-semibold text-white text-sm">Yaratilgan dizayn</span>
                    </div>
                    <button onClick={() => setActiveGeneration(null)} className="text-xs text-slate-500 hover:text-white transition-colors">
                      Yopish
                    </button>
                  </div>

                  {activeGeneration.image_url && activeGeneration.image_url.startsWith('http') ? (
                    <div className="relative group mb-4">
                      <img
                        src={activeGeneration.image_url}
                        alt={activeGeneration.user_description}
                        className="w-full rounded-xl object-cover max-h-80"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center gap-3">
                        <button
                          onClick={() => downloadImage(activeGeneration.image_url, `design-${activeGeneration.id}.jpg`)}
                          className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white text-sm px-4 py-2 rounded-xl transition-all"
                        >
                          <Download size={14} />
                          Yuklab olish
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-48 rounded-xl shimmer mb-4 flex items-center justify-center">
                      <div className="text-center">
                        <Clock size={24} className="text-slate-600 mx-auto mb-2" />
                        <p className="text-sm text-slate-500">Rasm generatsiya jarayonida...</p>
                      </div>
                    </div>
                  )}

                  <div className="bg-white/5 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-sky-400 font-medium">AI yaratgan prompt:</span>
                      <button
                        onClick={() => copyPrompt(activeGeneration.generated_prompt, activeGeneration.id)}
                        className="flex items-center gap-1 text-xs text-slate-500 hover:text-white transition-colors"
                      >
                        {copied === activeGeneration.id ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                        {copied === activeGeneration.id ? 'Nusxalandi' : 'Nusxalash'}
                      </button>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{activeGeneration.generated_prompt}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Right: History */}
            <div>
              <div className="glass rounded-2xl p-5 border border-white/8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <LayoutGrid size={16} className="text-slate-400" />
                    <span className="font-semibold text-white text-sm">Tarix</span>
                  </div>
                  <button onClick={loadData} className="text-slate-500 hover:text-white transition-colors">
                    <RefreshCw size={14} />
                  </button>
                </div>

                {loadingHistory ? (
                  <div className="space-y-3">
                    {[1,2,3].map(i => <div key={i} className="h-16 rounded-xl shimmer" />)}
                  </div>
                ) : generations.length === 0 ? (
                  <div className="text-center py-10">
                    <ImageIcon size={32} className="text-slate-700 mx-auto mb-3" />
                    <p className="text-sm text-slate-500">Hali generatsiyalar yo'q</p>
                    <p className="text-xs text-slate-600 mt-1">Birinchi dizayningizni yarating!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {generations.map(g => (
                      <button
                        key={g.id}
                        onClick={() => setActiveGeneration(g)}
                        className={`w-full text-left glass glass-hover rounded-xl p-3 transition-all ${activeGeneration?.id === g.id ? 'border-sky-500/30 bg-sky-500/5' : 'border-transparent'}`}
                      >
                        <div className="flex items-center gap-3">
                          {g.image_url && g.image_url.startsWith('http') ? (
                            <img src={g.image_url} alt="" className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                          ) : (
                            <div className="w-12 h-12 rounded-lg shimmer flex-shrink-0" />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-white truncate">{g.user_description}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-slate-500 bg-white/5 px-1.5 py-0.5 rounded">{g.design_type}</span>
                              <span className="text-xs text-slate-600">{new Date(g.created_at).toLocaleDateString('uz-UZ')}</span>
                            </div>
                          </div>
                          <ChevronRight size={14} className="text-slate-600 flex-shrink-0" />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Upgrade box */}
              {!isPremium() && (
                <div className="mt-4 rounded-2xl p-5 bg-gradient-to-b from-amber-500/10 to-orange-500/5 border border-amber-500/20">
                  <Crown size={20} className="text-amber-400 mb-3" />
                  <h3 className="font-semibold text-white text-sm mb-2">Pro tarifga o'ting</h3>
                  <p className="text-xs text-slate-400 mb-4">Cheksiz generatsiyalar, yuqori sifat va boshqa imkoniyatlar.</p>
                  <Link to="/pricing" className="btn-amber text-xs py-2 flex items-center justify-center gap-1 w-full">
                    <Crown size={12} />
                    $20/oy dan boshlanadi
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
