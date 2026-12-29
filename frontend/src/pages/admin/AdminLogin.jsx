import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import { Waves, Lock, Mail, ArrowLeft, ShieldCheck, User, AlertCircle } from 'lucide-react';

// Assisted-by: Antigravity:Gemini 4 Neon (2026-12-15)
export const AdminLogin = () => {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('admin@lelequ.com');
  const [password, setPassword] = useState('admin123');
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const { loginAdmin, registerAdmin } = useApp();
  const navigate = useNavigate();

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrorMessage('');
    setInfoMessage('');
    if (nextMode === 'register') {
      setEmail('');
      setPassword('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setInfoMessage('');
    setIsSubmitting(true);

    if (mode === 'register') {
      const result = await registerAdmin(name, email, password);
      setIsSubmitting(false);
      if (result?.success) {
        setMode('login');
        setPassword('');
        setInfoMessage('Akun berhasil dibuat. Silakan login menggunakan email dan kata sandi Anda.');
      } else {
        setErrorMessage(result?.error || 'Registrasi gagal.');
      }
      return;
    }

    const result = await loginAdmin(email, password, rememberMe);
    setIsSubmitting(false);
    if (result?.success) {
      navigate('/admin');
    } else {
      setErrorMessage(result?.error || 'Email atau kata sandi tidak sesuai.');
    }
  };

  const handleFillDemo = () => {
    setMode('login');
    setErrorMessage('');
    setInfoMessage('');
    setEmail('admin@lelequ.com');
    setPassword('admin123');
  };

  return (
    <div className="min-h-screen bg-[#F8FAF6] flex flex-col justify-center items-center p-4">
      <div className="max-w-md w-full space-y-6">
        {/* Brand header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2.5 text-center group">
            <div className="w-12 h-12 rounded-2xl bg-[#123F2E] flex items-center justify-center text-white shadow-md group-hover:bg-[#1B6044] transition-colors mx-auto">
              <Waves className="w-6 h-6 text-[#78B98B]" />
            </div>
          </Link>
          <h1 className="text-2xl font-extrabold text-[#202923] tracking-tight">
            LeleQu Content Management System
          </h1>
          <p className="text-xs text-[#6B786F]">
            Masuk untuk mengelola katalog produk, artikel edukasi, dan profil website LeleQu.
          </p>
        </div>

        {/* Login / Register Card */}
        <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-md p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B6044]">
              <ShieldCheck className="w-4 h-4" />
              <span>{mode === 'login' ? 'Autentikasi Administrator' : 'Registrasi Akun Admin'}</span>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="text-[11px] font-semibold text-[#1B6044] hover:underline"
            >
              Isi Akun Demo
            </button>
          </div>

          {/* Mode Tabs */}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F8FAF6] border border-neutral-200/80 text-xs font-bold">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`py-2 rounded-lg transition-colors ${
                mode === 'login'
                  ? 'bg-[#123F2E] text-white shadow-xs'
                  : 'text-[#6B786F] hover:text-[#202923]'
              }`}
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`py-2 rounded-lg transition-colors ${
                mode === 'register'
                  ? 'bg-[#123F2E] text-white shadow-xs'
                  : 'text-[#6B786F] hover:text-[#202923]'
              }`}
            >
              Daftar Akun
            </button>
          </div>

          {errorMessage && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {infoMessage && (
            <div className="p-3 rounded-xl bg-[#E8F3E9] border border-[#78B98B]/50 text-xs text-[#123F2E]">
              {infoMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-[#6B786F] mb-1">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Administrator"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm text-[#202923] focus:border-[#1B6044] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[#6B786F] mb-1">
                Email Administrator
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@lelequ.com"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm text-[#202923] focus:border-[#1B6044] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#6B786F] mb-1">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={mode === 'register' ? 6 : 1}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'register' ? 'Minimal 6 karakter' : '••••••••'}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm text-[#202923] focus:border-[#1B6044] focus:outline-none"
                />
              </div>
            </div>

            {mode === 'login' && (
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-[#6B786F] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded text-[#1B6044] focus:ring-0"
                  />
                  <span>Ingat saya di perangkat ini</span>
                </label>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-[#1B6044] hover:bg-[#123F2E] disabled:opacity-60 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
            >
              {isSubmitting
                ? 'Memproses...'
                : mode === 'login'
                  ? 'Masuk ke Dashboard'
                  : 'Daftar Akun Baru'}
            </button>
          </form>

          {/* Quick Demo Credentials Info */}
          <div className="p-3 rounded-xl bg-[#F8FAF6] border border-neutral-200 text-[11px] text-[#6B786F] space-y-1">
            <span className="font-bold text-[#202923] block">Kredensial Pengujian (Seed DB):</span>
            <div className="flex items-center justify-between">
              <span>Email: <code className="font-mono text-[#123F2E]">admin@lelequ.com</code></span>
              <span>Sandi: <code className="font-mono text-[#123F2E]">admin123</code></span>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B786F] hover:text-[#123F2E] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Website Publik LeleQu</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
