
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Info } from 'lucide-react';
import { IMAGES } from '../../data/products';
import { validateEmail } from '../../utils/formatters';
import LuxuryImage from '../../components/common/LuxuryImage';
import { useLoginMutation } from '../../services/api/authApi';

export default function LoginPage() {
  const navigate = useNavigate();

  const [login, { isLoading }] = useLoginMutation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = {};

    if (!validateEmail(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.';
    }

    setErrors(nextErrors);
    setApiError('');

    if (Object.keys(nextErrors).length > 0) return;

    try {
      const response = await login({
        email: email.trim().toLowerCase(),
        password,
      }).unwrap();

      if (response.success) {
        navigate('/account', { replace: true });
      }
    } catch (error) {
      setApiError(
        error?.data?.message ||
        'Unable to sign in. Please check your credentials and try again.'
      );
    }
  };

  return (
    <div className="min-h-[82vh] grid grid-cols-1 lg:grid-cols-12">

      {/* Editorial Side Image */}
      <div className="hidden lg:block lg:col-span-6 relative bg-[#111111]">
        <LuxuryImage
          src={IMAGES.womensSilk}
          alt="Maison Noir Salon"
          className="w-full h-full object-cover opacity-90"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />

        <div className="absolute bottom-12 left-12 right-12 text-[#F5F2EB]">
          <p className="text-xs tracking-[0.22em] uppercase text-[#B49A70]">
            Private Client Salon
          </p>

          <p className="font-serif text-3xl mt-2">
            Manage acquisitions, bespoke sizing, and private previews.
          </p>
        </div>
      </div>

      {/* Form Column */}
      <div className="lg:col-span-6 flex items-center justify-center px-6 sm:px-12 py-16">
        <div className="w-full max-w-md space-y-8">

          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
              Client Access
            </p>

            <h1 className="font-serif text-4xl mt-2">
              Sign In
            </h1>

            <p className="text-sm text-[#77736D] mt-2">
              Enter your credentials or{' '}
              <Link
                to="/account"
                className="text-[#171717] underline underline-offset-4 hover:text-[#B49A70]"
              >
                preview the Client Dashboard
              </Link>
              .
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2"
              >
                Email Address
              </label>

              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.com"
                autoComplete="email"
                className="w-full px-4 py-3.5 bg-white border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
              />

              {errors.email && (
                <p className="mt-1.5 text-xs text-red-700">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="login-password"
                  className="text-xs tracking-[0.14em] uppercase text-[#59554F]"
                >
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs text-[#77736D] hover:text-[#171717] underline underline-offset-4"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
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

              {errors.password && (
                <p className="mt-1.5 text-xs text-red-700">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Remember Me */}
            <label className="flex items-center gap-2.5 text-xs text-[#59554F] cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-[#171717]"
              />

              <span>
                Keep me signed in on this trusted device
              </span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.2em] uppercase hover:bg-[#2B2B2B] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>

          </form>

          {/* API Error */}
          {apiError && (
            <div className="p-4 bg-white border border-red-300 text-xs text-red-700 flex items-start gap-2.5">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{apiError}</span>
            </div>
          )}

          {/* Registration Link */}
          <p className="text-xs text-[#77736D] pt-4 border-t border-[#171717]/10">
            New to Maison Noir?{' '}

            <Link
              to="/register"
              className="text-[#171717] font-medium underline underline-offset-4 hover:text-[#B49A70]"
            >
              Create a Client Account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
