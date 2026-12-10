import { useEffect, useState, type TouchEvent } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  X,
} from 'lucide-react';
import { DEALERSHIP_INFO, buildWhatsAppUrl } from '../data/dealership';
import { VEHICLES, type VehicleListing } from '../data/vehicles';
import { SafeImage } from '../components/SafeImage';
import { VehicleCard } from '../components/VehicleCard';
import type { AppRoute } from '../components/Header';

interface VehicleDetailPageProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
}

export function VehicleDetailPage({ slug, onNavigate }: VehicleDetailPageProps) {
  const vehicle = VEHICLES.find((v) => v.slug === slug);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
    setCopied(false);
  }, [slug]);

  useEffect(() => {
    if (!lightboxOpen || !vehicle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % vehicle.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, vehicle]);

  if (!vehicle) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
        <h1 className="font-display text-3xl font-semibold text-[#FAFAFA]">Vehicle not found</h1>
        <p className="text-sm text-zinc-400">
          The requested vehicle listing could not be located in the current inventory.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'inventory' })}
          className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-[#C9A45C] text-[#09090B] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Inventory</span>
        </button>
      </div>
    );
  }

  const images = vehicle.images;
  const currentImage = images[activeIndex] ?? images[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handleTouchStart = (e: TouchEvent) => {
    setTouchStartX(e.touches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX === null || images.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX;
    const diff = touchStartX - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    setTouchStartX(null);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: vehicle.title, url: shareUrl });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission denial
    }
  };

  const specRows: Array<{ label: string; value: string }> = [
    { label: 'Manufacturing Year', value: vehicle.yearSpec ?? '' },
    { label: 'Mileage', value: vehicle.mileage ?? '' },
    { label: 'Transmission', value: vehicle.transmission ?? '' },
    { label: 'Engine Size', value: vehicle.engineSize ?? '' },
    { label: 'Drive Type', value: vehicle.driveType ?? '' },
    { label: 'Fuel', value: vehicle.fuel ?? '' },
    { label: 'Color', value: vehicle.color ?? '' },
    { label: 'Number of Doors', value: vehicle.doors ?? '' },
    { label: 'Brand Category', value: vehicle.officialBrand },
    { label: 'Condition', value: vehicle.condition },
  ].filter((row) => row.value.trim() !== '');

  const relatedVehicles: VehicleListing[] = VEHICLES.filter(
    (v) => v.slug !== vehicle.slug && (v.make === vehicle.make || v.condition === vehicle.condition)
  )
    .sort((a, b) => {
      if (a.make === vehicle.make && b.make !== vehicle.make) return -1;
      if (b.make === vehicle.make && a.make !== vehicle.make) return 1;
      return 0;
    })
    .slice(0, 3);

  const whatsappText = `Hello Kefiano Autos, I would like to enquire about the ${vehicle.title} (${vehicle.priceDisplay}). Listing reference: ${vehicle.sourceUrl}`;
  const callPhone = DEALERSHIP_INFO.phones[0];

  return (
    <div className="bg-[#09090B] min-h-screen pb-24 lg:pb-16">
      {/* Top Breadcrumb */}
      <div className="border-b border-white/10 bg-[#111114]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'inventory' })}
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#C9A45C] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Inventory</span>
            </button>
            <span aria-hidden="true" className="text-zinc-600">
              /
            </span>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'inventory', initialBrand: vehicle.make })}
              className="hover:text-[#C9A45C] transition-colors"
            >
              {vehicle.make}
            </button>
            <span aria-hidden="true" className="text-zinc-600">
              /
            </span>
            <span className="text-zinc-200 truncate max-w-[200px] sm:max-w-xs">{vehicle.title}</span>
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-white/12 text-xs text-zinc-300 hover:text-[#C9A45C] hover:border-[#C9A45C]/50 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#C9A45C]" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Main Vehicle Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Mobile-Friendly Gallery + Description + Specs */}
          <div className="lg:col-span-7 space-y-10">
            {/* Gallery */}
            <div className="space-y-3">
              <div
                className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#111114] border border-white/10 select-none"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <SafeImage
                  src={currentImage}
                  alt={`${vehicle.title} — photo ${activeIndex + 1} of ${images.length}`}
                  loading="eager"
                  className="w-full h-full object-cover"
                />

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-[#09090B]/75 hover:bg-[#09090B] border border-white/15 flex items-center justify-center text-[#FAFAFA] hover:text-[#C9A45C] transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-[#09090B]/75 hover:bg-[#09090B] border border-white/15 flex items-center justify-center text-[#FAFAFA] hover:text-[#C9A45C] transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="font-mono text-xs tabular-nums text-zinc-200 bg-[#09090B]/80 px-2.5 py-1 rounded">
                    {activeIndex + 1} / {images.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open fullscreen gallery"
                    className="pointer-events-auto inline-flex items-center gap-1.5 h-9 px-3 rounded bg-[#09090B]/80 hover:bg-[#09090B] border border-white/15 text-xs text-zinc-200 hover:text-[#C9A45C] transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Expand</span>
                  </button>
                </div>
              </div>

              {images.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                  {images.map((imgUrl, idx) => (
                    <button
                      key={`${vehicle.slug}-thumb-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`relative h-16 sm:h-20 w-24 sm:w-28 shrink-0 rounded-md overflow-hidden border transition-all ${
                        idx === activeIndex
                          ? 'border-[#C9A45C] ring-1 ring-[#C9A45C]'
                          : 'border-white/10 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={imgUrl}
                        alt={`${vehicle.title} thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            {vehicle.description && (
              <section className="space-y-3 pt-2 border-t border-white/10">
                <h2 className="font-display text-2xl font-semibold text-[#FAFAFA]">
                  Vehicle Overview
                </h2>
                <p className="text-base leading-relaxed text-zinc-300">{vehicle.description}</p>
              </section>
            )}

            {/* Technical Specifications */}
            <section className="space-y-4 pt-2 border-t border-white/10">
              <h2 className="font-display text-2xl font-semibold text-[#FAFAFA]">
                Technical Specifications
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0 border border-white/10 rounded-lg bg-[#111114] px-5 py-2">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 py-3.5 border-b border-white/8 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
                  >
                    <span className="text-xs text-zinc-400">{row.label}</span>
                    <span className="text-sm font-medium text-[#FAFAFA] font-mono tabular-nums text-right">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Amenities */}
            {vehicle.amenities.length > 0 && (
              <section className="space-y-4 pt-2 border-t border-white/10">
                <h2 className="font-display text-2xl font-semibold text-[#FAFAFA]">
                  Listed Features &amp; Amenities
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {vehicle.amenities.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-zinc-200 py-2 px-3 rounded-md bg-[#111114] border border-white/8"
                    >
                      <Check className="w-4 h-4 text-[#C9A45C] shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column: Contiguous Sticky Enquiry Module */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#111114] border border-white/12 rounded-lg p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span>{vehicle.condition}</span>
                  <span aria-hidden="true">·</span>
                  <span>{vehicle.make}</span>
                  {vehicle.yearSpec && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{vehicle.yearSpec}</span>
                    </>
                  )}
                </div>

                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAFAFA] leading-tight text-balance">
                  {vehicle.title}
                </h1>

                {vehicle.tagline && (
                  <p className="text-sm text-zinc-400">{vehicle.tagline}</p>
                )}
              </div>

              <div className="py-4 border-y border-white/10">
                <div className="text-xs text-zinc-400 mb-1">Listed Price</div>
                <div className="font-mono text-2xl sm:text-3xl font-medium text-[#C9A45C] tabular-nums">
                  {vehicle.priceDisplay}
                </div>
              </div>

              {/* Key At-a-Glance Highlights */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                {vehicle.mileage && (
                  <div>
                    <div className="text-xs text-zinc-500">Mileage</div>
                    <div className="font-mono text-zinc-200 tabular-nums mt-0.5">
                      {vehicle.mileage}
                    </div>
                  </div>
                )}
                {vehicle.transmission && (
                  <div>
                    <div className="text-xs text-zinc-500">Transmission</div>
                    <div className="text-zinc-200 mt-0.5">{vehicle.transmission}</div>
                  </div>
                )}
                {vehicle.engineSize && (
                  <div>
                    <div className="text-xs text-zinc-500">Engine</div>
                    <div className="font-mono text-zinc-200 mt-0.5">{vehicle.engineSize}</div>
                  </div>
                )}
                {vehicle.color && (
                  <div>
                    <div className="text-xs text-zinc-500">Exterior Color</div>
                    <div className="text-zinc-200 mt-0.5">{vehicle.color}</div>
                  </div>
                )}
              </div>

              {/* Primary Enquiry Actions */}
              <div className="space-y-3 pt-2">
                <a
                  href={buildWhatsAppUrl(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 h-12 px-5 rounded-md bg-[#C9A45C] hover:bg-[#D8B772] text-[#09090B] text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire via WhatsApp</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={callPhone.href}
                    className="flex items-center justify-center gap-2 h-11 px-4 rounded-md border border-white/15 hover:border-[#C9A45C] text-xs font-mono tabular-nums text-[#FAFAFA] hover:text-[#C9A45C] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{callPhone.display}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'contact', preselectedVehicle: vehicle.title })}
                    className="flex items-center justify-center gap-2 h-11 px-4 rounded-md bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-[#FAFAFA] transition-colors"
                  >
                    <span>Book Inspection</span>
                  </button>
                </div>
              </div>

              {/* Showroom Location Note */}
              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-zinc-400">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                  <span>{DEALERSHIP_INFO.headOffice.address}</span>
                </div>
                <a
                  href={vehicle.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-[#C9A45C] transition-colors"
                >
                  <span>View original listing on kefianoautos.co</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Vehicles */}
        {relatedVehicles.length > 0 && (
          <section className="mt-16 pt-12 border-t border-white/10">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A45C]">
                  More Options
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#FAFAFA] mt-1">
                  Similar Available Vehicles
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'inventory', initialBrand: vehicle.make })}
                className="text-xs font-medium text-[#C9A45C] hover:text-[#D8B772] transition-colors whitespace-nowrap shrink-0"
              >
                Explore {vehicle.make}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {relatedVehicles.map((rel) => (
                <VehicleCard
                  key={rel.slug}
                  vehicle={rel}
                  onSelect={(nextSlug) => onNavigate({ page: 'vehicle', slug: nextSlug })}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Bottom Enquiry Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#09090B]/95 backdrop-blur-md border-t border-white/12 px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] text-zinc-400 truncate">{vehicle.title}</div>
          <div className="font-mono text-sm font-semibold text-[#C9A45C] tabular-nums truncate">
            {vehicle.priceDisplay}
          </div>
        </div>
        <a
          href={buildWhatsAppUrl(whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md bg-[#C9A45C] text-[#09090B] text-xs font-semibold whitespace-nowrap shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${vehicle.title} photo gallery`}
        >
          <div className="w-full max-w-5xl flex items-center justify-between pb-4">
            <div className="text-sm text-zinc-200 truncate pr-4">
              {vehicle.title}{' '}
              <span className="font-mono text-xs text-zinc-400 ml-2 tabular-nums">
                ({activeIndex + 1} / {images.length})
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close gallery"
              className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative w-full max-w-5xl aspect-[4/3] sm:aspect-[16/10] bg-[#09090B] rounded-lg overflow-hidden">
            <SafeImage
              src={currentImage}
              alt={`${vehicle.title} enlarged photo ${activeIndex + 1}`}
              className="w-full h-full object-contain"
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white hover:text-[#C9A45C]"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white hover:text-[#C9A45C]"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
