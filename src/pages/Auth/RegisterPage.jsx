import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Info, MailCheck } from 'lucide-react';
import { IMAGES } from '../../data/products';
import { evaluatePasswordStrength, validateEmail } from '../../utils/formatters';
import LuxuryImage from '../../components/common/LuxuryImage';
import { useRegisterMutation } from '../../services/api/authApi';




export default function RegisterPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [verificationPreview, setVerificationPreview] = useState(false);

  const strength = evaluatePasswordStrength(form.password);

  const [register, { isLoading }] = useRegisterMutation();
const [apiError, setApiError] = useState('');

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   const nextErrors = {};
  //   if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
  //   if (!validateEmail(form.email)) nextErrors.email = 'Valid email address is required.';
  //   if (form.password.length < 8)
  //     nextErrors.password = 'Password must be at least 8 characters.';
  //   if (form.password !== form.confirmPassword)
  //     nextErrors.confirmPassword = 'Passwords do not match.';
  //   setErrors(nextErrors);

  //   if (Object.keys(nextErrors).length === 0) {
  //     setVerificationPreview(true);
  //   }
  // };



  const handleSubmit = async (e) => {
  e.preventDefault();

  const nextErrors = {};

  if (!form.fullName.trim()) {
    nextErrors.fullName = 'Full name is required.';
  }

  if (!validateEmail(form.email)) {
    nextErrors.email = 'Valid email address is required.';
  }

  if (form.password.length < 10) {
    nextErrors.password = 'Password must be at least 10 characters.';
  }

  if (form.password !== form.confirmPassword) {
    nextErrors.confirmPassword = 'Passwords do not match.';
  }

  setErrors(nextErrors);
  setApiError('');

  if (Object.keys(nextErrors).length > 0) return;

  try {
    await register({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      password: form.password,
    }).unwrap();

    setVerificationPreview(true);

  } catch (error) {
    setApiError(
      error?.data?.message || 'Registration failed. Please try again.'
    );
  }
};

  return (
    <div className="min-h-[84vh] grid grid-cols-1 lg:grid-cols-12">
      <div className="hidden lg:block lg:col-span-6 relative bg-[#111111]">
        <LuxuryImage
          src={IMAGES.mensTailoring}
          alt="Maison Noir Menswear Atelier"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
        <div className="absolute bottom-12 left-12 right-12 text-[#F5F2EB]">
          <p className="text-xs tracking-[0.22em] uppercase text-[#B49A70]">
            Maison Membership
          </p>
          <p className="font-serif text-3xl mt-2">
            Enjoy priority access to numbered editions and salon appointments.
          </p>
        </div>
      </div>

      <div className="lg:col-span-6 flex items-center justify-center px-6 sm:px-12 py-16">
        <div className="w-full max-w-md space-y-8">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
              Client Registration
            </p>
            {apiError && (
  <div className="p-4 bg-red-50 border border-red-200 text-sm text-red-700">
    {apiError}
  </div>
)}
            {/* <h1 className="font-serif text-4xl mt-2">Create Account</h1> */}
            {apiError && (
  <div className="p-4 bg-red-50 border border-red-200 text-sm text-red-700">
    {apiError}
  </div>
)}
          </div>

          {verificationPreview ? (
            <div className="bg-white border border-[#171717]/15 p-7 space-y-4">
              <MailCheck className="w-8 h-8 text-[#B49A70]" strokeWidth={1.5} />
              <h2 className="font-serif text-2xl">
                Email Verification Interface
              </h2>
              <p className="text-sm text-[#59554F] leading-relaxed">
                Registration fields for <strong>{form.fullName}</strong> (
                {form.email}) passed client validation. In production, Supabase Auth
                dispatches a verification link to confirm your address before
                activating your session.
              </p>
              <div className="p-3 bg-[#F5F2EB] border border-[#B49A70]/40 text-xs text-[#59554F] flex items-start gap-2">
                <Info className="w-4 h-4 text-[#B49A70] shrink-0 mt-0.5" />
                <span>
                  Status: Pending Backend Verification (Frontend Interface Preview)
                </span>
              </div>
              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setVerificationPreview(false)}
                  className="px-5 py-3 border border-[#171717]/25 text-xs tracking-[0.16em] uppercase"
                >
                  Back to Form
                </button>
                <Link
                  to="/login"
                  className="px-5 py-3 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.16em] uppercase"
                >
                  Go to Sign In
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Camille Laurent"
                  className="w-full px-4 py-3.5 bg-white border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@domain.com"
                  className="w-full px-4 py-3.5 bg-white border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Minimum 8 characters"
                    className="w-full px-4 py-3.5 pr-11 bg-white border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#77736D] hover:text-[#171717]"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {/* Password Strength Indicator */}
                <div className="mt-2">
                  <div className="h-1 w-full bg-[#E3DDD1] overflow-hidden">
                    <div
                      className="h-full bg-[#B49A70] transition-all duration-300"
                      style={{ width: `${strength.percent}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-[#77736D] mt-1">
                    Strength: <span className="text-[#171717]">{strength.label}</span>
                  </p>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-700">{errors.password}</p>
                )}
              </div>

              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={(e) =>
                      setForm({ ...form, confirmPassword: e.target.value })
                    }
                    placeholder="Re-enter password"
                    className="w-full px-4 py-3.5 pr-11 bg-white border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((prev) => !prev)}
                    aria-label={showConfirm ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#77736D] hover:text-[#171717]"
                  >
                    {showConfirm ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1.5 text-xs text-red-700">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.2em] uppercase hover:bg-[#2B2B2B] transition-colors"
              >
                Create Client Account
              </button>
            </form>
          )}

          <p className="text-xs text-[#77736D] pt-4 border-t border-[#171717]/10">
            Already registered?{' '}
            <Link
              to="/login"
              className="text-[#171717] font-medium underline underline-offset-4 hover:text-[#B49A70]"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
