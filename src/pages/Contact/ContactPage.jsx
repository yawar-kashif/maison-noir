import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Check, Mail, MapPin, Phone } from 'lucide-react';
import { addToast } from '../../features/ui/uiSlice';
import { validateEmail } from '../../utils/formatters';

export default function ContactPage() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Private Styling Appointment',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !validateEmail(form.email) || !form.message.trim()) {
      dispatch(
        addToast({
          title: 'Incomplete Inquiry',
          description: 'Please provide your name, valid email, and message.',
          tone: 'info',
        })
      );
      return;
    }
    setSubmitted(true);
    dispatch(
      addToast({
        title: 'Concierge Inquiry Received',
        description: 'A Maison Noir advisor will reply within 24 hours.',
      })
    );
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 lg:py-20">
      <div className="pb-10 border-b border-[#171717]/12">
        <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
          Client Concierge
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-2">
          Contact &amp; Flagship Salons
        </h1>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <h2 className="font-serif text-2xl">Paris Flagship</h2>
            <p className="text-sm text-[#59554F] flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#B49A70] shrink-0 mt-0.5" />
              <span>24 Rue Saint-Honoré, 75001 Paris, France</span>
            </p>
            <p className="text-sm text-[#59554F] flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#B49A70] shrink-0" />
              <span className="tabular-nums">+33 1 42 68 55 00</span>
            </p>
            <p className="text-sm text-[#59554F] flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#B49A70] shrink-0" />
              <span>concierge@maisonnoir.atelier</span>
            </p>
          </div>

          <div className="pt-6 border-t border-[#171717]/10 space-y-4 text-sm text-[#59554F]">
            <div>
              <p className="font-medium text-[#171717]">Milan Salon</p>
              <p>Via Brera 18, 20121 Milano MI, Italy</p>
            </div>
            <div>
              <p className="font-medium text-[#171717]">Tokyo Aoyama</p>
              <p>5-7-21 Minami-Aoyama, Minato-ku, Tokyo</p>
            </div>
            <div>
              <p className="font-medium text-[#171717]">Salon Hours</p>
              <p>Monday – Saturday, 10:30 – 19:30</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#171717]/10 p-6 sm:p-10">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <Check className="w-8 h-8 text-[#B49A70] mx-auto" />
              <h2 className="font-serif text-3xl">Message Recorded</h2>
              <p className="text-sm text-[#59554F] max-w-md mx-auto">
                Thank you, {form.name}. Our client relations team will reach out
                to {form.email} shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ ...form, message: '' });
                }}
                className="px-6 py-3 border border-[#171717]/25 text-xs tracking-[0.16em] uppercase"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <h2 className="font-serif text-3xl mb-2">Write to Our Concierge</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                  Subject
                </label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                >
                  <option>Private Styling Appointment</option>
                  <option>Horology &amp; Watch Servicing</option>
                  <option>Order &amp; Courier Assistance</option>
                  <option>Press &amp; Archive Inquiries</option>
                </select>
              </div>

              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-[#59554F] mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="px-9 py-4 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.2em] uppercase hover:bg-[#2B2B2B] transition-colors"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
