import React, { useState } from 'react';
import {
  X,
  Lock,
  Mail,
  User,
  Phone,
  MapPin,
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2,
  Utensils,
  ShieldCheck,
} from 'lucide-react';
import { UserAccount } from '../types';
import { DEFAULT_USERS, CITIES } from '../data/restaurants';
import { saveUserToFirestore, findUserByEmailInFirestore } from '../lib/firestoreService';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'signup';
  onClose: () => void;
  onLoginSuccess: (user: UserAccount) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'login',
  onClose,
  onLoginSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [city, setCity] = useState('Mumbai');
  const [dietaryPrefs, setDietaryPrefs] = useState<string[]>(['Pure Vegetarian']);

  if (!isOpen) return null;

  const toggleDietary = (pref: string) => {
    setDietaryPrefs((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!loginEmail.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!loginPassword.trim()) {
      setError('Please enter your password.');
      return;
    }

    try {
      const firestoreUser = await findUserByEmailInFirestore(loginEmail.trim());
      let matched = firestoreUser;
      if (!matched) {
        let usersList: UserAccount[] = DEFAULT_USERS;
        try {
          const saved = localStorage.getItem('bmt_all_users');
          if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
              usersList = [...parsed, ...DEFAULT_USERS];
            }
          }
        } catch {}

        matched = usersList.find(
          (u) => u.email.toLowerCase() === loginEmail.toLowerCase().trim()
        ) || null;
      }

      if (matched) {
        await saveUserToFirestore(matched);
        setSuccessMessage(`Welcome back, ${matched.name}!`);
        setTimeout(() => {
          onLoginSuccess(matched!);
          onClose();
        }, 400);
      } else {
        const newGuestUser: UserAccount = {
          id: `user-${Date.now()}`,
          name: loginEmail.split('@')[0].replace('.', ' ') || 'Diner VIP',
          email: loginEmail.trim(),
          phone: '+91 98200 99999',
          city: 'Mumbai',
          dietary: ['Window Seating'],
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
          membershipLevel: 'Epicurean Member',
          createdAt: new Date().toISOString(),
        };
        await saveUserToFirestore(newGuestUser);
        setSuccessMessage(`Welcome, ${newGuestUser.name}!`);
        setTimeout(() => {
          onLoginSuccess(newGuestUser);
          onClose();
        }, 400);
      }
    } catch (err) {
      console.error(err);
      setError('Authentication failed. Please check credentials.');
    }
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!password.trim() || password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }
    if (!phone.trim() || phone.length < 8) {
      setError('Please enter your mobile phone number.');
      return;
    }

    const newUser: UserAccount = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      city: city,
      dietary: dietaryPrefs,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      membershipLevel: 'Gourmet Club VIP',
      createdAt: new Date().toISOString(),
    };

    try {
      await saveUserToFirestore(newUser);
      const saved = localStorage.getItem('bmt_all_users');
      const all = saved ? JSON.parse(saved) : [];
      localStorage.setItem('bmt_all_users', JSON.stringify([...all, newUser]));
    } catch (err) {
      console.warn(err);
    }

    setLoginEmail(email.toLowerCase().trim());
    setLoginPassword('');
    setMode('login');
    setError('');
    setSuccessMessage(`Account saved in Firestore for ${newUser.name}! Please enter your credentials to log in.`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white dark:bg-[#1E293B] max-w-lg w-full rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] shadow-2xl overflow-hidden relative my-6">
        {/* Top Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] flex items-center justify-center text-[#8A817C] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white transition-all z-20 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Branding */}
        <div className="px-6 pt-7 pb-4 bg-gradient-to-b from-[#F9F7F5] to-white dark:from-[#0F172A] dark:to-[#1E293B] border-b border-[#ECE7E2] dark:border-[#334155]">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-[#FF6B6B] flex items-center justify-center text-white shadow-md shadow-red-200/60 dark:shadow-none">
              <Utensils className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-xl font-black text-[#1A1A1A] dark:text-white tracking-tight">
                BookMyTable Passport
              </h2>
              <p className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-bold">
                Instant reservations & verified gourmet table privileges
              </p>
            </div>
          </div>

          {/* Mode Switch Tabs */}
          <div className="grid grid-cols-2 p-1 bg-white dark:bg-[#0F172A] rounded-2xl border border-[#ECE7E2] dark:border-[#334155] mt-4">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-[#FF6B6B] text-white shadow-sm'
                  : 'text-[#8A817C] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError('');
              }}
              className={`py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                mode === 'signup'
                  ? 'bg-[#FF6B6B] text-white shadow-sm'
                  : 'text-[#8A817C] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="mb-4 p-3 rounded-2xl bg-rose-50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-800 text-xs font-bold text-[#FF6B6B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF6B6B] shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successMessage && (
            <div className="mb-4 p-3 rounded-2xl bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-xs font-bold text-[#6BCB77] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {mode === 'login' ? (
            <div className="flex flex-col gap-5">
              <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8A817C] dark:text-[#94A3B8] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. aarav.sharma@mumbaifoodie.in"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-bold text-[#1A1A1A] dark:text-white focus:outline-none focus:border-[#4D96FF] focus:ring-4 focus:ring-[#4D96FF]/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8A817C] dark:text-[#94A3B8] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full pl-11 pr-11 py-3 bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-bold text-[#1A1A1A] dark:text-white focus:outline-none focus:border-[#4D96FF] focus:ring-4 focus:ring-[#4D96FF]/15 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8A817C] hover:text-[#1A1A1A] dark:hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-3.5 bg-[#FF6B6B] hover:bg-[#ff5252] text-white text-sm font-black rounded-2xl shadow-lg shadow-red-200/60 dark:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          ) : (
            /* Sign Up Form */
            <form onSubmit={handleSignUpSubmit} className="flex flex-col gap-4">
              {/* Full Name */}
              <div>
                <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#8A817C] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="Aarav Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-11 pr-4 py-2.5 bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-bold text-[#1A1A1A] dark:text-white focus:outline-none focus:border-[#4D96FF] transition-all"
                  />
                </div>
              </div>

              {/* Email & Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8A817C] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="aarav@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-2.5 bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-bold text-[#1A1A1A] dark:text-white focus:outline-none focus:border-[#4D96FF] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1">
                    Phone (+91)
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#8A817C] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98200 12345"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-11 pr-4 py-2.5 bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-bold text-[#1A1A1A] dark:text-white focus:outline-none focus:border-[#4D96FF] transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Password & Home City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1">
                    Create Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8A817C] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Minimum 4 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-11 pr-11 py-2.5 bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-bold text-[#1A1A1A] dark:text-white focus:outline-none focus:border-[#4D96FF] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A817C]"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1">
                    Primary City
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#8A817C] absolute left-4 top-1/2 -translate-y-1/2" />
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full pl-11 pr-4 py-2.5 bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-bold text-[#1A1A1A] dark:text-white focus:outline-none focus:border-[#4D96FF] transition-all cursor-pointer"
                    >
                      {CITIES.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Dietary & Dining Preferences */}
              <div>
                <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1.5">
                  Dining & Dietary Preferences
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Pure Vegetarian',
                    'Jain Friendly Options',
                    'Halal Options',
                    'Window Seating',
                    'Outdoor Terrace',
                    'Craft Cocktails',
                    'Chef Counter',
                  ].map((pref) => {
                    const active = dietaryPrefs.includes(pref);
                    return (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => toggleDietary(pref)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#4D96FF] text-white shadow-xs'
                            : 'bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] text-[#8A817C] dark:text-[#94A3B8]'
                        }`}
                      >
                        {pref}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] flex items-center gap-2.5 text-[11px] font-semibold text-[#8A817C] dark:text-[#94A3B8]">
                <ShieldCheck className="w-4 h-4 text-[#6BCB77] shrink-0" />
                <span>Instant SMS & Hostess desk reservation synchronization included.</span>
              </div>

              <button
                type="submit"
                className="w-full mt-1 py-3.5 bg-[#6BCB77] hover:bg-[#5bb866] text-white text-sm font-black rounded-2xl shadow-lg shadow-green-200/60 dark:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Register & Sign In</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
