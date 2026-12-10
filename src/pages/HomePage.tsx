import { FormEvent, useState } from 'react';
import { ArrowRight, MapPin, MessageCircle, Phone, Search } from 'lucide-react';
import { DEALERSHIP_INFO, buildWhatsAppUrl } from '../data/dealership';
import { FEATURED_SLUGS, VEHICLES, type VehicleListing } from '../data/vehicles';
import type { AppRoute } from '../components/Header';
import { SafeImage } from '../components/SafeImage';
import { VehicleCard } from '../components/VehicleCard';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [searchInput, setSearchInput] = useState('');
  const [featuredTab, setFeaturedTab] = useState<'Featured' | 'New Cars' | 'Used Cars'>('Featured');

  const newCount = VEHICLES.filter((v) => v.condition === 'New Cars').length;
  const usedCount = VEHICLES.filter((v) => v.condition === 'Used Cars').length;

  const featuredVehicles: VehicleListing[] = (() => {
    if (featuredTab === 'New Cars') {
      return VEHICLES.filter((v) => v.condition === 'New Cars').slice(0, 6);
    }
    if (featuredTab === 'Used Cars') {
      return VEHICLES.filter((v) => v.condition === 'Used Cars').slice(0, 6);
    }
    const bySlug = FEATURED_SLUGS.map((slug) => VEHICLES.find((v) => v.slug === slug)).filter(
      (v): v is VehicleListing => Boolean(v)
    );
    return bySlug.slice(0, 6);
  })();

  const heroVehicle =
    VEHICLES.find((v) => v.slug === '2023-lexus-lx600-vip') ?? VEHICLES[0];

  const handleQuickSearch = (e: FormEvent) => {
    e.preventDefault();
    onNavigate({
      page: 'inventory',
      initialQuery: searchInput.trim(),
    });
  };

  return (
    <div className="bg-[#09090B]">
      {/* 1. Hero Showcase */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy & Search */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A45C]">
                  Abuja · Central Business District · Est. {DEALERSHIP_INFO.incorporatedYear}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.06] tracking-tight text-[#FAFAFA] text-balance">
                  New &amp; Used Car Deals in Abuja, Nigeria.
                </h1>
                <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-xl">
                  {DEALERSHIP_INFO.summary}
                </p>
              </div>

              {/* Quick Inventory Search */}
              <form
                onSubmit={handleQuickSearch}
                className="flex flex-col sm:flex-row gap-2.5 max-w-xl pt-1"
              >
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search make, model, or year (e.g. Lexus, Camry, Range Rover)"
                    aria-label="Search vehicle inventory"
                    className="w-full h-12 pl-10 pr-4 rounded-md bg-[#111114] border border-white/12 text-sm text-[#FAFAFA] placeholder:text-zinc-500 focus:outline-none focus:border-[#C9A45C] transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="h-12 px-6 rounded-md bg-[#C9A45C] hover:bg-[#D8B772] text-[#09090B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                >
                  <span>Search Inventory</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Quick Category Links & Primary Actions */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1 text-sm">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'inventory', initialCondition: 'New Cars' })}
                  className="text-zinc-200 hover:text-[#C9A45C] transition-colors inline-flex items-center gap-1.5 font-medium"
                >
                  <span>New Cars</span>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">({newCount})</span>
                </button>
                <span aria-hidden="true" className="text-zinc-700">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'inventory', initialCondition: 'Used Cars' })}
                  className="text-zinc-200 hover:text-[#C9A45C] transition-colors inline-flex items-center gap-1.5 font-medium"
                >
                  <span>Used Cars</span>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">({usedCount})</span>
                </button>
                <span aria-hidden="true" className="text-zinc-700">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'inventory', initialCondition: 'All' })}
                  className="text-[#C9A45C] hover:text-[#D8B772] transition-colors inline-flex items-center gap-1 font-medium"
                >
                  <span>Browse all {VEHICLES.length} vehicles</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Dominant Hero Visual */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-lg overflow-hidden border border-white/10 bg-[#111114] group">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'vehicle', slug: heroVehicle.slug })}
                  className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                  aria-label={`View ${heroVehicle.title}`}
                >
                  <SafeImage
                    src={heroVehicle.images[0]}
                    alt={heroVehicle.title}
                    loading="eager"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/30 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                      <p className="text-xs text-zinc-300 mb-1">
                        {heroVehicle.condition}
                        {heroVehicle.yearSpec ? ` · ${heroVehicle.yearSpec}` : ''}
                        {heroVehicle.mileage ? ` · ${heroVehicle.mileage}` : ''}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAFAFA]">
                        {heroVehicle.title}
                      </h2>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <div className="font-mono text-lg font-medium text-[#C9A45C] tabular-nums">
                        {heroVehicle.priceDisplay}
                      </div>
                      <span className="text-xs text-zinc-300 inline-flex items-center gap-1 mt-0.5">
                        Inspect vehicle <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Vehicles Grid */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A45C]">
                Current Collection
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAFAFA] text-balance">
                Available Showroom Vehicles
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex items-center p-1 bg-[#111114] border border-white/10 rounded-md"
                role="tablist"
                aria-label="Filter featured inventory"
              >
                {(['Featured', 'New Cars', 'Used Cars'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={featuredTab === tab}
                    onClick={() => setFeaturedTab(tab)}
                    className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                      featuredTab === tab
                        ? 'bg-[#C9A45C] text-[#09090B] font-semibold'
                        : 'text-zinc-300 hover:text-[#FAFAFA]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    page: 'inventory',
                    initialCondition: featuredTab === 'Featured' ? 'All' : featuredTab,
                  })
                }
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-white/12 text-xs font-medium text-zinc-200 hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View All ({VEHICLES.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.slug}
                vehicle={vehicle}
                onSelect={(slug) => onNavigate({ page: 'vehicle', slug })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Dealership Heritage & Official Showroom */}
      <section className="py-16 lg:py-24 bg-[#111114]/60 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] rounded-lg overflow-hidden border border-white/10 bg-[#18181D]">
                <SafeImage
                  src={DEALERSHIP_INFO.showroomImageUrl}
                  alt="Kefiano Autos Showroom in Abuja Central Business District"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A45C]">
                  Since {DEALERSHIP_INFO.incorporatedYear}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAFAFA] text-balance">
                  Credibility and Trust in Abuja
                </h2>
              </div>

              <blockquote className="text-base leading-relaxed text-zinc-300">
                “{DEALERSHIP_INFO.chairmanStatement}”
              </blockquote>

              <div className="text-sm text-zinc-400">
                <span className="font-semibold text-[#FAFAFA]">{DEALERSHIP_INFO.chairman}</span>
                <span className="mx-2 text-zinc-600">·</span>
                <span>{DEALERSHIP_INFO.chairmanTitle}</span>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="h-11 px-5 rounded-md bg-white/[0.06] hover:bg-white/[0.12] text-sm font-medium text-[#FAFAFA] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>About Kefiano Autos</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="h-11 px-5 rounded-md border border-white/12 hover:border-[#C9A45C] text-sm font-medium text-zinc-200 hover:text-[#C9A45C] transition-colors whitespace-nowrap shrink-0"
                >
                  Visit Head Office
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Head Office & Direct Enquiry Strip */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#111114] border border-white/10 rounded-lg p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-[#C9A45C]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Abuja Showroom</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAFAFA]">
                {DEALERSHIP_INFO.headOffice.address}
              </h2>
              <p className="text-sm text-zinc-400">
                Contact our sales team directly by phone, email, or WhatsApp to confirm vehicle availability and arrange a showroom inspection.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={buildWhatsAppUrl(
                  'Hello Kefiano Autos, I would like to schedule a showroom visit at Plot 750/760 Muhammadu Buhari Way, CBD Abuja.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md bg-[#C9A45C] hover:bg-[#D8B772] text-[#09090B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Sales</span>
              </a>
              <a
                href={DEALERSHIP_INFO.phones[0].href}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md border border-white/15 hover:border-[#C9A45C] text-sm font-mono tabular-nums text-[#FAFAFA] hover:text-[#C9A45C] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" />
                <span>{DEALERSHIP_INFO.phones[0].display}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
