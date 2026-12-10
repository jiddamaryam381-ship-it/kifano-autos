import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { DEALERSHIP_INFO, buildWhatsAppUrl } from '../data/dealership';

export type AppRoute =
  | { page: 'home' }
  | { page: 'inventory'; initialCondition?: 'All' | 'New Cars' | 'Used Cars'; initialBrand?: string; initialQuery?: string }
  | { page: 'vehicle'; slug: string }
  | { page: 'about' }
  | { page: 'contact'; preselectedVehicle?: string };

interface HeaderProps {
  currentPage: AppRoute['page'];
  onNavigate: (route: AppRoute) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ label: string; page: AppRoute['page']; route: AppRoute }> = [
    { label: 'Home', page: 'home', route: { page: 'home' } },
    { label: 'Inventory', page: 'inventory', route: { page: 'inventory' } },
    { label: 'About', page: 'about', route: { page: 'about' } },
    { label: 'Contact', page: 'contact', route: { page: 'contact' } },
  ];

  const handleNav = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const generalWhatsApp = buildWhatsAppUrl(
    'Hello Kefiano Autos, I would like to enquire about your available vehicles in Abuja.'
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-[#09090B]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav({ page: 'home' })}
          className="font-display text-2xl font-semibold tracking-wide text-[#FAFAFA] hover:text-[#C9A45C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] rounded"
        >
          {DEALERSHIP_INFO.name}
        </button>

        {/* Zone 2: Clean single-line nav links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive =
              currentPage === item.page || (currentPage === 'vehicle' && item.page === 'inventory');
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] rounded ${
                  isActive ? 'text-[#C9A45C]' : 'text-zinc-300 hover:text-[#FAFAFA]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C9A45C]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA (+ mobile drawer toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={generalWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-md bg-[#C9A45C] hover:bg-[#D8B772] text-[#09090B] text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Enquiry</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-md border border-white/12 text-zinc-200 hover:text-[#C9A45C] hover:border-[#C9A45C]/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#111114] border-b border-white/10 px-4 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive =
              currentPage === item.page || (currentPage === 'vehicle' && item.page === 'inventory');
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`flex w-full items-center justify-between h-11 px-3 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#C9A45C]/12 text-[#C9A45C]'
                    : 'text-zinc-200 hover:bg-white/5 hover:text-[#FAFAFA]'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2">
            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 h-11 px-4 rounded-md bg-[#C9A45C] text-[#09090B] text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
