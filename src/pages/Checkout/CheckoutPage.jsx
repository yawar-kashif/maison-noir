import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AlertCircle, CreditCard, Info, Lock, Truck } from 'lucide-react';
import {
  selectCartItems,
  selectCartShipping,
  selectCartSubtotal,
} from '../../features/cart/cartSlice';
import { formatPrice, validateEmail } from '../../utils/formatters';
import LuxuryImage from '../../components/common/LuxuryImage';

const DELIVERY_METHODS = [
  {
    id: 'express',
    title: 'DHL Insured Express Courier',
    eta: '2–4 business days',
    fee: 0,
  },
  {
    id: 'salon-courier',
    title: 'White-Glove Same-Day Courier (Paris / Milan)',
    eta: 'Within 4 hours',
    fee: 45,
  },
  {
    id: 'salon-pickup',
    title: 'Private Salon Collection',
    eta: 'Ready in 24 hours',
    fee: 0,
  },
];

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit or Debit Card' },
  { id: 'wire', label: 'Private Bank Wire Transfer' },
  { id: 'express-wallet', label: 'Digital Wallet' },
];

export default function CheckoutPage() {
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const baseShipping = useSelector(selectCartShipping);

  const [form, setForm] = useState({
    email: '',
    phone: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    postalCode: '',
    country: 'France',
    deliveryMethod: 'express',
    paymentMethod: 'card',
    cardLastFourInfo: '',
  });
  const [errors, setErrors] = useState({});
  const [previewSubmissionState, setPreviewSubmissionState] = useState(null);

  const selectedDelivery =
    DELIVERY_METHODS.find((m) => m.id === form.deliveryMethod) ||
    DELIVERY_METHODS[0];
  const deliveryCost =
    selectedDelivery.id === 'express' ? baseShipping : selectedDelivery.fee;
  const total = subtotal + deliveryCost;

  const validate = () => {
    const nextErrors = {};
    if (!validateEmail(form.email)) nextErrors.email = 'Valid email address required.';
    if (!form.phone.trim()) nextErrors.phone = 'Contact phone is required.';
    if (!form.firstName.trim()) nextErrors.firstName = 'First name is required.';
    if (!form.lastName.trim()) nextErrors.lastName = 'Last name is required.';
    if (!form.address.trim()) nextErrors.address = 'Street address is required.';
    if (!form.city.trim()) nextErrors.city = 'City is required.';
    if (!form.postalCode.trim()) nextErrors.postalCode = 'Postal code is required.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setPreviewSubmissionState({
      validatedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      recipient: `${form.firstName} ${form.lastName}`,
      email: form.email,
      total,
    });
  };

  if (items.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-4xl">No Items Selected for Checkout</h1>
        <p className="text-sm text-[#77736D] mt-3">
          Add pieces to your shopping bag before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="inline-block mt-8 px-8 py-4 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.2em] uppercase"
        >
          Browse Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 lg:py-20">
      <div className="pb-8 border-b border-[#171717]/12">
        <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
          Client Acquisition
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl mt-2">Checkout</h1>
      </div>

      {/* Transparent Frontend-Only Notice */}
      <div className="mt-8 p-4 bg-white border border-[#B49A70]/50 flex items-start gap-3 text-sm">
        <Info className="w-4 h-4 text-[#B49A70] shrink-0 mt-0.5" />
        <p className="text-[#4B4843]">
          Frontend checkout interface preview. Form validation and order summaries
          are active; payment authorization will be processed once connected to the
          Express and Stripe/Supabase backend.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
      >
        {/* Left Checkout Form */}
        <div className="lg:col-span-7 space-y-10">
          {/* Contact Information */}
          <section className="bg-white border border-[#171717]/10 p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-2xl">01. Contact Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="client@domain.com"
                  className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                  Telephone *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+33 1 42 68 55 00"
                  className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Shipping Address */}
          <section className="bg-white border border-[#171717]/10 p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-2xl">02. Shipping Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                />
                {errors.firstName && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.firstName}</p>
                )}
              </div>
              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                />
                {errors.lastName && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.lastName}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                Street Address *
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
              />
              {errors.address && (
                <p className="mt-1.5 text-xs text-red-700">{errors.address}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                  City *
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                />
                {errors.city && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.city}</p>
                )}
              </div>
              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                  Postal Code *
                </label>
                <input
                  type="text"
                  value={form.postalCode}
                  onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                />
                {errors.postalCode && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.postalCode}</p>
                )}
              </div>
              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                  Country
                </label>
                <select
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                >
                  <option>France</option>
                  <option>Italy</option>
                  <option>Switzerland</option>
                  <option>United Kingdom</option>
                  <option>United States</option>
                  <option>Japan</option>
                </select>
              </div>
            </div>
          </section>

          {/* Delivery Method */}
          <section className="bg-white border border-[#171717]/10 p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl">03. Delivery Method</h2>
            <div className="space-y-3">
              {DELIVERY_METHODS.map((method) => {
                const selected = form.deliveryMethod === method.id;
                const priceDisplay =
                  method.id === 'express'
                    ? baseShipping === 0
                      ? 'Complimentary'
                      : formatPrice(baseShipping)
                    : method.fee === 0
                      ? 'Complimentary'
                      : formatPrice(method.fee);

                return (
                  <label
                    key={method.id}
                    className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${
                      selected
                        ? 'border-[#171717] bg-[#F5F2EB]'
                        : 'border-[#171717]/15 hover:border-[#171717]/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        checked={selected}
                        onChange={() =>
                          setForm({ ...form, deliveryMethod: method.id })
                        }
                        className="accent-[#171717]"
                      />
                      <div>
                        <p className="text-sm font-medium">{method.title}</p>
                        <p className="text-xs text-[#77736D]">{method.eta}</p>
                      </div>
                    </div>
                    <span className="text-sm tabular-nums">{priceDisplay}</span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Payment Method Selection UI */}
          <section className="bg-white border border-[#171717]/10 p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl">04. Payment Selection</h2>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#77736D]">
                <Lock className="w-3.5 h-3.5" />
                <span>Encrypted Gateway Ready</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PAYMENT_METHODS.map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setForm({ ...form, paymentMethod: pm.id })}
                  className={`py-3 px-4 text-xs tracking-[0.12em] uppercase border transition-colors ${
                    form.paymentMethod === pm.id
                      ? 'bg-[#171717] text-[#F5F2EB] border-[#171717]'
                      : 'bg-[#F5F2EB] text-[#171717] border-[#171717]/20'
                  }`}
                >
                  {pm.label}
                </button>
              ))}
            </div>

            {form.paymentMethod === 'card' && (
              <div className="p-4 border border-[#171717]/15 bg-[#F5F2EB] text-xs text-[#59554F] flex items-start gap-3">
                <CreditCard className="w-4 h-4 text-[#B49A70] shrink-0 mt-0.5" />
                <p>
                  Tokenized card elements will mount here via Stripe / Supabase Edge
                  checkout session. No card numbers are stored or processed in the
                  browser preview.
                </p>
              </div>
            )}

            {form.paymentMethod === 'wire' && (
              <div className="p-4 border border-[#171717]/15 bg-[#F5F2EB] text-xs text-[#59554F]">
                Private IBAN transfer instructions are issued upon backend order
                creation and held for 48 hours.
              </div>
            )}

            {form.paymentMethod === 'express-wallet' && (
              <div className="p-4 border border-[#171717]/15 bg-[#F5F2EB] text-xs text-[#59554F]">
                Apple Pay and Express Wallet authorization requires live merchant
                domain verification on deployment.
              </div>
            )}
          </section>
        </div>

        {/* Right Order Summary */}
        <aside className="lg:col-span-5 bg-white border border-[#171717]/12 p-6 sm:p-8 lg:sticky lg:top-28 space-y-6">
          <h2 className="font-serif text-2xl pb-4 border-b border-[#171717]/10">
            Order Summary
          </h2>

          <ul className="divide-y divide-[#171717]/10 max-h-80 overflow-y-auto pr-1">
            {items.map((item) => (
              <li key={item.variantKey} className="py-4 first:pt-0 flex gap-4">
                <div className="w-16 h-20 bg-[#EAE4D7] shrink-0 overflow-hidden">
                  <LuxuryImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-base truncate">{item.name}</p>
                  <p className="text-xs text-[#77736D] mt-0.5">
                    {item.color} · {item.size} · Qty {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-medium tabular-nums">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-[#171717]/10 space-y-2.5 text-sm">
            <div className="flex justify-between text-[#59554F]">
              <span>Subtotal</span>
              <span className="tabular-nums text-[#171717]">
                {formatPrice(subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-[#59554F]">
              <span>Delivery ({selectedDelivery.title})</span>
              <span className="tabular-nums text-[#171717]">
                {deliveryCost === 0 ? 'Complimentary' : formatPrice(deliveryCost)}
              </span>
            </div>
            <div className="pt-3 border-t border-[#171717]/12 flex justify-between text-base font-medium">
              <span>Total</span>
              <span className="tabular-nums">{formatPrice(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#2B2B2B] transition-colors"
          >
            Place Order (Preview Validation)
          </button>

          {previewSubmissionState && (
            <div className="p-4 bg-[#F5F2EB] border border-[#B49A70] text-xs space-y-1.5">
              <p className="font-medium text-[#171717] flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#B49A70]" />
                <span>
                  Checkout Payload Validated ({previewSubmissionState.validatedAt})
                </span>
              </p>
              <p className="text-[#59554F] leading-relaxed">
                Details for {previewSubmissionState.recipient} (
                {previewSubmissionState.email}) are valid for{' '}
                {formatPrice(previewSubmissionState.total)}. Payment has not been
                charged in this frontend-only build.
              </p>
            </div>
          )}
        </aside>
      </form>
    </div>
  );
}
