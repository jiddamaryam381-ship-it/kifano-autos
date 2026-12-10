import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { DEALERSHIP_INFO } from '../data/dealership';
import type { AppRoute } from './Header';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#09090B] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="font-display text-2xl font-semibold tracking-wide text-[#FAFAFA] hover:text-[#C9A45C] transition-colors"
            >
              {DEALERSHIP_INFO.name}
            </button>
            <p className="text-sm leading-relaxed text-zinc-400 max-w-md">
              {DEALERSHIP_INFO.summary}
            </p>
            <p className="text-xs text-zinc-500">
              Incorporated in {DEALERSHIP_INFO.incorporatedYear} · Abuja, Nigeria
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home' })}
                  className="text-zinc-300 hover:text-[#C9A45C] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'inventory', initialCondition: 'New Cars' })}
                  className="text-zinc-300 hover:text-[#C9A45C] transition-colors"
                >
                  New Cars
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'inventory', initialCondition: 'Used Cars' })}
                  className="text-zinc-300 hover:text-[#C9A45C] transition-colors"
                >
                  Used Cars
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="text-zinc-300 hover:text-[#C9A45C] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="text-zinc-300 hover:text-[#C9A45C] transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Showroom &amp; Contact
            </h3>
            <div className="space-y-2.5 text-sm text-zinc-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                <span>{DEALERSHIP_INFO.headOffice.address}</span>
              </div>
              {DEALERSHIP_INFO.phones.map((phone) => (
                <div key={phone.href} className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C9A45C] shrink-0" />
                  <a
                    href={phone.href}
                    className="font-mono text-xs sm:text-sm tabular-nums hover:text-[#C9A45C] transition-colors"
                  >
                    {phone.display}
                  </a>
                </div>
              ))}
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C9A45C] shrink-0" />
                <a
                  href={`mailto:${DEALERSHIP_INFO.email}`}
                  className="hover:text-[#C9A45C] transition-colors"
                >
                  {DEALERSHIP_INFO.email}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={DEALERSHIP_INFO.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-[#C9A45C] transition-colors"
                >
                  <span>Official source: kefianoautos.co</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>{DEALERSHIP_INFO.conceptCredit}</p>
          <p>Source data verified from kefianoautos.co</p>
        </div>
      </div>
    </footer>
  );
}
