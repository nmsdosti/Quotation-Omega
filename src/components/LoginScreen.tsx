import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, Eye, EyeOff, FileCheck2, Lock, Mail, ShieldCheck } from 'lucide-react';
import { DEFAULT_LOGO_PATH } from '../constants/defaults';
import { useAppData } from '../context/AppDataContext';

function getFriendlyAuthError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err || '');
  if (raw.includes('auth/operation-not-allowed')) {
    return 'Email/Password sign-in is not yet enabled in Firebase Console. Enable it under Authentication → Sign-in method → Email/Password, then add your admin account.';
  }
  if (raw.includes('auth/invalid-credential') || raw.includes('auth/wrong-password')) {
    return 'Invalid email ID or password. Please verify your credentials and try again.';
  }
  if (raw.includes('auth/user-not-found')) {
    return 'No account found with this email ID. Please create the user in Firebase Authentication first.';
  }
  if (raw.includes('auth/invalid-email')) {
    return 'Please enter a valid email address.';
  }
  if (raw.includes('auth/too-many-requests')) {
    return 'Too many unsuccessful attempts. Please wait a moment and try again.';
  }
  if (raw.includes('auth/network-request-failed')) {
    return 'Network error while signing in. Please check your internet connection.';
  }
  return 'Could not sign in. Please verify your email ID and password.';
}

export const LoginScreen: React.FC = () => {
  const { signInWithEmail } = useAppData();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [logoError, setLogoError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setErrorMessage('Please enter both your email ID and password.');
      return;
    }

    setSigningIn(true);
    try {
      await signInWithEmail(cleanEmail, password);
    } catch (err) {
      setErrorMessage(getFriendlyAuthError(err));
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] flex flex-col lg:flex-row">
      {/* Left Brand Panel */}
      <div className="lg:w-[52%] bg-[#071D36] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden">
        {/* Industrial Yellow Geometric Bar Motif */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-1.5 bg-[#F5B51B]"
        />
        <div
          aria-hidden="true"
          className="hidden lg:flex gap-3 absolute -bottom-8 -right-6 opacity-15 pointer-events-none"
        >
          <div className="w-12 h-48 bg-[#F5B51B] skew-x-[-24deg]" />
          <div className="w-6 h-48 bg-[#F5B51B] skew-x-[-24deg]" />
          <div className="w-4 h-48 bg-white skew-x-[-24deg]" />
        </div>

        <div>
          <div className="mb-10">
            {!logoError ? (
              <img
                src={DEFAULT_LOGO_PATH}
                alt="Omega Consultants Logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-14 w-auto max-w-[290px] object-contain object-left"
              />
            ) : (
              <div className="text-2xl font-extrabold tracking-tight text-white">
                <span className="text-[#F5B51B]">Ω</span> OMEGA{' '}
                <span className="text-slate-300 font-semibold">CONSULTANTS</span>
              </div>
            )}
          </div>

          <p className="text-xs font-semibold tracking-widest text-[#F5B51B] uppercase mb-3">
            Condition Monitoring · Vibration · NDT Services
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-white max-w-lg [text-wrap:balance]">
            Omega Quotation Manager
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-md leading-relaxed">
            Specialists in vibration condition monitoring, in-situ dynamic balancing, laser shaft
            alignment, and NDT services. Generate stamped A4 quotations and purchase orders backed
            by permanent cloud storage.
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <p className="text-sm font-semibold text-white">Stamped A4 PDFs</p>
            <p className="text-xs text-slate-400 mt-1">
              Official proprietor stamp &amp; signature on every quotation and PO
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Condition Monitoring &amp; NDT</p>
            <p className="text-xs text-slate-400 mt-1">
              Vibration, dynamic balancing, alignment, UT, MPT, DP &amp; stress relieving
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Cloud Persistence</p>
            <p className="text-xs text-slate-400 mt-1">
              Secure ID &amp; password access with Cloud Firestore sync
            </p>
          </div>
        </div>
      </div>

      {/* Right Sign-In Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-8 sm:p-10"
        >
          <div className="w-11 h-11 rounded-lg bg-[#071D36] text-[#F5B51B] flex items-center justify-center mb-6">
            <FileCheck2 className="w-6 h-6" />
          </div>

          <h2 className="text-2xl font-bold text-[#071D36] tracking-tight">
            Sign in to workspace
          </h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Access Omega Consultants&apos; quotation manager, purchase orders, customer directory,
            and service templates.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg leading-relaxed"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Email ID
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  placeholder="Enter your admin email ID"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F5B51B] focus:border-[#F5B51B]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F5B51B] focus:border-[#F5B51B]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#071D36] cursor-pointer p-0.5"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={signingIn}
              className="mt-2 w-full flex items-center justify-center gap-2 px-5 py-3 bg-[#071D36] text-white font-semibold text-sm rounded-lg hover:bg-[#0E2B4D] focus:outline-none focus:ring-2 focus:ring-[#F5B51B] focus:ring-offset-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              <Lock className="w-4 h-4 text-[#F5B51B]" />
              {signingIn ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-7 pt-6 border-t border-slate-200 space-y-3 text-xs text-slate-500">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#071D36] shrink-0 mt-0.5" />
              <span>
                Records are isolated per authenticated account with hardened Firestore security
                rules.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-[#071D36] shrink-0 mt-0.5" />
              <span>
                Omega Consultants · Kolhapur, Maharashtra — Sandiep Ramname (Proprietor).
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
