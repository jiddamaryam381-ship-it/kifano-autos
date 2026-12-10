import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { DEALERSHIP_INFO, buildWhatsAppUrl } from '../data/dealership';
import { VEHICLES } from '../data/vehicles';

interface ContactPageProps {
  preselectedVehicle?: string;
}

export function ContactPage({ preselectedVehicle = '' }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [vehicleInterest, setVehicleInterest] = useState(preselectedVehicle);
  const [message, setMessage] = useState(
    preselectedVehicle
      ? `Hello Kefiano Autos, I would like to enquire about the ${preselectedVehicle}.`
      : ''
  );
  const [error, setError] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const composeEnquiryText = () => {
    const lines = [
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      vehicleInterest ? `Vehicle of Interest: ${vehicleInterest}` : null,
      `Message: ${message.trim()}`,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const validateForm = (): boolean => {
    if (!name.trim()) {
      setError('Please enter your full name.');
      return false;
    }
    if (!phone.trim() && !email.trim()) {
      setError('Please provide a phone number or email address so we can respond.');
      return false;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (!message.trim()) {
      setError('Please include your enquiry message.');
      return false;
    }
    setError('');
    return true;
  };

  const handlePrepareEnquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setSubmittedSummary(composeEnquiryText());
  };

  const emailSubject = vehicleInterest
    ? `Vehicle Enquiry: ${vehicleInterest}`
    : 'Showroom Enquiry — Kefiano Autos';

  return (
    <div className="bg-[#09090B] min-h-screen">
      <section className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A45C]">
              Contact Kefiano Autos
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAFAFA] text-balance">
              Visit Our Abuja Head Office or Enquire Directly.
            </h1>
            <p className="text-base text-zinc-400">
              Reach our sales desk using the verified contact details below or prepare a structured vehicle enquiry to send via WhatsApp or email.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Verified Contact Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#111114] border border-white/10 rounded-lg p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#C9A45C]">
                    <MapPin className="w-4 h-4" />
                    <span>{DEALERSHIP_INFO.headOffice.label}</span>
                  </div>
                  <p className="text-base leading-relaxed text-[#FAFAFA]">
                    {DEALERSHIP_INFO.headOffice.address}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#C9A45C]">
                    <Phone className="w-4 h-4" />
                    <span>Telephone</span>
                  </div>
                  <div className="space-y-2">
                    {DEALERSHIP_INFO.phones.map((item) => (
                      <div key={item.href} className="flex items-center justify-between gap-3">
                        <a
                          href={item.href}
                          className="font-mono text-base tabular-nums text-[#FAFAFA] hover:text-[#C9A45C] transition-colors"
                        >
                          {item.display}
                        </a>
                        <a
                          href={buildWhatsAppUrl(
                            'Hello Kefiano Autos, I would like to speak with sales.',
                            item.whatsapp
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-zinc-400 hover:text-[#C9A45C] transition-colors inline-flex items-center gap-1"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#C9A45C]">
                    <Mail className="w-4 h-4" />
                    <span>Email</span>
                  </div>
                  <a
                    href={`mailto:${DEALERSHIP_INFO.email}`}
                    className="block text-base text-[#FAFAFA] hover:text-[#C9A45C] transition-colors"
                  >
                    {DEALERSHIP_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Enquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handlePrepareEnquiry}
                noValidate
                className="bg-[#111114] border border-white/10 rounded-lg p-6 sm:p-8 space-y-5"
              >
                <div className="space-y-1">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAFAFA]">
                    Prepare a Vehicle Enquiry
                  </h2>
                  <p className="text-sm text-zinc-400">
                    Validate your details below, then send directly via WhatsApp or your email app.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-md bg-red-950/50 border border-red-500/40 text-xs sm:text-sm text-red-200"
                  >
                    {error}
                  </div>
                )}

                {submittedSummary && (
                  <div
                    role="status"
                    className="p-4 rounded-md bg-[#C9A45C]/10 border border-[#C9A45C]/40 space-y-3"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#C9A45C]">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Enquiry Ready to Send</span>
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-xs text-zinc-200 leading-relaxed">
                      {submittedSummary}
                    </pre>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={buildWhatsAppUrl(submittedSummary)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-[#C9A45C] hover:bg-[#D8B772] text-[#09090B] text-xs font-semibold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Open in WhatsApp</span>
                      </a>
                      <a
                        href={`mailto:${DEALERSHIP_INFO.email}?subject=${encodeURIComponent(
                          emailSubject
                        )}&body=${encodeURIComponent(submittedSummary)}`}
                        className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-white/20 hover:border-[#C9A45C] text-xs font-medium text-[#FAFAFA] hover:text-[#C9A45C] transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Open in Email App</span>
                      </a>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full h-11 px-3.5 rounded-md bg-[#09090B] border border-white/12 text-sm text-[#FAFAFA] placeholder:text-zinc-500 focus:outline-none focus:border-[#C9A45C]"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-zinc-300">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 ..."
                      className="w-full h-11 px-3.5 rounded-md bg-[#09090B] border border-white/12 text-sm text-[#FAFAFA] placeholder:text-zinc-500 focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3.5 rounded-md bg-[#09090B] border border-white/12 text-sm text-[#FAFAFA] placeholder:text-zinc-500 focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-vehicle"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Vehicle of Interest (Optional)
                    </label>
                    <select
                      id="contact-vehicle"
                      value={vehicleInterest}
                      onChange={(e) => setVehicleInterest(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-md bg-[#09090B] border border-white/12 text-sm text-[#FAFAFA] focus:outline-none focus:border-[#C9A45C]"
                    >
                      <option value="">General Showroom Enquiry</option>
                      {VEHICLES.map((v) => (
                        <option key={v.slug} value={v.title}>
                          {v.title} ({v.priceDisplay})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about availability, inspection schedule, or pricing..."
                    className="w-full p-3.5 rounded-md bg-[#09090B] border border-white/12 text-sm text-[#FAFAFA] placeholder:text-zinc-500 focus:outline-none focus:border-[#C9A45C] resize-y"
                    required
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-[#C9A45C] hover:bg-[#D8B772] text-[#09090B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Prepare Enquiry</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      vehicleInterest
                        ? `Hello Kefiano Autos, I would like to enquire about the ${vehicleInterest}.`
                        : 'Hello Kefiano Autos, I would like to speak with sales.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md border border-white/15 hover:border-[#C9A45C] text-sm font-medium text-[#FAFAFA] hover:text-[#C9A45C] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Direct WhatsApp</span>
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
