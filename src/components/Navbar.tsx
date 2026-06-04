import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Sparkles, Menu, X, Zap, LogOut, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
    setOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#050810]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-teal-500 flex items-center justify-center shadow-lg group-hover:shadow-sky-500/30 transition-all">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="font-bold text-lg text-white font-display">Design<span className="gradient-text">AI</span></span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            <Link to="/" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${isActive('/') ? 'text-white bg-white/8' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
              Bosh sahifa
            </Link>
            <Link to="/pricing" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${isActive('/pricing') ? 'text-white bg-white/8' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
              Narxlar
            </Link>
            <Link to="/contact" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${isActive('/contact') ? 'text-white bg-white/8' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
              Aloqa
            </Link>
          </div>

          {/* Desktop auth */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link to="/dashboard" className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors">
                  <User size={16} />
                  Dashboard
                </Link>
                <button onClick={handleSignOut} className="flex items-center gap-2 text-sm text-slate-400 hover:text-red-400 transition-colors">
                  <LogOut size={16} />
                  Chiqish
                </button>
              </>
            ) : (
              <>
                <Link to="/auth?mode=login" className="text-sm text-slate-300 hover:text-white transition-colors px-4 py-2">
                  Kirish
                </Link>
                <Link to="/auth?mode=signup" className="btn-primary text-sm">
                  <span className="flex items-center gap-2">
                    <Zap size={14} />
                    Boshlash
                  </span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/5 bg-[#050810]/95 backdrop-blur-xl">
          <div className="px-4 py-4 space-y-1">
            <Link to="/" onClick={() => setOpen(false)} className="block px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all">Bosh sahifa</Link>
            <Link to="/pricing" onClick={() => setOpen(false)} className="block px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all">Narxlar</Link>
            <Link to="/contact" onClick={() => setOpen(false)} className="block px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all">Aloqa</Link>
            <div className="pt-3 border-t border-white/5 mt-3 space-y-2">
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setOpen(false)} className="block px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all">Dashboard</Link>
                  <button onClick={handleSignOut} className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all">Chiqish</button>
                </>
              ) : (
                <>
                  <Link to="/auth?mode=login" onClick={() => setOpen(false)} className="block px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all">Kirish</Link>
                  <Link to="/auth?mode=signup" onClick={() => setOpen(false)} className="btn-primary block text-center text-sm">Boshlash</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
