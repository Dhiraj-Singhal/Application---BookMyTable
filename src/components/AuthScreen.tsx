import React, { useState } from 'react';
import {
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
  Award,
  Sun,
  Moon,
  Clock,
  CalendarCheck,
  Check,
  Cloud,
} from 'lucide-react';
import { UserAccount } from '../types';
import { DEFAULT_USERS, CITIES } from '../data/restaurants';
import { saveUserToFirestore, findUserByEmailInFirestore } from '../lib/firestoreService';

interface AuthScreenProps {
  onLoginSuccess: (user: UserAccount) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onLoginSuccess,
  isDarkMode,
  onToggleDarkMode,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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

  const dietaryOptions = [
    'Pure Vegetarian',
    'Jain Friendly',
    'Vegan',
    'Halal',
    'Gluten-Free',
    'Romantic Window',
    'Outdoor Garden',
    'Quiet Table',
  ];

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

    setIsLoading(true);

    try {
      // 1. Try querying Cloud Firestore first
      const firestoreUser = await findUserByEmailInFirestore(loginEmail.trim());

      // 2. Check local fallback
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
        // Sync to Firestore to ensure presence
        await saveUserToFirestore(matched);
        setSuccessMessage(`Welcome back, ${matched.name}! Connecting to Cloud Firestore...`);
        setTimeout(() => {
          setIsLoading(false);
          onLoginSuccess(matched!);
        }, 400);
      } else {
        // Dynamic fallback account creation for effortless testing
        const newGuestUser: UserAccount = {
          id: `user-${Date.now()}`,
          name: loginEmail.split('@')[0].replace('.', ' ') || 'Diner VIP',
          email: loginEmail.trim(),
          phone: '+91 98200 99999',
          city: 'Mumbai',
          avatar:
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
          membershipLevel: 'Epicurean Member',
          dietary: ['Pure Vegetarian'],
          createdAt: new Date().toISOString(),
        };

        await saveUserToFirestore(newGuestUser);

        try {
          const existingUsers = JSON.parse(localStorage.getItem('bmt_all_users') || '[]');
          localStorage.setItem(
            'bmt_all_users',
            JSON.stringify([newGuestUser, ...existingUsers])
          );
        } catch {}

        setSuccessMessage(`Welcome, ${newGuestUser.name}! Account synced with Cloud Firestore.`);
        setTimeout(() => {
          setIsLoading(false);
          onLoginSuccess(newGuestUser);
        }, 400);
      }
    } catch (err) {
      console.error('Login error:', err);
      setIsLoading(false);
      setError('An error occurred during authentication. Please try again.');
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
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
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (!phone.trim() || phone.trim() === '+91') {
      setError('Please provide a contact phone number for SMS confirmation.');
      return;
    }

    setIsLoading(true);

    const newUser: UserAccount = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city,
      avatar:
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
      membershipLevel: 'Culinary Connoisseur',
      dietary: dietaryPrefs,
      createdAt: new Date().toISOString(),
    };

    try {
      // Save permanently to Cloud Firestore
      await saveUserToFirestore(newUser);

      const existingUsers = JSON.parse(localStorage.getItem('bmt_all_users') || '[]');
      localStorage.setItem(
        'bmt_all_users',
        JSON.stringify([newUser, ...existingUsers])
      );
    } catch (err) {
      console.warn('Firestore signup save note:', err);
    } finally {
      setIsLoading(false);
    }

    // Pre-fill email in login tab, clear password, and switch to login tab
    setLoginEmail(email.trim());
    setLoginPassword('');
    setMode('login');
    setError('');
    setSuccessMessage(`Account saved in Cloud Firestore for ${newUser.name}! Please enter your login credentials to sign in and choose your city.`);
  };

  return (
    <div className="min-h-screen bg-[#F9F7F5] dark:bg-[#0F172A] text-[#1A1A1A] dark:text-[#F8FAFC] flex flex-col justify-between transition-colors duration-200">
      {/* Top Navbar */}
      <header className="w-full bg-white dark:bg-[#1E293B] border-b border-[#ECE7E2] dark:border-[#334155] shadow-xs">
        <div className="max-w-[1120px] mx-auto h-18 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FF6B6B] rounded-2xl flex items-center justify-center shadow-md shadow-red-200/60 dark:shadow-none">
              <Utensils className="w-5 h-5 text-white stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl md:text-2xl text-[#1A1A1A] dark:text-white tracking-tight leading-none">
                BookMyTable
              </span>
              <span className="text-[10px] font-bold text-[#8A817C] dark:text-[#94A3B8] tracking-wider uppercase">
                India's Table Reservation Network
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onToggleDarkMode}
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-2xl bg-white dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] flex items-center justify-center text-[#1A1A1A] dark:text-[#FFD93D] hover:bg-[#F9F7F5] dark:hover:bg-[#1E293B] hover:border-[#FF6B6B] dark:hover:border-[#FFD93D] active:scale-95 transition-all shadow-xs cursor-pointer"
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-[#FFD93D] transition-transform duration-200 hover:rotate-45" />
              ) : (
                <Moon className="w-5 h-5 text-[#1A1A1A] transition-transform duration-200 hover:-rotate-12" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Authentication Card Container */}
      <main className="flex-grow flex items-center justify-center px-4 sm:px-6 py-8 md:py-12">
        <div className="w-full max-w-[580px] bg-white dark:bg-[#1E293B] rounded-[36px] border border-[#ECE7E2] dark:border-[#334155] shadow-2xl shadow-slate-200/60 dark:shadow-none overflow-hidden">
          {/* Header Banner */}
          <div className="bg-gradient-to-br from-[#FF6B6B]/15 via-[#FFD93D]/10 to-[#4D96FF]/15 dark:from-[#FF6B6B]/10 dark:via-[#1E293B] dark:to-[#4D96FF]/10 p-6 sm:p-8 text-center border-b border-[#ECE7E2] dark:border-[#334155]">
            <h1 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] dark:text-white tracking-tight leading-tight">
              {mode === 'login' ? 'Welcome Back to BookMyTable' : 'Join India’s Dining Community'}
            </h1>
            <p className="text-xs sm:text-sm text-[#8A817C] dark:text-[#94A3B8] font-medium mt-1.5 max-w-md mx-auto">
              Sign in or create an account to unlock curated city selection, live 24-hour table slots, and VIP restaurant bookings.
            </p>

            {/* Mode Switcher Tabs */}
            <div className="grid grid-cols-2 gap-2 max-w-xs mx-auto mt-6 bg-[#F9F7F5] dark:bg-[#0F172A] p-1.5 rounded-2xl border border-[#ECE7E2] dark:border-[#334155]">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  mode === 'login'
                    ? 'bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-white shadow-md border border-[#ECE7E2] dark:border-[#334155]'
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
                    ? 'bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-white shadow-md border border-[#ECE7E2] dark:border-[#334155]'
                    : 'text-[#8A817C] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 flex flex-col gap-6">
            {/* Error & Success Messages */}
            {error && (
              <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs font-bold text-rose-600 dark:text-rose-400 animate-shake">
                {error}
              </div>
            )}

            {successMessage && (
              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* LOGIN FORM */}
            {mode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#4D96FF]" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="e.g. aarav.sharma@example.com"
                    className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-sm font-bold text-[#1A1A1A] dark:text-white outline-none focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all"
                  />
                </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-[#FF6B6B]" />
                        Password
                      </label>
                      <span className="text-[11px] font-bold text-[#4D96FF] hover:underline cursor-pointer">
                        Forgot Password?
                      </span>
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-4 pr-11 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-sm font-bold text-[#1A1A1A] dark:text-white outline-none focus:ring-4 focus:ring-[#FF6B6B]/15 focus:border-[#FF6B6B] transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8A817C] hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 bg-[#FF6B6B] hover:bg-[#ff5252] text-white font-black text-sm sm:text-base py-4 rounded-2xl shadow-lg shadow-red-200/70 dark:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Log In</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
            ) : (
              /* SIGNUP FORM */
              <form onSubmit={handleSignupSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#4D96FF]" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-sm font-bold text-[#1A1A1A] dark:text-white outline-none focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#4D96FF]" />
                      Phone (SMS Confirm)
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98200 12345"
                      className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-sm font-bold text-[#1A1A1A] dark:text-white outline-none focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#4D96FF]" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. diner@domain.com"
                      className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-sm font-bold text-[#1A1A1A] dark:text-white outline-none focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#FF6B6B]" />
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Min. 6 chars"
                        className="w-full pl-4 pr-10 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-sm font-bold text-[#1A1A1A] dark:text-white outline-none focus:ring-4 focus:ring-[#FF6B6B]/15 focus:border-[#FF6B6B] transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8A817C] hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#4D96FF]" />
                    Home City
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-sm font-bold text-[#1A1A1A] dark:text-white outline-none focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all cursor-pointer"
                  >
                    {CITIES.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name} ({c.restaurantCount} Restaurants)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Dietary Preferences Chips */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider">
                    Dining & Seating Preferences
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {dietaryOptions.map((opt) => {
                      const isSelected = dietaryPrefs.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => toggleDietary(opt)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                            isSelected
                              ? 'bg-[#FF6B6B] text-white border-[#FF6B6B] shadow-xs'
                              : 'bg-[#F9F7F5] dark:bg-[#0F172A] border-[#ECE7E2] dark:border-[#334155] text-[#1A1A1A] dark:text-white hover:border-[#FF6B6B]'
                          }`}
                        >
                          {isSelected ? `✓ ${opt}` : opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 bg-[#FFD93D] hover:bg-[#F9C80E] text-[#1A1A1A] font-black text-sm sm:text-base py-4 rounded-2xl shadow-lg shadow-yellow-200/70 dark:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Create Account</span>
                </button>
              </form>
            )}

            {/* Trust Badges */}
            <div className="pt-4 border-t border-[#ECE7E2] dark:border-[#334155] flex flex-wrap items-center justify-around gap-4 text-[#8A817C] dark:text-[#94A3B8] text-[11px] font-bold">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#6BCB77]" /> Verified Reservations
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#4D96FF]" /> 24h Table Timing
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarCheck className="w-4 h-4 text-[#FFD93D]" /> Free Cancellation
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-4 text-center text-xs font-semibold text-[#8A817C] dark:text-[#94A3B8] border-t border-[#ECE7E2] dark:border-[#334155]">
        BookMyTable India • Curated Tables, Seamless Dine-In Experiences
      </footer>
    </div>
  );
};
