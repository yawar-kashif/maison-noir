import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Info, KeyRound } from 'lucide-react';
import { evaluatePasswordStrength, validateEmail } from '../../utils/formatters';

export default function ForgotPasswordPage() {
  const [mode, setMode] = useState('request');
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const strength = evaluatePasswordStrength(newPassword);

  const handleRequestReset = (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setMessage(
      `Recovery link request prepared for ${email}. Live reset emails dispatch via Supabase Auth when backend is connected.`
    );
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setError('New password must contain at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setMessage(
      'New password validated locally. Connect Express + Supabase Auth to persist password updates.'
    );
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-16 lg:py-24">
      <div className="bg-white border border-[#171717]/12 p-8 sm:p-10 space-y-6">
        <div className="flex items-center justify-between border-b border-[#171717]/10 pb-4">
          <div className="flex items-center gap-2.5">
            <KeyRound className="w-5 h-5 text-[#B49A70]" strokeWidth={1.5} />
            <h1 className="font-serif text-3xl">Account Recovery</h1>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMode('request');
                setError('');
                setMessage('');
              }}
              className={`px-3 py-1.5 text-[11px] tracking-[0.14em] uppercase border ${
                mode === 'request'
                  ? 'bg-[#171717] text-[#F5F2EB] border-[#171717]'
                  : 'border-[#171717]/20 text-[#77736D]'
              }`}
            >
              Forgot
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('reset');
                setError('');
                setMessage('');
              }}
              className={`px-3 py-1.5 text-[11px] tracking-[0.14em] uppercase border ${
                mode === 'reset'
                  ? 'bg-[#171717] text-[#F5F2EB] border-[#171717]'
                  : 'border-[#171717]/20 text-[#77736D]'
              }`}
            >
              Reset UI
            </button>
          </div>
        </div>

        {mode === 'request' ? (
          <form onSubmit={handleRequestReset} noValidate className="space-y-5">
            <p className="text-sm text-[#59554F] leading-relaxed">
              Enter the email associated with your Maison Noir profile to request a
              secure password reset link.
            </p>
            <div>
              <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.com"
                className="w-full px-4 py-3.5 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
              />
            </div>
            {error && <p className="text-xs text-red-700">{error}</p>}
            <button
              type="submit"
              className="w-full py-4 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.2em] uppercase hover:bg-[#2B2B2B] transition-colors"
            >
              Send Recovery Link
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} noValidate className="space-y-5">
            <p className="text-sm text-[#59554F] leading-relaxed">
              Choose a strong new password for your Maison Noir client profile.
            </p>
            <div>
              <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3.5 pr-11 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#77736D]"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              <div className="mt-2 h-1 bg-[#E3DDD1]">
                <div
                  className="h-full bg-[#B49A70] transition-all"
                  style={{ width: `${strength.percent}%` }}
                />
              </div>
              <p className="text-[11px] text-[#77736D] mt-1">
                Strength: {strength.label}
              </p>
            </div>
            <div>
              <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                Confirm New Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3.5 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
              />
            </div>
            {error && <p className="text-xs text-red-700">{error}</p>}
            <button
              type="submit"
              className="w-full py-4 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.2em] uppercase hover:bg-[#2B2B2B] transition-colors"
            >
              Update Password
            </button>
          </form>
        )}

        {message && (
          <div className="p-4 bg-[#F5F2EB] border border-[#B49A70] text-xs text-[#4B4843] flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#B49A70] shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}

        <div className="pt-4 border-t border-[#171717]/10 text-xs">
          <Link
            to="/login"
            className="text-[#77736D] hover:text-[#171717] underline underline-offset-4"
          >
            Return to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
