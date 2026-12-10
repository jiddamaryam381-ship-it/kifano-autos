import { ArrowRight, MapPin } from 'lucide-react';
import { DEALERSHIP_INFO } from '../data/dealership';
import { SafeImage } from '../components/SafeImage';
import type { AppRoute } from '../components/Header';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#09090B] min-h-screen">
      {/* Header & Showroom Image */}
      <section className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl space-y-4 mb-10">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A45C]">
              About Us · Incorporated {DEALERSHIP_INFO.incorporatedYear}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAFAFA] leading-tight text-balance">
              Credibility, Trust, and Competitive Value Since 2009.
            </h1>
          </div>

          <div className="aspect-[16/7] min-h-[220px] w-full rounded-lg overflow-hidden border border-white/10 bg-[#111114]">
            <SafeImage
              src={DEALERSHIP_INFO.showroomImageUrl}
              alt="Kefiano Autos Showroom in Abuja Central Business District"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Chairman's Statement */}
      <section className="py-16 lg:py-20 border-b border-white/10 bg-[#111114]/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium leading-relaxed text-[#FAFAFA] text-balance">
            “{DEALERSHIP_INFO.chairmanStatement}”
          </blockquote>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold text-[#C9A45C]">{DEALERSHIP_INFO.chairman}</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span className="text-zinc-400">{DEALERSHIP_INFO.chairmanTitle}</span>
          </div>
        </div>
      </section>

      {/* Why We Are In Business / Vision / Mission */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-6 bg-[#111114] border border-white/10 rounded-lg p-7 sm:p-9 space-y-4">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A45C]">
                01. Purpose
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAFAFA]">
                Why We Are In Business
              </h2>
              <p className="text-base leading-relaxed text-zinc-300">
                {DEALERSHIP_INFO.whyInBusiness}
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-6">
              <div className="bg-[#111114] border border-white/10 rounded-lg p-7 sm:p-9 space-y-3">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A45C]">
                  02. Direction
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAFAFA]">
                  Our Vision
                </h2>
                <p className="text-base leading-relaxed text-zinc-300">
                  {DEALERSHIP_INFO.vision}
                </p>
              </div>

              <div className="bg-[#111114] border border-white/10 rounded-lg p-7 sm:p-9 space-y-3">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A45C]">
                  03. Commitment
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAFAFA]">
                  Our Mission
                </h2>
                <p className="text-base leading-relaxed text-zinc-300">
                  {DEALERSHIP_INFO.mission}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Showroom Route */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-[#C9A45C] uppercase tracking-[0.18em] font-medium">
              <MapPin className="w-3.5 h-3.5" />
              <span>Head Office</span>
            </div>
            <p className="text-base text-zinc-200">{DEALERSHIP_INFO.headOffice.address}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'inventory' })}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-[#C9A45C] hover:bg-[#D8B772] text-[#09090B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Inventory</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-md border border-white/15 hover:border-[#C9A45C] text-sm font-medium text-[#FAFAFA] hover:text-[#C9A45C] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
